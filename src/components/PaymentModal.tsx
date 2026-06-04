import React, { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  DollarSign,
  Target,
  TrendingUp,
  Wallet,
  Info,
  CheckCircle2,
  Sparkles,
  AlertTriangle,
  PartyPopper,
  Rocket,
  Loader2,
  Calendar,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { format, isValid } from "date-fns";
import { cn } from "@/lib/utils";
import { apiService, ApiHttpError, EPaymentStatus, type CurrencyOut, type DebtPaymentRowOut } from "@/lib/api";
import { formatCurrencyAmount } from "@/lib/formatCurrency";

function getExtraPaymentTypeLabel(
  status: EPaymentStatus,
  t: (key: string) => string,
): string {
  switch (status) {
    case EPaymentStatus.PAID_MINIMAL:
      return t("common:paymentStatus.minimum");
    case EPaymentStatus.PAID_EXTRA:
      return t("common:paymentStatus.extra");
    case EPaymentStatus.PAID_PLANNED:
    case EPaymentStatus.PAID_PLANNED_AUTO:
      return t("common:paymentStatus.planned");
    default:
      return status;
  }
}

type PaymentOption = "planned" | "larger" | "minimum" | "extra";
type PaymentModalMode = "standard" | "extra-only";

interface PaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  debtName: string;
  planId: number;
  debtId: number;
  currency: CurrencyOut;
  plannedAmount: number;
  minimumAmount: number;
  isOverdue?: boolean;
  mode?: PaymentModalMode;
  onConfirmPayment: (amount: number, option: PaymentOption) => Promise<void>;
}

export function PaymentModal({
  open,
  onOpenChange,
  debtName,
  planId,
  debtId,
  currency,
  plannedAmount,
  minimumAmount,
  isOverdue = false,
  mode = "standard",
  onConfirmPayment,
}: PaymentModalProps) {
  const { t } = useTranslation(["modals", "common"]);
  const [selectedOption, setSelectedOption] = useState<PaymentOption>(mode === "extra-only" ? "extra" : "planned");
  const [customAmount, setCustomAmount] = useState<string>("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [confirmedAmount, setConfirmedAmount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [monthPaymentsLoading, setMonthPaymentsLoading] = useState(false);
  const [monthPaymentsError, setMonthPaymentsError] = useState<string | null>(null);
  const [monthPayments, setMonthPayments] = useState<DebtPaymentRowOut[]>([]);

  const paymentOptionInfo = useMemo(
    () =>
      ({
        planned: {
          title: t("modals:payment.options.plannedTitle"),
          description: t("modals:payment.options.plannedDescription"),
        },
        larger: {
          title: t("modals:payment.options.largerTitle"),
          description: t("modals:payment.options.largerDescription"),
        },
        minimum: {
          title: t("modals:payment.options.minimumTitle"),
          description: t("modals:payment.options.minimumDescription"),
        },
        extra: {
          title: t("modals:payment.options.extraTitle"),
          description: t("modals:payment.options.extraDescription"),
        },
      }) satisfies Record<PaymentOption, { title: string; description: string }>,
    [t],
  );

  const successMessages = useMemo(
    () =>
      ({
        planned: {
          title: t("modals:payment.success.plannedTitle"),
          subtitle: t("modals:payment.success.plannedSubtitle"),
        },
        larger: {
          title: t("modals:payment.success.largerTitle"),
          subtitle: t("modals:payment.success.largerSubtitle"),
        },
        minimum: {
          title: t("modals:payment.success.minimumTitle"),
          subtitle: t("modals:payment.success.minimumSubtitle"),
        },
        extra: {
          title: t("modals:payment.success.extraTitle"),
          subtitle: t("modals:payment.success.extraSubtitle"),
        },
      }) satisfies Record<PaymentOption, { title: string; subtitle: string }>,
    [t],
  );

  const monthYearLabel = format(new Date(), "MMMM yyyy");

  // Reset state when modal opens
  useEffect(() => {
    if (open) {
      setSelectedOption(mode === "extra-only" ? "extra" : "planned");
      setCustomAmount("");
      setShowSuccess(false);
      setConfirmedAmount(0);
      setIsSubmitting(false);
      setMonthPaymentsError(null);
      setMonthPayments([]);
    }
  }, [open, mode]);

  useEffect(() => {
    if (!open || mode !== "extra-only") return;
    const now = new Date();
    const formatIsoDate = (d: Date) => d.toISOString().slice(0, 10);
    const first = new Date(now.getFullYear(), now.getMonth(), 1);
    const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    let cancelled = false;
    setMonthPaymentsLoading(true);
    setMonthPaymentsError(null);
    setMonthPayments([]);

    apiService
      .getDebtPayments(planId, debtId, {
        fromDate: formatIsoDate(first),
        toDate: formatIsoDate(last),
      })
      .then((out) => {
        if (cancelled) return;
        setMonthPayments(out.payments ?? []);
      })
      .catch((err) => {
        if (cancelled) return;
        const message =
          err instanceof ApiHttpError
            ? `${err.message}${err.errorCode ? ` (${err.errorCode})` : ""}`
            : t("common:errors.failedToLoadMonthPayments");
        setMonthPaymentsError(message);
      })
      .finally(() => {
        if (cancelled) return;
        setMonthPaymentsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, mode, planId, debtId, t]);

  const getPaymentAmount = (): number => {
    if (mode === "extra-only") {
      return parseFloat(customAmount) || 0;
    }
    switch (selectedOption) {
      case "planned":
        return plannedAmount;
      case "larger":
        return parseFloat(customAmount) || plannedAmount;
      case "minimum":
        return minimumAmount;
      default:
        return plannedAmount;
    }
  };

  const paidStatuses = useMemo(
    () =>
      new Set<EPaymentStatus>([
        EPaymentStatus.PAID_PLANNED,
        EPaymentStatus.PAID_PLANNED_AUTO,
        EPaymentStatus.PAID_MINIMAL,
        EPaymentStatus.PAID_EXTRA,
      ]),
    [],
  );
  const thisMonthPaidRows = useMemo(
    () => monthPayments.filter((p) => paidStatuses.has(p.paymentStatus)),
    [monthPayments, paidStatuses],
  );
  const thisMonthPaidTotal = useMemo(
    () => thisMonthPaidRows.reduce((sum, p) => sum + p.amount, 0),
    [thisMonthPaidRows],
  );

  const handleConfirm = async () => {
    const amount = getPaymentAmount();
    setIsSubmitting(true);
    try {
      await onConfirmPayment(amount, selectedOption);
      setConfirmedAmount(amount);
      setShowSuccess(true);
      setTimeout(() => {
        onOpenChange(false);
      }, 2500);
    } catch {
      // Parent shows error toast; keep form open for retry
    } finally {
      setIsSubmitting(false);
    }
  };

  const isValidCustomAmount =
    mode === "extra-only"
      ? (parseFloat(customAmount) || 0) > 0
      : selectedOption !== "larger" || (parseFloat(customAmount) > plannedAmount);

  // Success State View
  if (showSuccess) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[420px] p-0 overflow-hidden bg-background border-border">
          <div className="relative py-12 px-6">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "0.5s" }} />
            </div>

            {/* Success Content */}
            <div className="relative z-10 flex flex-col items-center text-center space-y-6">
              {/* Animated Check Circle */}
              <div className="relative">
                {/* Outer ring animation */}
                <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" style={{ animationDuration: "1.5s" }} />
                {/* Middle ring */}
                <div className="absolute -inset-3 rounded-full border-4 border-primary/30 animate-[spin_3s_linear_infinite]" />
                {/* Inner circle with check */}
                <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary to-emerald-500 flex items-center justify-center shadow-lg shadow-primary/30 animate-scale-in">
                  <CheckCircle2 className="h-10 w-10 text-white animate-fade-in" style={{ animationDelay: "0.2s" }} />
                </div>
                {/* Sparkle decorations */}
                <Sparkles className="absolute -top-2 -right-2 h-5 w-5 text-amber-400 animate-bounce" style={{ animationDelay: "0.3s" }} />
                <Sparkles className="absolute -bottom-1 -left-3 h-4 w-4 text-primary animate-bounce" style={{ animationDelay: "0.5s" }} />
              </div>

              {/* Amount */}
              <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
                <p className="text-4xl font-bold bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
                  ${confirmedAmount.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{t("modals:payment.paymentAdded")}</p>
              </div>

              {/* Success Message */}
              <div className="animate-fade-in space-y-2" style={{ animationDelay: "0.5s" }}>
                <div className="flex items-center justify-center gap-2">
                  {(selectedOption === "larger" || selectedOption === "extra") && <Rocket className="h-5 w-5 text-emerald-500" />}
                  {selectedOption === "planned" && <PartyPopper className="h-5 w-5 text-primary" />}
                  <h3 className="text-xl font-bold text-foreground">
                    {successMessages[selectedOption].title}
                  </h3>
                </div>
                <p className="text-muted-foreground max-w-xs">
                  {successMessages[selectedOption].subtitle}
                </p>
              </div>

              {/* Debt Name */}
              <div className="animate-fade-in px-4 py-2 rounded-full bg-muted/50 border border-border" style={{ animationDelay: "0.7s" }}>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{debtName}</span>
                </p>
              </div>

              {/* Progress indicator */}
              <div className="w-full max-w-[200px] animate-fade-in" style={{ animationDelay: "0.9s" }}>
                <div className="h-1 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-emerald-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ 
                      width: "100%",
                      animation: "slideIn 1.5s ease-out forwards"
                    }} 
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">{t("common:closingAutomatically")}</p>
              </div>
            </div>
          </div>

          <style>{`
            @keyframes slideIn {
              from { width: 0%; }
              to { width: 100%; }
            }
          `}</style>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] p-0 overflow-hidden bg-background border-border">
        {/* Header with gradient */}
        <div className={cn(
          "px-6 py-5 border-b",
          mode === "extra-only"
            ? "bg-gradient-to-r from-emerald-500/15 via-primary/10 to-teal-500/10 border-emerald-200/40 dark:border-emerald-800/40"
            : isOverdue
              ? "bg-gradient-to-r from-amber-500/10 to-orange-500/10 border-amber-200/50"
              : "bg-gradient-to-r from-primary/5 to-primary/10 border-primary/10"
        )}>
          <DialogHeader>
            <div className="flex items-start gap-3">
              {mode === "extra-only" ? (
                <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/25 shrink-0">
                  <Rocket className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                </div>
              ) : isOverdue ? (
                <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
              ) : null}
              <div className="min-w-0">
                <DialogTitle className="text-xl font-bold">
                  {mode === "extra-only"
                    ? t("modals:payment.addExtraPayment")
                    : isOverdue
                      ? t("modals:payment.overduePayment")
                      : t("modals:payment.addPayment")}
                </DialogTitle>
                <DialogDescription className="text-muted-foreground mt-1">
                  {debtName}
                </DialogDescription>
                {mode === "extra-only" && (
                  <p className="text-sm text-emerald-700/90 dark:text-emerald-400/90 mt-2 leading-snug">
                    {t("modals:payment.extraSubtitle")}
                  </p>
                )}
              </div>
            </div>
          </DialogHeader>
        </div>

        <div className="px-6 py-5 space-y-4">
          {mode === "extra-only" ? (
            <>
              {/* Month covered hero */}
              <div className="relative overflow-hidden rounded-xl border border-emerald-200/60 dark:border-emerald-800/50 bg-gradient-to-br from-emerald-50/80 via-background to-primary/5 dark:from-emerald-950/40 dark:via-background dark:to-primary/5 p-4">
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-emerald-400/10 blur-2xl" />
                <div className="relative flex items-start gap-3">
                  <div className="p-2 rounded-full bg-emerald-500/15 border border-emerald-500/30">
                    <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-emerald-800 dark:text-emerald-300">{t("modals:payment.monthCoveredTitle")}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {t("modals:payment.monthCoveredDescription", { monthYear: monthYearLabel })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <Wallet className="h-4 w-4" />
                    <span className="text-xs font-medium uppercase tracking-wide">{t("modals:payment.minimum")}</span>
                  </div>
                  <p className="text-xl font-bold text-foreground tabular-nums">
                    {formatCurrencyAmount(minimumAmount, currency)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{t("modals:payment.requiredThisMonth")}</p>
                </div>
                <div className="rounded-xl border border-emerald-200/50 dark:border-emerald-800/40 bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 p-4 shadow-sm">
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 mb-2">
                    <CheckCircle2 className="h-4 w-4" />
                    <span className="text-xs font-medium uppercase tracking-wide">{t("modals:payment.paid")}</span>
                  </div>
                  <p className="text-xl font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                    {formatCurrencyAmount(thisMonthPaidTotal, currency)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t("modals:payment.paymentsRecorded", { count: thisMonthPaidRows.length })}
                  </p>
                </div>
              </div>

              {/* This month's payments */}
              <div className="rounded-xl border border-border bg-card/50 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <h4 className="font-semibold text-sm">{t("modals:payment.paymentsThisMonth")}</h4>
                  </div>
                  {!monthPaymentsLoading && !monthPaymentsError && thisMonthPaidRows.length > 0 && (
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                      {t("modals:payment.totalCount", { count: thisMonthPaidRows.length })}
                    </span>
                  )}
                </div>
                <div className="p-3">
                  {monthPaymentsLoading ? (
                    <div className="flex flex-col items-center justify-center py-8 gap-2">
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">{t("modals:payment.loadingPayments")}</p>
                    </div>
                  ) : monthPaymentsError ? (
                    <div className="flex items-start gap-2 rounded-lg bg-destructive/10 border border-destructive/20 p-3">
                      <AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                      <p className="text-sm text-destructive">{monthPaymentsError}</p>
                    </div>
                  ) : thisMonthPaidRows.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-6">{t("modals:payment.noPaymentsYet")}</p>
                  ) : (
                    <ul className="space-y-2 max-h-40 overflow-y-auto pr-1">
                      {thisMonthPaidRows.map((p) => {
                        const paidDate = new Date(p.actionAt);
                        return (
                        <li
                          key={`${p.actionAt}-${p.amount}-${p.paymentStatus}`}
                          className="flex items-center justify-between gap-3 rounded-lg border border-border/60 bg-background px-3 py-2.5 transition-colors hover:bg-muted/40"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg bg-muted/60 text-muted-foreground">
                              <span className="text-sm font-bold leading-none">
                                {isValid(paidDate) ? format(paidDate, "d") : "—"}
                              </span>
                              <span className="text-[10px] uppercase leading-tight mt-0.5">
                                {isValid(paidDate) ? format(paidDate, "MMM") : ""}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium truncate">
                                {getExtraPaymentTypeLabel(p.paymentStatus, t)}
                              </p>
                              <p className="text-xs text-muted-foreground">{t("modals:payment.appliedToBalance")}</p>
                            </div>
                          </div>
                          <span className="text-sm font-semibold tabular-nums shrink-0">
                            {formatCurrencyAmount(p.amount, currency)}
                          </span>
                        </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              {/* Extra amount input */}
              <div className="relative rounded-xl border-2 border-emerald-500/60 bg-gradient-to-r from-emerald-50/90 to-teal-50/50 dark:from-emerald-950/30 dark:to-teal-950/20 p-5 shadow-lg shadow-emerald-500/10">
                <div className="absolute -top-2.5 left-4">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-semibold text-white shadow-sm">
                    <Zap className="h-3 w-3" />
                    {t("modals:payment.principalOnly")}
                  </span>
                </div>
                <div className="space-y-3 pt-1">
                  <div>
                    <Label htmlFor="extra-amount" className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                      {t("modals:payment.extraAmountLabel")}
                    </Label>
                    <p className="text-xs text-muted-foreground mt-1">
                      {t("modals:payment.extraAmountHint")}
                    </p>
                  </div>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-600/80" />
                    <Input
                      id="extra-amount"
                      type="number"
                      placeholder={t("modals:addDebt.amountPlaceholder")}
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="h-12 pl-11 text-lg font-semibold border-emerald-300/80 bg-background/80 focus-visible:ring-emerald-500 focus-visible:border-emerald-500"
                      min={0.01}
                      step="0.01"
                    />
                  </div>
                  {customAmount && (parseFloat(customAmount) || 0) <= 0 && (
                    <p className="text-xs text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                      {t("modals:payment.amountGreaterThanZero")}
                    </p>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="rounded-lg p-4 flex gap-3 bg-emerald-500/5 border border-emerald-200/40 dark:border-emerald-800/30">
                <Info className="h-5 w-5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <p className="font-medium text-sm mb-1 text-emerald-800 dark:text-emerald-300">
                    {paymentOptionInfo.extra.title}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {paymentOptionInfo.extra.description}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Payment Options */}
              <div className="space-y-3">
            {/* Planned Amount - Featured Option */}
            <div
              onClick={() => setSelectedOption("planned")}
              className={cn(
                "relative cursor-pointer rounded-xl p-4 transition-all duration-200 border-2",
                selectedOption === "planned"
                  ? "border-primary bg-gradient-to-r from-primary/5 to-primary/10 shadow-lg shadow-primary/10"
                  : "border-muted hover:border-primary/30 hover:bg-muted/30"
              )}
            >
              {selectedOption === "planned" && (
                <div className="absolute -top-2 -right-2">
                  <div className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    {t("common:actions.recommended")}
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-2.5 rounded-lg",
                    selectedOption === "planned"
                      ? "bg-primary/20"
                      : "bg-muted"
                  )}>
                    <Target className={cn(
                      "h-5 w-5",
                      selectedOption === "planned" ? "text-primary" : "text-muted-foreground"
                    )} />
                  </div>
                  <div>
                    <p className={cn(
                      "font-semibold",
                      selectedOption === "planned" ? "text-primary" : "text-foreground"
                    )}>
                      {t("modals:payment.payPlannedAmount")}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t("modals:payment.stayOnTrack")}
                    </p>
                  </div>
                </div>
                <div className={cn(
                  "text-right",
                  selectedOption === "planned" ? "text-primary" : "text-foreground"
                )}>
                  <p className="text-2xl font-bold">${plannedAmount}</p>
                </div>
              </div>
              {selectedOption === "planned" && (
                <div className="mt-3 flex items-center justify-center">
                  <CheckCircle2 className="h-4 w-4 text-primary mr-1.5" />
                  <span className="text-sm text-primary font-medium">{t("common:actions.selected")}</span>
                </div>
              )}
            </div>

            {/* Larger Amount Option */}
            <div
              onClick={() => setSelectedOption("larger")}
              className={cn(
                "cursor-pointer rounded-xl p-4 transition-all duration-200 border-2",
                selectedOption === "larger"
                  ? "border-amber-500 bg-gradient-to-r from-amber-50 to-amber-100/50 dark:from-amber-500/10 dark:to-amber-500/5 shadow-lg shadow-amber-500/10"
                  : "border-muted hover:border-amber-300 hover:bg-muted/30"
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-2.5 rounded-lg",
                    selectedOption === "larger"
                      ? "bg-amber-500/20"
                      : "bg-muted"
                  )}>
                    <TrendingUp className={cn(
                      "h-5 w-5",
                      selectedOption === "larger" ? "text-amber-600" : "text-muted-foreground"
                    )} />
                  </div>
                  <div>
                    <p className={cn(
                      "font-semibold",
                      selectedOption === "larger" ? "text-amber-700 dark:text-amber-500" : "text-foreground"
                    )}>
                      {t("modals:payment.payLargerAmount")}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t("modals:payment.payExtraInterest")}
                    </p>
                  </div>
                </div>
                {selectedOption === "larger" && (
                  <CheckCircle2 className="h-5 w-5 text-amber-600" />
                )}
              </div>
              {selectedOption === "larger" && (
                <div className="mt-4 space-y-2">
                  <Label htmlFor="custom-amount" className="text-sm text-amber-700 dark:text-amber-500">
                    {t("modals:payment.enterAmountMoreThan", { amount: plannedAmount })}
                  </Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-amber-600" />
                    <Input
                      id="custom-amount"
                      type="number"
                      placeholder={`${plannedAmount + 50}`}
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="pl-9 border-amber-300 focus-visible:ring-amber-500"
                      min={plannedAmount + 1}
                    />
                  </div>
                  {customAmount && parseFloat(customAmount) <= plannedAmount && (
                    <p className="text-xs text-amber-600 flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3" />
                      {t("modals:payment.amountMustBeGreater", { amount: plannedAmount })}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Minimum Amount Option */}
            <div
              onClick={() => setSelectedOption("minimum")}
              className={cn(
                "cursor-pointer rounded-xl p-4 transition-all duration-200 border-2",
                selectedOption === "minimum"
                  ? "border-muted-foreground/50 bg-muted/50"
                  : "border-muted hover:border-muted-foreground/30 hover:bg-muted/30"
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-2.5 rounded-lg",
                    selectedOption === "minimum"
                      ? "bg-muted-foreground/20"
                      : "bg-muted"
                  )}>
                    <Wallet className={cn(
                      "h-5 w-5",
                      selectedOption === "minimum" ? "text-muted-foreground" : "text-muted-foreground/70"
                    )} />
                  </div>
                  <div>
                    <p className={cn(
                      "font-semibold",
                      selectedOption === "minimum" ? "text-foreground" : "text-foreground"
                    )}>
                      {t("modals:payment.payMinimumOnly")}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t("modals:payment.coverMinimum")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <p className={cn(
                    "text-lg font-semibold",
                    selectedOption === "minimum" ? "text-foreground" : "text-muted-foreground"
                  )}>
                    ${minimumAmount}
                  </p>
                  {selectedOption === "minimum" && (
                    <CheckCircle2 className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
              </div>
            </div>
              </div>

              {/* Info Box */}
              <div className={cn(
                "rounded-lg p-4 flex gap-3",
                selectedOption === "planned" && "bg-primary/5 border border-primary/20",
                selectedOption === "larger" && "bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30",
                selectedOption === "minimum" && "bg-muted border border-muted-foreground/20"
              )}>
                <Info className={cn(
                  "h-5 w-5 shrink-0 mt-0.5",
                  selectedOption === "planned" && "text-primary",
                  selectedOption === "larger" && "text-amber-600",
                  selectedOption === "minimum" && "text-muted-foreground"
                )} />
                <div>
                  <p className={cn(
                    "font-medium text-sm mb-1",
                    selectedOption === "planned" && "text-primary",
                    selectedOption === "larger" && "text-amber-700 dark:text-amber-500",
                    selectedOption === "minimum" && "text-foreground"
                  )}>
                    {paymentOptionInfo[selectedOption].title}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {paymentOptionInfo[selectedOption].description}
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <DialogFooter className={cn(
          "px-6 py-4 border-t",
          mode === "extra-only" ? "bg-gradient-to-r from-muted/40 to-emerald-500/5" : "bg-muted/30"
        )}>
          <div className="flex items-center justify-between w-full gap-4">
            <div className="text-left min-w-0">
              <p className="text-sm text-muted-foreground">
                {mode === "extra-only" ? t("modals:payment.extraPayment") : t("modals:payment.paymentAmount")}
              </p>
              <p className={cn(
                "text-2xl font-bold tabular-nums truncate",
                mode === "extra-only" && getPaymentAmount() > 0 && "text-emerald-700 dark:text-emerald-300"
              )}>
                {mode === "extra-only"
                  ? formatCurrencyAmount(getPaymentAmount(), currency)
                  : `$${getPaymentAmount().toLocaleString()}`}
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isSubmitting}
              >
                {t("common:actions.cancel")}
              </Button>
              <Button
                onClick={() => void handleConfirm()}
                disabled={!isValidCustomAmount || isSubmitting}
                variant="hero"
                className={cn(
                  "min-w-[140px]",
                  mode === "extra-only" &&
                    "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-md shadow-emerald-500/20",
                  isOverdue && mode !== "extra-only" &&
                    "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
                )}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    {t("common:actions.saving")}
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    {mode === "extra-only" ? t("modals:payment.addExtraPayment") : t("modals:payment.addPayment")}
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
