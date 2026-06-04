import { format, isValid, parse } from 'date-fns';
import {
  EDebtPlanHorizon,
  EDebtRecalculationCause,
  EPaymentStatus,
  type DebtPlanRowOut,
} from '@/lib/api';
import i18n from '@/i18n';

export type DebtPlanHorizonUi = '1 year' | '3 years' | '5 years' | 'All';

export type DebtPlanTrackingStatus =
  | 'paid-auto'
  | 'paid'
  | 'extra'
  | 'missed'
  | 'unpaid'
  | 'completed';

export type DebtPlanRowType =
  | 'normal'
  | 'filler-extra'
  | 'filler-missed'
  | 'filler-plan-change'
  | 'filler-default';

export interface DebtPlanTableRow {
  id: string;
  month: string;
  originalBalance: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
  strategyContribution: number;
  totalPaidSoFar: number;
  totalInterestPaidSoFar: number;
  status: DebtPlanTrackingStatus;
  rowType: DebtPlanRowType;
  fillerMessage?: string;
  /** When set, UI should resolve message via {@link getDebtRecalculationMessage} for live i18n. */
  recalculationCause?: EDebtRecalculationCause;
  /** Cutoff payment id for “View snapshot” (also stored on filler rows for chaining). */
  snapshotPaymentId?: number | null;
  /** Applied payment id on data rows; on filler rows, same as snapshotPaymentId for walk-back. */
  paymentId?: number | null;
}

export const DEBT_PLAN_TABLE_COLUMN_COUNT = 10;

export function horizonUiToApi(horizon: DebtPlanHorizonUi): EDebtPlanHorizon {
  switch (horizon) {
    case '1 year':
      return EDebtPlanHorizon.ONE_YEAR;
    case '3 years':
      return EDebtPlanHorizon.THREE_YEAR;
    case '5 years':
      return EDebtPlanHorizon.FIVE_YEAR;
    case 'All':
      return EDebtPlanHorizon.ALL;
  }
}

export function debtPlanRowToTrackingStatus(paymentStatus: EPaymentStatus): DebtPlanTrackingStatus {
  switch (paymentStatus) {
    case EPaymentStatus.CLOSING:
      return 'completed';
    case EPaymentStatus.PAID_PLANNED_AUTO:
      return 'paid-auto';
    case EPaymentStatus.PAID_PLANNED:
    case EPaymentStatus.PAID_MINIMAL:
      return 'paid';
    case EPaymentStatus.PAID_EXTRA:
      return 'extra';
    case EPaymentStatus.MISSED:
      return 'missed';
    case EPaymentStatus.UNPAID:
      return 'unpaid';
    default:
      return 'unpaid';
  }
}

export function getDebtRecalculationMessage(cause: EDebtRecalculationCause): string {
  const t = (key: string) => i18n.t(`common:debtRecalculation.${key}`);

  switch (cause) {
    case EDebtRecalculationCause.PAYMENT_EXTRA:
      return t('extraPayment');
    case EDebtRecalculationCause.PAYMENT_MISSED:
      return t('missedPayment');
    case EDebtRecalculationCause.PAYMENT_MINIMAL:
      return t('minimalPayment');
    case EDebtRecalculationCause.PAYMENT_LESSER:
      return t('lesserPayment');
    case EDebtRecalculationCause.WITHDRAWAL:
      return t('withdrawal');
    case EDebtRecalculationCause.DEBT_UPDATE:
      return t('debtChange');
    case EDebtRecalculationCause.PLAN_UPDATE:
      return t('planChange');
    default:
      return t('default');
  }
}

function recalculationCauseToFiller(cause: EDebtRecalculationCause): {
  rowType: DebtPlanRowType;
  message: string;
} {
  return {
    rowType: recalculationRowType(cause),
    message: getDebtRecalculationMessage(cause),
  };
}

function recalculationRowType(cause: EDebtRecalculationCause): DebtPlanRowType {
  switch (cause) {
    case EDebtRecalculationCause.PAYMENT_EXTRA:
      return 'filler-extra';
    case EDebtRecalculationCause.PAYMENT_MISSED:
      return 'filler-missed';
    case EDebtRecalculationCause.DEBT_UPDATE:
    case EDebtRecalculationCause.PLAN_UPDATE:
      return 'filler-plan-change';
    default:
      return 'filler-default';
  }
}

export function formatDebtPlanYearMonth(yearMonth: string): string {
  const parsed = parse(`${yearMonth}-01`, 'yyyy-MM-dd', new Date());
  if (!isValid(parsed)) {
    return yearMonth;
  }
  return format(parsed, 'MMM yyyy');
}

/**
 * For each first row in a run of consecutive normal rows with the same month label,
 * maps row index -> rowspan (for merged Month column cells).
 */
export function debtPlanMonthRowSpans(rows: DebtPlanTableRow[]): Map<number, number> {
  const spans = new Map<number, number>();
  let i = 0;
  while (i < rows.length) {
    if (rows[i].rowType !== 'normal') {
      i += 1;
      continue;
    }
    const month = rows[i].month;
    let j = i + 1;
    while (j < rows.length && rows[j].rowType === 'normal' && rows[j].month === month) {
      j += 1;
    }
    spans.set(i, j - i);
    i = j;
  }
  return spans;
}

/** Walk backward for the nearest row with a payment id (payment row or prior filler). */
function priorPaymentIdForSnapshot(rows: DebtPlanTableRow[], startIndex: number): number | null {
  for (let i = startIndex; i >= 0; i--) {
    if (rows[i].paymentId != null) {
      return rows[i].paymentId;
    }
  }
  return null;
}

export function debtPlanApiRowsToTableRows(apiRows: DebtPlanRowOut[]): DebtPlanTableRow[] {
  const result: DebtPlanTableRow[] = [];
  let idx = 0;

  for (const row of apiRows) {
    result.push({
      id: `row-${row.paymentId ?? idx}-${row.yearMonth}`,
      month: formatDebtPlanYearMonth(row.yearMonth),
      originalBalance: row.originalBalance,
      payment: row.payment,
      principal: row.principal,
      interest: row.interest,
      balance: row.balance,
      strategyContribution: row.strategyContribution,
      totalPaidSoFar: row.totalPaidSoFar,
      totalInterestPaidSoFar: row.totalInterestPaidSoFar,
      status: debtPlanRowToTrackingStatus(row.paymentStatus),
      rowType: 'normal',
      paymentId: row.paymentId,
    });
    idx += 1;

    if (row.recalculationCause != null) {
      const filler = recalculationCauseToFiller(row.recalculationCause);
      const snapshotPaymentId =
        priorPaymentIdForSnapshot(result, result.length - 2) ?? row.paymentId;
      result.push({
        id: `filler-${idx++}`,
        month: '',
        originalBalance: 0,
        payment: 0,
        principal: 0,
        interest: 0,
        balance: 0,
        strategyContribution: 0,
        totalPaidSoFar: 0,
        totalInterestPaidSoFar: 0,
        status: debtPlanRowToTrackingStatus(row.paymentStatus),
        rowType: filler.rowType,
        fillerMessage: filler.message,
        recalculationCause: row.recalculationCause,
        snapshotPaymentId,
        paymentId: snapshotPaymentId,
      });
    }
  }

  return result;
}
