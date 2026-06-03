import {
  EPaymentStatus,
  type DebtOut,
  type MergedPlanDebtCellOut,
  type MergedPlanOut,
} from '@/lib/api';

/** Matches PaymentCalendar event types — keep in sync with component legend. */
export type CalendarPaymentEventType =
  | 'payment'
  | 'auto-payment'
  | 'paid'
  | 'auto-paid'
  | 'payment-overdue'
  | 'extra-payment';

export interface CalendarPaymentEvent {
  id: string;
  debtName: string;
  amount: number;
  type: CalendarPaymentEventType;
  date: Date;
}

function yearMonthToDate(yearMonth: string, dueDay: number): Date {
  const [yearStr, monthStr] = yearMonth.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr) - 1;
  const lastDay = new Date(year, month + 1, 0).getDate();
  const day = Math.min(Math.max(dueDay, 1), lastDay);
  return new Date(year, month, day);
}

function currentYearMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function isAutoPayDebt(debt: Pick<DebtOut, 'autoPayoff'>): boolean {
  return debt.autoPayoff === true;
}

/** Projected schedule lines — always UNPAID in the cached plan. */
function isProjectedCell(cell: MergedPlanDebtCellOut): boolean {
  return cell.paymentStatus === EPaymentStatus.UNPAID;
}

/** Applied (historical) lines — recorded payments and missed months. */
function isAppliedCell(cell: MergedPlanDebtCellOut): boolean {
  return cell.paymentStatus !== EPaymentStatus.UNPAID;
}

/** Projected → Payment or Auto-payment only. */
function projectedCellToEventType(debt: Pick<DebtOut, 'autoPayoff'>): CalendarPaymentEventType {
  return isAutoPayDebt(debt) ? 'auto-payment' : 'payment';
}

/** Applied → Paid, Auto-paid, Extra, or Overdue (missed). */
function appliedCellToEventType(
  paymentStatus: EPaymentStatus,
  debt: Pick<DebtOut, 'autoPayoff'>,
): CalendarPaymentEventType | null {
  const autoPay = isAutoPayDebt(debt);

  switch (paymentStatus) {
    case EPaymentStatus.PAID_EXTRA:
      return 'extra-payment';
    case EPaymentStatus.MISSED:
      return 'payment-overdue';
    case EPaymentStatus.PAID_PLANNED_AUTO:
      return 'auto-paid';
    case EPaymentStatus.PAID_PLANNED:
    case EPaymentStatus.PAID_MINIMAL:
      return autoPay ? 'auto-paid' : 'paid';
    case EPaymentStatus.CLOSING:
      return autoPay ? 'auto-paid' : 'paid';
    default:
      return null;
  }
}

type DebtCalendarContext = {
  debtId: number;
  name: string;
  autoPayoff: boolean;
  monthlyDueDate: number;
};

function buildDebtContext(debts: DebtOut[], mergedPlan: MergedPlanOut): Map<number, DebtCalendarContext> {
  const map = new Map<number, DebtCalendarContext>();

  for (const debt of debts) {
    map.set(debt.debtId, {
      debtId: debt.debtId,
      name: debt.name,
      autoPayoff: debt.autoPayoff === true,
      monthlyDueDate: debt.monthlyDueDate,
    });
  }

  for (const column of mergedPlan.debts) {
    if (map.has(column.debtId)) {
      continue;
    }
    map.set(column.debtId, {
      debtId: column.debtId,
      name: column.debtName,
      autoPayoff: false,
      monthlyDueDate: 1,
    });
  }

  return map;
}

/**
 * Build calendar events from merged plan.
 *
 * - **Projected** (`UNPAID`): Payment or Auto-payment — never Extra, Paid, or Overdue.
 * - **Applied** (all other statuses): Paid, Auto-paid, Extra, or Overdue — never in future months.
 */
export function mergedPlanToCalendarEvents(
  mergedPlan: MergedPlanOut,
  debts: DebtOut[],
  planId: number,
): CalendarPaymentEvent[] {
  const debtById = buildDebtContext(debts, mergedPlan);
  const events: CalendarPaymentEvent[] = [];
  const currentYm = currentYearMonth();

  for (const row of mergedPlan.rows) {
    let cellIndex = 0;
    for (const cell of row.debts) {
      if (cell.payment <= 0) {
        cellIndex += 1;
        continue;
      }
      const debt = debtById.get(cell.debtId);
      if (!debt) {
        cellIndex += 1;
        continue;
      }

      let type: CalendarPaymentEventType | null = null;

      if (isProjectedCell(cell)) {
        type = projectedCellToEventType(debt);
      } else if (isAppliedCell(cell)) {
        if (row.yearMonth > currentYm) {
          cellIndex += 1;
          continue;
        }
        type = appliedCellToEventType(cell.paymentStatus, debt);
      }

      if (type == null) {
        cellIndex += 1;
        continue;
      }

      events.push({
        id: `cal-${planId}-${cell.debtId}-${row.yearMonth}-${cellIndex}`,
        debtName: debt.name,
        amount: cell.payment,
        type,
        date: yearMonthToDate(row.yearMonth, debt.monthlyDueDate),
      });
      cellIndex += 1;
    }
  }

  return events;
}
