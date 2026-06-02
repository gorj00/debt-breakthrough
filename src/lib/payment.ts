import { EPaymentStatus, EPaymentType, type PaymentIn } from '@/lib/api';

export type PaymentModalOption = 'planned' | 'larger' | 'minimum' | 'extra';

export function paymentInFromModalOption(
  amount: number,
  option: PaymentModalOption,
  autopay: boolean,
): PaymentIn {
  let status: EPaymentStatus;
  if (option === 'minimum') {
    status = EPaymentStatus.PAID_MINIMAL;
  } else if (option === 'larger' || option === 'extra') {
    status = EPaymentStatus.PAID_EXTRA;
  } else if (autopay) {
    status = EPaymentStatus.PAID_PLANNED_AUTO;
  } else {
    status = EPaymentStatus.PAID_PLANNED;
  }

  return {
    amount,
    status,
    type: EPaymentType.DEBT_DEBIT,
  };
}

export function paymentErrorMessage(errorCode: string | undefined): string {
  switch (errorCode) {
    case 'E007':
      return 'Payment amount is less than the minimum payment for this debt.';
    case 'E009':
      return 'This plan does not belong to your account.';
    case 'E010':
      return 'Plan not found.';
    case 'E019':
      return 'Debt not found on this plan.';
    case 'E023':
      return 'Extra payment is available only after this month is already fully paid.';
    default:
      return 'Could not record the payment. Please try again.';
  }
}
