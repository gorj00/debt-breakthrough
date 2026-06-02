import { addMonths, differenceInCalendarMonths, format, isValid, parse, startOfMonth } from 'date-fns';
import {
  EDebtStatus,
  EDebtType,
  EMonthlyPaymentStatus,
  type DebtOut,
} from '@/lib/api';

export type PaymentState =
  | 'pending'
  | 'overdue'
  | 'paid'
  | 'autopay-scheduled'
  | 'autopay-paid'
  | 'completed';

export interface DisplayedDebtTile {
  id: string;
  debtId: number;
  name: string;
  debtType: EDebtType;
  balance: number;
  originalBalance: number;
  interestRate: number;
  minimumPayment: number;
  monthlyPayment: number;
  nextMonthMonthlyPayment: number;
  dueDate: number;
  principalPaid: number;
  currentInterest: number;
  remainingInterestEstimate: number;
  progressRatio: number;
  autopay: boolean;
  paymentState: PaymentState;
  paidDate?: string;
  debtFreeDate: string | null;
  debtStatus: EDebtStatus;
  monthlyPaymentStatus: EMonthlyPaymentStatus;
}

export function toPaymentState(
  status: EDebtStatus,
  autoPayoff: boolean,
  monthlyPaymentStatus: EMonthlyPaymentStatus,
): PaymentState {
  if (status === EDebtStatus.PAID_OFF || status === EDebtStatus.CLOSED) {
    return 'completed';
  }
  if (monthlyPaymentStatus === EMonthlyPaymentStatus.BEHIND_DUE_DATE) {
    return 'overdue';
  }
  if (autoPayoff && monthlyPaymentStatus === EMonthlyPaymentStatus.PAID) {
    return 'autopay-paid';
  }
  if (
    autoPayoff &&
    (monthlyPaymentStatus === EMonthlyPaymentStatus.AWAITING_DUE_DATE ||
      monthlyPaymentStatus === EMonthlyPaymentStatus.DUE_DATE)
  ) {
    return 'autopay-scheduled';
  }
  if (!autoPayoff && monthlyPaymentStatus === EMonthlyPaymentStatus.PAID) {
    return 'paid';
  }
  return 'pending';
}

export function debtOutToDisplayedTile(d: DebtOut): DisplayedDebtTile {
  return {
    id: String(d.debtId),
    debtId: d.debtId,
    name: d.name,
    debtType: d.debtType,
    balance: d.currentBalance,
    originalBalance: d.originalBalance,
    interestRate: d.interestRate,
    minimumPayment: d.minimumPayment,
    monthlyPayment: d.monthlyPayment,
    nextMonthMonthlyPayment: d.nextMonthMonthlyPayment,
    dueDate: d.monthlyDueDate,
    principalPaid: d.principalPaid,
    currentInterest: d.currentInterest,
    remainingInterestEstimate: d.projectedInterestFromCurrentBalanceStrategy,
    progressRatio: Number(d.progress),
    autopay: d.autoPayoff,
    paymentState: toPaymentState(d.status, d.autoPayoff, d.monthlyPaymentStatus),
    paidDate: d.lastPaidDate ?? undefined,
    debtFreeDate: d.debtFreeDate,
    debtStatus: d.status,
    monthlyPaymentStatus: d.monthlyPaymentStatus,
  };
}

export function debtTypeLabel(debtType: EDebtType): string {
  switch (debtType) {
    case EDebtType.CREDIT_CARD:
      return 'Credit Card';
    case EDebtType.STUDENT_LOAN:
      return 'Student Loan';
    case EDebtType.MORTGAGE:
      return 'Mortgage';
    case EDebtType.AUTO_LOAN:
      return 'Auto Loan';
    case EDebtType.LOAN:
      return 'Loan';
    case EDebtType.FAMILY_LOAN:
      return 'Family Loan';
    case EDebtType.FRIENDS_LOAN:
      return 'Friends Loan';
    case EDebtType.EMPLOYEE_LOAN:
      return 'Employee Loan';
    case EDebtType.MEDICAL_LOAN:
      return 'Medical Loan';
    case EDebtType.OTHER:
    default:
      return 'Debt';
  }
}

export function formatPayoffFromYearMonth(
  debtFreeDate: string | null,
): { formatted: string; years: number; months: number } | null {
  if (!debtFreeDate) {
    return null;
  }
  const parsed = parse(debtFreeDate, 'yyyy-MM', new Date());
  if (!isValid(parsed)) {
    return null;
  }
  const now = startOfMonth(new Date());
  const target = startOfMonth(parsed);
  const totalMonths = Math.max(0, differenceInCalendarMonths(target, now));
  return {
    formatted: format(parsed, 'MMM yyyy'),
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
  };
}
