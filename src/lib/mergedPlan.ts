import {
  EDebtRecalculationCause,
  type MergedPlanDebtCellOut,
  type MergedPlanOut,
} from '@/lib/api';
import i18n from '@/i18n';
import {
  debtPlanRowToTrackingStatus,
  formatDebtPlanYearMonth,
  type DebtPlanRowType,
  type DebtPlanTrackingStatus,
} from '@/lib/debtPlan';

export type MergedPlanRowType = DebtPlanRowType;

export interface MergedPlanColumn {
  debtId: number;
  debtName: string;
}

export interface MergedPlanCellDisplay {
  debtId: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
  strategyContribution: number;
  status: DebtPlanTrackingStatus;
  paymentId: number | null;
  recalculationCause: EDebtRecalculationCause | null;
}

export interface MergedPlanTableRow {
  id: string;
  month: string;
  budgetUsed: number;
  strategyAvailablePool: number;
  /** All cells for this month (multiple entries per debtId allowed). */
  cells: MergedPlanCellDisplay[];
  /** Grouped for option B: stack payments in one column per debt. */
  cellsByDebtId: Map<number, MergedPlanCellDisplay[]>;
  strategyContribution: number;
  totalPayment: number;
  totalPrincipal: number;
  totalInterest: number;
  totalRemainingBalance: number;
  rowType: MergedPlanRowType;
  fillerMessage?: string;
  recalculationCause?: EDebtRecalculationCause;
  snapshotPaymentId?: number | null;
  paymentId?: number | null;
}

export interface MergedPlanTableData {
  columns: MergedPlanColumn[];
  rows: MergedPlanTableRow[];
}

export function getPlanRecalculationMessage(cause: EDebtRecalculationCause): string {
  const t = (key: string) => i18n.t(`common:planRecalculation.${key}`);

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

function planRecalculationRowType(cause: EDebtRecalculationCause): MergedPlanRowType {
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

function cellFromApi(cell: MergedPlanDebtCellOut): MergedPlanCellDisplay {
  return {
    debtId: cell.debtId,
    payment: cell.payment,
    principal: cell.principal,
    interest: cell.interest,
    balance: cell.balance,
    strategyContribution: cell.strategyContribution,
    status: debtPlanRowToTrackingStatus(cell.paymentStatus),
    paymentId: cell.paymentId,
    recalculationCause: cell.recalculationCause,
  };
}

function groupCellsByDebtId(cells: MergedPlanCellDisplay[]): Map<number, MergedPlanCellDisplay[]> {
  const map = new Map<number, MergedPlanCellDisplay[]>();
  for (const cell of cells) {
    const list = map.get(cell.debtId) ?? [];
    list.push(cell);
    map.set(cell.debtId, list);
  }
  return map;
}

function emptyFillerRow(partial: Partial<MergedPlanTableRow> & Pick<MergedPlanTableRow, 'id' | 'rowType'>): MergedPlanTableRow {
  return {
    month: '',
    budgetUsed: 0,
    strategyAvailablePool: 0,
    cells: [],
    cellsByDebtId: new Map(),
    strategyContribution: 0,
    totalPayment: 0,
    totalPrincipal: 0,
    totalInterest: 0,
    totalRemainingBalance: 0,
    ...partial,
  };
}

/** Walk backward for the nearest payment id on a data or filler row. */
function priorPaymentIdForSnapshot(rows: MergedPlanTableRow[], startIndex: number): number | null {
  for (let i = startIndex; i >= 0; i--) {
    const row = rows[i];
    if (row.paymentId != null) {
      return row.paymentId;
    }
    if (row.rowType === 'normal') {
      for (let j = row.cells.length - 1; j >= 0; j--) {
        if (row.cells[j].paymentId != null) {
          return row.cells[j].paymentId;
        }
      }
    }
  }
  return null;
}

export function mergedPlanApiToTableRows(out: MergedPlanOut): MergedPlanTableData {
  const columns: MergedPlanColumn[] = out.debts.map((d) => ({
    debtId: d.debtId,
    debtName: d.debtName,
  }));

  const rows: MergedPlanTableRow[] = [];
  let idx = 0;

  for (const apiRow of out.rows) {
    const cells = apiRow.debts.map(cellFromApi);
    const strategyContribution = cells.reduce((sum, c) => sum + c.strategyContribution, 0);
    const totalPayment = cells.reduce((sum, c) => sum + c.payment, 0);
    const totalPrincipal = cells.reduce((sum, c) => sum + c.principal, 0);
    const totalInterest = cells.reduce((sum, c) => sum + c.interest, 0);
    const totalRemainingBalance = cells.reduce((sum, c) => sum + c.balance, 0);

    rows.push({
      id: `merged-row-${idx++}-${apiRow.yearMonth}`,
      month: formatDebtPlanYearMonth(apiRow.yearMonth),
      budgetUsed: apiRow.budgetUsed,
      strategyAvailablePool: apiRow.strategyAvailablePool,
      cells,
      cellsByDebtId: groupCellsByDebtId(cells),
      strategyContribution,
      totalPayment,
      totalPrincipal,
      totalInterest,
      totalRemainingBalance,
      rowType: 'normal',
    });

    for (const cell of cells) {
      if (cell.recalculationCause == null) {
        continue;
      }
      const cause = cell.recalculationCause;
      const snapshotPaymentId =
        priorPaymentIdForSnapshot(rows, rows.length - 1) ?? cell.paymentId;
      rows.push(
        emptyFillerRow({
          id: `merged-filler-${idx++}`,
          rowType: planRecalculationRowType(cause),
          fillerMessage: getPlanRecalculationMessage(cause),
          recalculationCause: cause,
          snapshotPaymentId,
          paymentId: snapshotPaymentId,
        }),
      );
    }
  }

  return { columns, rows };
}

export function mergedPlanRowHasUnpaid(row: MergedPlanTableRow): boolean {
  return row.rowType === 'normal' && row.cells.some((c) => c.status === 'unpaid');
}
