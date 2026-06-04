import React from "react";
import Header from "@/components/Landing/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import {
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  DollarSign,
  Calendar,
  Percent,
  CreditCard,
  GraduationCap,
  Home,
  Car,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  FileText,
  Banknote,
  Share2,
  Mail,
  Zap,
  Clock,
  CircleCheck,
  CircleMinus,
  CircleDot,
  RotateCcw,
  RefreshCw,
  Loader2,
  X,
  Printer,
  FileDown,
  TrendingUp,
  TrendingDown,
  Target,
  Brain,
  ExternalLink,
  Info,
  HelpCircle,
  Bell,
  MessageSquare,
  CheckCircle2,
  Calculator,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useState, useEffect, useRef, useMemo } from "react";
import { format, addMonths, parse, isValid } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import { AddNewDebtModal } from "@/components/AddDebtModal";
import StrategyVisualization from "@/components/StrategyVisualization";
import { PaymentModal } from "@/components/PaymentModal";
import { ChangeStrategyModal } from "@/components/ChangeStrategyModal";
import PaymentCalendar from "@/components/PaymentCalendar";
import { PaymentActionButton } from "@/components/PaymentActionButton";
import type { LucideIcon } from "lucide-react";
import {
  ApiHttpError,
  apiService,
  EDebtStatus,
  EDebtType,
  EMonthlyPaymentStatus,
  EPaymentStatus,
  EPlanStatus,
  EPlanType,
  type CurrencyOut,
  type DebtPaymentRowOut,
  type DebtListDisplayedPlanOut,
  type DebtListInitiatedPlanOut,
  type PlanDetailSummaryOut,
} from "@/lib/api";
import {
  debtOutToDisplayedTile,
  debtTypeLabel,
  formatPayoffFromYearMonth,
  type DisplayedDebtTile,
} from "@/lib/displayedDebt";
import {
  DEBT_PLAN_TABLE_COLUMN_COUNT,
  debtPlanApiRowsToTableRows,
  debtPlanMonthRowSpans,
  getDebtRecalculationMessage,
  horizonUiToApi,
  type DebtPlanHorizonUi,
  type DebtPlanRowType,
  type DebtPlanTableRow,
  type DebtPlanTrackingStatus,
} from "@/lib/debtPlan";
import {
  getDebtPlanFillerRowClass,
  getDebtPlanFillerTextClass,
  getDebtPlanStatusIcon,
  getDebtPlanStatusLabel,
  getDebtPlanStatusStyles,
} from "@/lib/debtPlanStatusUi";
import { MergedPlanTrackingTable } from "@/components/MergedPlanTrackingTable";
import { formatCurrencyAmount } from "@/lib/formatCurrency";
import { paymentErrorMessage, paymentInFromModalOption } from "@/lib/payment";
import { Trans, useTranslation } from "react-i18next";
import type { TFunction } from "i18next";

/** Backend rate is a fraction; show as % with at most 2 decimal places (integer rounding avoids float noise). */
function formatInitiatedDebtAprPercent(backendRate: number): string {
  const percent = backendRate * 100;
  const roundedPercent = Math.round(percent * 100) / 100;
  return roundedPercent.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

function monthYearToTargetYearMonth(monthName: string, year: string, monthNames: readonly string[]): string | null {
  const monthIndex = monthNames.indexOf(monthName);
  if (monthIndex < 0 || !year) {
    return null;
  }
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
}

type BudgetForTargetFeedbackProps = {
  variant: "amber" | "primary";
  loading: boolean;
  notFeasible: boolean;
  calculatedBudget: number | null;
  projectedDebtFreeYearMonth: string | null;
  currency: CurrencyOut | undefined;
  applyAction?: {
    label: string;
    loading: boolean;
    disabled?: boolean;
    onClick: () => void;
  };
};

function BudgetForTargetFeedback({
  variant,
  loading,
  notFeasible,
  calculatedBudget,
  projectedDebtFreeYearMonth,
  currency,
  applyAction,
}: BudgetForTargetFeedbackProps) {
  const { t } = useTranslation(["paymentPlan", "common"]);
  const accentText = variant === "amber" ? "text-amber-700" : "text-primary";
  const successBg =
    variant === "amber"
      ? "bg-amber-500/20 border-amber-500/30"
      : "bg-primary/20 border-primary/30";
  const projected = projectedDebtFreeYearMonth
    ? formatPayoffFromYearMonth(projectedDebtFreeYearMonth)
    : null;

  if (loading) {
    return (
      <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 border border-border text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin shrink-0" />
        {t("paymentPlan:budgetTarget.calculating")}
      </div>
    );
  }

  if (notFeasible) {
    return (
      <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 space-y-2">
        <p className="text-sm font-medium text-red-800 dark:text-red-200">
          {t("paymentPlan:budgetTarget.notFeasibleTitle")}
        </p>
        <p className="text-xs text-red-700 dark:text-red-300">
          {t("paymentPlan:budgetTarget.notFeasibleHint")}{" "}
          <a href="/#contact" className="font-medium underline underline-offset-2 hover:text-red-900 dark:hover:text-red-100">
            {t("paymentPlan:budgetTarget.contactUs")}
          </a>{" "}
          {t("paymentPlan:budgetTarget.notFeasibleSuffix")}
        </p>
      </div>
    );
  }

  if (calculatedBudget === null) {
    return null;
  }

  return (
    <div className={`p-3 rounded-lg border space-y-2 ${successBg}`}>
      <p className="text-sm font-medium text-foreground">
        {t("paymentPlan:budgetTarget.requiredMonthly")}{" "}
        <span className={`font-bold ${accentText}`}>
          {currency
            ? formatCurrencyAmount(calculatedBudget, currency)
            : `$${calculatedBudget.toLocaleString()}`}
          {t("paymentPlan:budgetTarget.perMonth")}
        </span>
      </p>
      {projected && (
        <p className="text-xs text-muted-foreground">
          {t("paymentPlan:budgetTarget.projectedDebtFree")}{" "}
          <span className="font-medium text-foreground">{projected.formatted}</span>
        </p>
      )}
      <p className="text-xs text-muted-foreground leading-relaxed">
        {t("paymentPlan:budgetTarget.estimateNote")}
      </p>
      {applyAction && (
        <Button
          type="button"
          variant="hero"
          size="sm"
          className="gap-2"
          disabled={applyAction.loading || applyAction.disabled}
          onClick={applyAction.onClick}
        >
          {applyAction.loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Zap className="h-4 w-4" />
          )}
          {applyAction.loading ? t("common:actions.saving") : applyAction.label}
        </Button>
      )}
    </div>
  );
}

type PlanUiMethod = "snowball" | "avalanche" | "ai-dynamic";

function planTypeToUiMethod(type: EPlanType): PlanUiMethod {
  switch (type) {
    case EPlanType.SNOWBALL:
      return "snowball";
    case EPlanType.AVALANCHE:
      return "avalanche";
    case EPlanType.AI_DYNAMIC:
      return "ai-dynamic";
  }
}

function planMethodDisplayName(
  t: TFunction<["paymentPlan", "common"]>,
  method: PlanUiMethod,
  variant: "short" | "long" = "long",
): string {
  switch (method) {
    case "snowball":
      return variant === "short" ? t("common:strategy.snowball") : t("common:strategy.snowballStrategy");
    case "avalanche":
      return variant === "short" ? t("common:strategy.avalanche") : t("common:strategy.avalancheStrategy");
    case "ai-dynamic":
      return variant === "short" ? t("common:strategy.aiDynamic") : t("common:strategy.aiDynamicStrategy");
  }
}

function horizonLabel(t: TFunction<["paymentPlan", "common"]>, horizon: DebtPlanHorizonUi): string {
  switch (horizon) {
    case "1 year":
      return t("paymentPlan:horizon.oneYear");
    case "3 years":
      return t("paymentPlan:horizon.threeYears");
    case "5 years":
      return t("paymentPlan:horizon.fiveYears");
    case "All":
      return t("paymentPlan:horizon.all");
  }
}

function initiatedPlanDebtTypeIcon(debtType: EDebtType): LucideIcon {
  switch (debtType) {
    case EDebtType.CREDIT_CARD:
      return CreditCard;
    case EDebtType.STUDENT_LOAN:
      return GraduationCap;
    case EDebtType.MORTGAGE:
      return Home;
    case EDebtType.AUTO_LOAN:
      return Car;
    case EDebtType.LOAN:
    case EDebtType.FAMILY_LOAN:
    case EDebtType.FRIENDS_LOAN:
    case EDebtType.EMPLOYEE_LOAN:
    case EDebtType.MEDICAL_LOAN:
      return Banknote;
    case EDebtType.OTHER:
    default:
      return DollarSign;
  }
}

/** Tile model for active-plan debt cards (from GET displayed-debts). */
type Debt = DisplayedDebtTile;

type PlanTrackingStatus = "paid-auto" | "paid" | "extra" | "missed" | "unpaid" | "paid-extra" | "completed";
type PlanTrackingRowType = "normal" | "filler-extra" | "filler-missed" | "filler-plan-change" | "parent" | "subrow";

interface PlanTrackingRow {
  id: string;
  month: string;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
  status: PlanTrackingStatus;
  rowType: PlanTrackingRowType;
  subRows?: PlanTrackingRow[];
}

const getStatusIcon = (status: PlanTrackingStatus | DebtPlanTrackingStatus) => {
  switch (status) {
    case "paid-auto":
      return <Zap className="h-4 w-4" />;
    case "paid":
      return <CircleCheck className="h-4 w-4" />;
    case "extra":
      return <Plus className="h-4 w-4" />;
    case "paid-extra":
      return <Plus className="h-4 w-4" />;
    case "missed":
      return <XCircle className="h-4 w-4" />;
    case "unpaid":
      return <Clock className="h-4 w-4" />;
    case "completed":
      return <CheckCircle2 className="h-4 w-4" />;
  }
};

const getStatusStyles = (status: PlanTrackingStatus) => {
  switch (status) {
    case "paid-auto":
      return "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800/50";
    case "paid":
      return "bg-primary/10 text-primary border-primary/20 dark:bg-primary/20 dark:text-primary dark:border-primary/30";
    case "extra":
      return "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-300 dark:border-purple-800/50";
    case "paid-extra":
      return "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-300 dark:border-purple-800/50";
    case "missed":
      return "bg-red-100 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-300 dark:border-red-800/50";
    case "unpaid":
      return "bg-muted text-muted-foreground border-border";
    case "completed":
      return "bg-green-100 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-300 dark:border-green-800/50";
  }
};

const getStatusLabel = (t: TFunction<"common">, status: PlanTrackingStatus) => {
  switch (status) {
    case "paid-auto":
      return t("common:paymentStatus.paidAuto");
    case "paid":
      return t("common:paymentStatus.paid");
    case "extra":
      return t("common:paymentStatus.extra");
    case "paid-extra":
      return t("common:paymentStatus.paidPlusExtra");
    case "missed":
      return t("common:paymentStatus.missed");
    case "unpaid":
      return t("common:paymentStatus.unpaid");
    case "completed":
      return t("common:paymentStatus.paidOff");
  }
};

// Helper to format number: max 2 decimal places, but only if there are decimals
const formatNumber = (num: number): string => {
  if (num % 1 === 0) {
    return num.toString();
  }
  return num.toFixed(2);
};

// Generate sample data with specific sequence: Paid auto, paid auto, paid + Extra (same month), filler-extra, Paid auto, paid auto, Missed, filler-missed, Paid, filler-plan-change, Paid auto, Unpaid, Unpaid, Unpaid
const generatePlanTrackingData = (): PlanTrackingRow[] => {
  const rows: PlanTrackingRow[] = [];
  const baseDate = new Date("2024-01-15");
  let balance = 5000;

  // Row 1: Jan 2024 - Paid auto
  let date = new Date(baseDate);
  let payment = 250,
    interest = 35,
    principal = payment - interest;
  balance -= principal;
  rows.push({
    id: "row-1",
    month: "Jan 2024",
    payment,
    principal,
    interest,
    balance,
    status: "paid-auto",
    rowType: "normal",
  });

  // Row 2: Feb 2024 - Paid auto
  date.setMonth(date.getMonth() + 1);
  payment = 250;
  interest = 35;
  principal = payment - interest;
  balance -= principal;
  rows.push({
    id: "row-2",
    month: "Feb 2024",
    payment,
    principal,
    interest,
    balance,
    status: "paid-auto",
    rowType: "normal",
  });

  // Row 3: Mar 2024 - Parent row with subrows for Paid and Extra
  date.setMonth(date.getMonth() + 1);
  const paidPayment = 250;
  const paidInterest = 35;
  const paidPrincipal = paidPayment - paidInterest;
  const extraPayment = 500;
  const extraInterest = 0;
  const extraPrincipal = extraPayment;
  balance -= paidPrincipal + extraPrincipal;
  rows.push({
    id: "row-3",
    month: "Mar 2024",
    payment: paidPayment + extraPayment,
    principal: paidPrincipal + extraPrincipal,
    interest: paidInterest,
    balance,
    status: "paid-extra",
    rowType: "parent",
    subRows: [
      {
        id: "row-3-sub-1",
        month: "",
        payment: paidPayment,
        principal: paidPrincipal,
        interest: paidInterest,
        balance: 0,
        status: "paid",
        rowType: "subrow",
      },
      {
        id: "row-3-sub-2",
        month: "",
        payment: extraPayment,
        principal: extraPrincipal,
        interest: extraInterest,
        balance: 0,
        status: "extra",
        rowType: "subrow",
      },
    ],
  });

  // Row 4: Filler - Extra payment recalculation
  rows.push({
    id: "row-4",
    month: "",
    payment: 0,
    principal: 0,
    interest: 0,
    balance: 0,
    status: "extra",
    rowType: "filler-extra",
  });

  // Row 5: Apr 2024 - Paid auto
  date.setMonth(date.getMonth() + 1);
  payment = 250;
  interest = 30;
  principal = payment - interest;
  balance -= principal;
  rows.push({
    id: "row-5",
    month: "Apr 2024",
    payment,
    principal,
    interest,
    balance,
    status: "paid-auto",
    rowType: "normal",
  });

  // Row 6: May 2024 - Paid auto
  date.setMonth(date.getMonth() + 1);
  payment = 250;
  interest = 28;
  principal = payment - interest;
  balance -= principal;
  rows.push({
    id: "row-6",
    month: "May 2024",
    payment,
    principal,
    interest,
    balance,
    status: "paid-auto",
    rowType: "normal",
  });

  // Row 7: Jun 2024 - Missed
  date.setMonth(date.getMonth() + 1);
  payment = 0;
  interest = 40;
  principal = 0;
  balance += interest; // Interest accrues
  rows.push({
    id: "row-7",
    month: "Jun 2024",
    payment,
    principal,
    interest,
    balance,
    status: "missed",
    rowType: "normal",
  });

  // Row 8: Filler - Missed payment recalculation
  rows.push({
    id: "row-8",
    month: "",
    payment: 0,
    principal: 0,
    interest: 0,
    balance: 0,
    status: "missed",
    rowType: "filler-missed",
  });

  // Row 9: Jul 2024 - Paid
  date.setMonth(date.getMonth() + 1);
  payment = 250;
  interest = 35;
  principal = payment - interest;
  balance -= principal;
  rows.push({
    id: "row-9",
    month: "Jul 2024",
    payment,
    principal,
    interest,
    balance,
    status: "paid",
    rowType: "normal",
  });

  // Row 10: Filler - Plan change recalculation
  rows.push({
    id: "row-10",
    month: "",
    payment: 0,
    principal: 0,
    interest: 0,
    balance: 0,
    status: "paid",
    rowType: "filler-plan-change",
  });

  // Row 11: Aug 2024 - Paid auto
  date.setMonth(date.getMonth() + 1);
  payment = 250;
  interest = 32;
  principal = payment - interest;
  balance -= principal;
  rows.push({
    id: "row-11",
    month: "Aug 2024",
    payment,
    principal,
    interest,
    balance,
    status: "paid-auto",
    rowType: "normal",
  });

  // Row 12-14: Sep, Oct, Nov 2024 - Unpaid
  const unpaidMonths = ["Sep 2024", "Oct 2024", "Nov 2024"];
  unpaidMonths.forEach((month, i) => {
    rows.push({
      id: `row-${12 + i}`,
      month,
      payment: 250,
      principal: 215,
      interest: 35,
      balance,
      status: "unpaid",
      rowType: "normal",
    });
  });

  return rows;
};

const DEBT_PLAN_TABLE_MIN_WIDTH = "min-w-[1120px]";

const debtPlanHeaderCellClass =
  "h-12 px-4 align-middle font-semibold text-foreground whitespace-nowrap bg-muted/95 border-b border-border";

const DebtPlanTableColGroup = () => (
  <colgroup>
    <col style={{ width: "7rem" }} />
    <col span={8} style={{ width: "6.5rem" }} />
    <col style={{ width: "7.5rem" }} />
  </colgroup>
);

const DebtPlanTableHeader = () => {
  const { t } = useTranslation(["paymentPlan", "common"]);
  return (
    <thead>
      <tr className="hover:bg-transparent">
        <th className={`${debtPlanHeaderCellClass} text-left`}>{t("common:table.month")}</th>
        <th className={`${debtPlanHeaderCellClass} text-right`}>{t("common:table.balanceStart")}</th>
        <th className={`${debtPlanHeaderCellClass} text-right`}>{t("common:table.payment")}</th>
        <th className={`${debtPlanHeaderCellClass} text-right`}>{t("common:table.principal")}</th>
        <th className={`${debtPlanHeaderCellClass} text-right`}>{t("common:table.interest")}</th>
        <th className={`${debtPlanHeaderCellClass} text-right`}>{t("common:table.balanceEnd")}</th>
        <th className={`${debtPlanHeaderCellClass} text-right`}>{t("common:table.strategyEffect")}</th>
        <th className={`${debtPlanHeaderCellClass} text-right`}>{t("common:table.totalPaid")}</th>
        <th className={`${debtPlanHeaderCellClass} text-right`}>{t("common:table.totalInterest")}</th>
        <th className={`${debtPlanHeaderCellClass} text-center`}>{t("common:table.status")}</th>
      </tr>
    </thead>
  );
};

const PlanTrackingTable = ({
  planId,
  debtId,
  currency,
  isOpen,
  horizon,
  unpaidOnly,
  onViewMergedPlan,
}: {
  planId: number;
  debtId: number;
  currency: CurrencyOut;
  isOpen: boolean;
  horizon: DebtPlanHorizonUi;
  unpaidOnly: boolean;
  onViewMergedPlan: () => void;
}) => {
  const { t } = useTranslation(["paymentPlan", "common"]);
  const [visibleRows, setVisibleRows] = useState(10);
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [allRows, setAllRows] = useState<DebtPlanTableRow[]>([]);
  const [cutoffAppliedPaymentId, setCutoffAppliedPaymentId] = useState<number | null>(null);
  const debtPlanHeaderScrollRef = useRef<HTMLDivElement>(null);
  const debtPlanBodyScrollRef = useRef<HTMLDivElement>(null);

  const syncDebtPlanHeaderScroll = () => {
    const body = debtPlanBodyScrollRef.current;
    const header = debtPlanHeaderScrollRef.current;
    if (body && header) {
      header.scrollLeft = body.scrollLeft;
    }
  };

  const syncDebtPlanBodyScroll = () => {
    const body = debtPlanBodyScrollRef.current;
    const header = debtPlanHeaderScrollRef.current;
    if (body && header) {
      body.scrollLeft = header.scrollLeft;
    }
  };

  useEffect(() => {
    if (!isOpen) {
      setCutoffAppliedPaymentId(null);
      return;
    }

    let cancelled = false;
    setFetchLoading(true);
    setFetchError(null);

    apiService
      .getDebtPlan(planId, debtId, {
        horizon: horizonUiToApi(horizon),
        unpaidOnly,
        ...(cutoffAppliedPaymentId != null ? { cutoffAppliedPaymentId } : {}),
      })
      .then((out) => {
        if (cancelled) return;
        setAllRows(debtPlanApiRowsToTableRows(out.rows));
        setVisibleRows(10);
      })
      .catch((err) => {
        if (cancelled) return;
        const message =
          err instanceof ApiHttpError
            ? `${err.message}${err.errorCode ? ` (${err.errorCode})` : ""}`
            : t("paymentPlan:debtPlan.loadError");
        setFetchError(message);
        setAllRows([]);
      })
      .finally(() => {
        if (!cancelled) setFetchLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, planId, debtId, horizon, unpaidOnly, cutoffAppliedPaymentId]);

  const displayedRows = allRows.slice(0, visibleRows);
  const monthRowSpans = useMemo(() => debtPlanMonthRowSpans(displayedRows), [displayedRows]);
  const hasMore = visibleRows < allRows.length;
  const fmt = (amount: number) => formatCurrencyAmount(amount, currency);

  const loadMore = () => {
    setLoadMoreLoading(true);
    setTimeout(() => {
      setVisibleRows((prev) => Math.min(prev + 10, allRows.length));
      setLoadMoreLoading(false);
    }, 300);
  };

  const renderFillerRow = (row: DebtPlanTableRow) => {
    const textClass = getDebtPlanFillerTextClass(row.rowType);
    return (
      <TableRow key={row.id} className={getDebtPlanFillerRowClass(row.rowType)}>
        <TableCell colSpan={DEBT_PLAN_TABLE_COLUMN_COUNT} className="text-center py-2">
          <div className={`flex items-center justify-center gap-4 text-sm ${textClass}`}>
            <div className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4" />
              <span className="font-medium">
                {row.recalculationCause != null
                  ? getDebtRecalculationMessage(row.recalculationCause)
                  : row.fillerMessage}
              </span>
            </div>
            {row.snapshotPaymentId != null && cutoffAppliedPaymentId !== row.snapshotPaymentId ? (
              <button
                type="button"
                onClick={() => setCutoffAppliedPaymentId(row.snapshotPaymentId!)}
                className={`inline-flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity bg-transparent border-0 p-0 cursor-pointer ${textClass}`}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="underline underline-offset-2 hover:no-underline">{t("paymentPlan:debtPlan.viewSnapshot")}</span>
              </button>
            ) : null}
          </div>
        </TableCell>
      </TableRow>
    );
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 gap-4">
      <div className="shrink-0 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 flex items-start gap-2 text-xs text-muted-foreground">
        <Info className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
        <p>
          {t("paymentPlan:debtPlan.scheduleIntro")}{" "}
          <button
            type="button"
            onClick={onViewMergedPlan}
            className="relative top-[2px] inline-flex items-center gap-1.5 text-blue-600/80 hover:text-blue-700 dark:text-blue-400/80 dark:hover:text-blue-300 transition-colors bg-transparent border-0 p-0 m-0 align-baseline"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span className="underline underline-offset-2 hover:no-underline">{t("paymentPlan:debtPlan.viewMergedPlan")}</span>
          </button>
          .
        </p>
      </div>

      {cutoffAppliedPaymentId != null && (
        <div
          role="status"
          className="shrink-0 flex flex-col gap-3 rounded-lg border-2 border-amber-400 bg-amber-50 px-4 py-3 shadow-md ring-1 ring-amber-400/30 sm:flex-row sm:items-center sm:justify-between dark:border-amber-600 dark:bg-amber-950/50 dark:ring-amber-500/20"
        >
          <div className="flex items-start gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-200 dark:bg-amber-800/70">
              <AlertTriangle className="h-5 w-5 text-amber-900 dark:text-amber-100" aria-hidden />
            </div>
            <div className="min-w-0 space-y-0.5">
              <p className="text-sm font-semibold uppercase tracking-wide text-amber-950 dark:text-amber-50">
                {t("paymentPlan:debtPlan.snapshotMode")}
              </p>
              <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
                {t("paymentPlan:debtPlan.viewingAsOfPayment")}{" "}
                <span className="font-mono font-bold">#{cutoffAppliedPaymentId}</span>
              </p>
              <p className="text-xs text-amber-800/90 dark:text-amber-200/80">
                {t("paymentPlan:debtPlan.snapshotNote")}
              </p>
            </div>
          </div>
          <Button
            type="button"
            size="default"
            className="h-10 w-full shrink-0 border-amber-800 bg-amber-700 px-5 text-sm font-semibold text-white shadow-sm hover:bg-amber-800 dark:border-amber-500 dark:bg-amber-600 dark:hover:bg-amber-500 sm:w-auto"
            onClick={() => setCutoffAppliedPaymentId(null)}
          >
            <ArrowLeft className="h-4 w-4" />
            {t("paymentPlan:mergedPlan.backToCurrent")}
          </Button>
        </div>
      )}

      {fetchLoading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : fetchError ? (
        <p className="text-center text-destructive py-8 text-sm">{fetchError}</p>
      ) : allRows.length === 0 ? (
        <p className="text-center text-muted-foreground py-8 text-sm">{t("paymentPlan:mergedPlan.noScheduleRows")}</p>
      ) : (
        <>
          <div className="flex flex-col flex-1 min-h-0 min-w-0 rounded-lg border border-border overflow-hidden">
            <div
              ref={debtPlanHeaderScrollRef}
              className="shrink-0 overflow-x-auto overflow-y-hidden border-b border-border"
              onScroll={syncDebtPlanBodyScroll}
            >
              <table className={`w-full table-fixed caption-bottom text-sm ${DEBT_PLAN_TABLE_MIN_WIDTH}`}>
                <DebtPlanTableColGroup />
                <DebtPlanTableHeader />
              </table>
            </div>
            <div
              ref={debtPlanBodyScrollRef}
              className="flex-1 min-h-0 overflow-auto"
              onScroll={syncDebtPlanHeaderScroll}
            >
              <table className={`w-full table-fixed caption-bottom text-sm ${DEBT_PLAN_TABLE_MIN_WIDTH}`}>
                <DebtPlanTableColGroup />
                <TableBody>
                  {(() => {
                    const firstUnpaidIndex = displayedRows.findIndex(
                      (r) => r.rowType === "normal" && r.status === "unpaid",
                    );
                    return displayedRows.map((row, index) => {
                      if (row.rowType !== "normal") {
                        return renderFillerRow(row);
                      }

                      const isUnpaid = row.status === "unpaid";
                      const isFirstUnpaid = index === firstUnpaidIndex;
                      const unpaidTextClass = isUnpaid ? "text-muted-foreground/70" : "";
                      const monthSpan = monthRowSpans.get(index);

                      return (
                        <TableRow
                          key={row.id}
                          className={`transition-colors ${isUnpaid ? "bg-muted/40" : "hover:bg-muted/30"} ${isFirstUnpaid ? "border-t-2 border-t-border" : ""}`}
                        >
                          {monthSpan != null ? (
                            <TableCell
                              rowSpan={monthSpan}
                              className={`font-medium whitespace-nowrap align-middle ${unpaidTextClass}`}
                            >
                              {row.month}
                            </TableCell>
                          ) : null}
                          <TableCell className={`text-right whitespace-nowrap ${unpaidTextClass}`}>
                            {fmt(row.originalBalance)}
                          </TableCell>
                          <TableCell className={`text-right whitespace-nowrap ${unpaidTextClass}`}>
                            {fmt(row.payment)}
                          </TableCell>
                          <TableCell
                            className={`text-right whitespace-nowrap ${isUnpaid ? "text-muted-foreground/70" : "text-primary"}`}
                          >
                            {fmt(row.principal)}
                          </TableCell>
                          <TableCell
                            className={`text-right whitespace-nowrap ${isUnpaid ? "text-muted-foreground/70" : "text-orange-500"}`}
                          >
                            {fmt(row.interest)}
                          </TableCell>
                          <TableCell
                            className={`text-right whitespace-nowrap ${isUnpaid ? "text-muted-foreground/70" : "font-medium"}`}
                          >
                            {fmt(row.balance)}
                          </TableCell>
                          <TableCell className={`text-right whitespace-nowrap ${unpaidTextClass}`}>
                            {fmt(row.strategyContribution)}
                          </TableCell>
                          <TableCell className={`text-right whitespace-nowrap ${unpaidTextClass}`}>
                            {fmt(row.totalPaidSoFar)}
                          </TableCell>
                          <TableCell className={`text-right whitespace-nowrap ${unpaidTextClass}`}>
                            {fmt(row.totalInterestPaidSoFar)}
                          </TableCell>
                          <TableCell className="text-center whitespace-nowrap">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getDebtPlanStatusStyles(row.status)}`}
                            >
                              {getDebtPlanStatusIcon(row.status)}
                              {getDebtPlanStatusLabel(row.status)}
                            </span>
                          </TableCell>
                        </TableRow>
                      );
                    });
                  })()}
                </TableBody>
              </table>
            </div>
          </div>

          {hasMore && (
            <div className="shrink-0 flex justify-center">
              <Button variant="outline" onClick={loadMore} disabled={loadMoreLoading} className="min-w-[200px]">
                {loadMoreLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    {t("common:actions.loading")}
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Load More
                  </>
                )}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

// Card background tint options:
// "blue" = blue tint (student-loan style)
// "green" = green tint (mortgage style)
// "red" = red tint (credit-card style)
// "purple" = purple tint (auto-loan style)
// "orange" = orange tint (loan style)
// "category" = tint matches debt category
// "none" = no tint, default card styling
type CardTintMode = "blue" | "green" | "red" | "purple" | "orange" | "category" | "none";
const CARD_TINT_MODE = "none" as CardTintMode;

// Tab style options:
// "1" = original tabs (TabsList component)
// "2" = new button-style tabs with icons
type TabStyleMode = "1" | "2";
const TAB_STYLE_MODE = "1" as TabStyleMode;

const getCardTintClasses = (tintMode: CardTintMode = CARD_TINT_MODE) => {
  if (tintMode === "none") {
    return "";
  }
  if (tintMode === "blue") {
    return "bg-gradient-to-br from-blue-50/40 via-white to-white border-blue-100/60 dark:from-blue-950/30 dark:via-zinc-900 dark:to-zinc-900 dark:border-blue-800/30";
  }
  if (tintMode === "green") {
    return "bg-gradient-to-br from-green-50/40 via-white to-white border-green-100/60 dark:from-green-950/30 dark:via-zinc-900 dark:to-zinc-900 dark:border-green-800/30";
  }
  if (tintMode === "red") {
    return "bg-gradient-to-br from-red-50/40 via-white to-white border-red-100/60 dark:from-red-950/30 dark:via-zinc-900 dark:to-zinc-900 dark:border-red-800/30";
  }
  if (tintMode === "purple") {
    return "bg-gradient-to-br from-purple-50/40 via-white to-white border-purple-100/60 dark:from-purple-950/30 dark:via-zinc-900 dark:to-zinc-900 dark:border-purple-800/30";
  }
  if (tintMode === "orange") {
    return "bg-gradient-to-br from-orange-50/40 via-white to-white border-orange-100/60 dark:from-orange-950/30 dark:via-zinc-900 dark:to-zinc-900 dark:border-orange-800/30";
  }
  return "";
};

const getTabTintClasses = (tintMode: CardTintMode = CARD_TINT_MODE) => {
  if (tintMode === "none") {
    return "";
  }
  if (tintMode === "blue") {
    return "data-[state=active]:bg-gradient-to-br data-[state=active]:from-blue-50/40 data-[state=active]:via-white data-[state=active]:to-white";
  }
  if (tintMode === "green") {
    return "data-[state=active]:bg-gradient-to-br data-[state=active]:from-green-50/40 data-[state=active]:via-white data-[state=active]:to-white";
  }
  if (tintMode === "red") {
    return "data-[state=active]:bg-gradient-to-br data-[state=active]:from-red-50/40 data-[state=active]:via-white data-[state=active]:to-white";
  }
  if (tintMode === "purple") {
    return "data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-50/40 data-[state=active]:via-white data-[state=active]:to-white";
  }
  if (tintMode === "orange") {
    return "data-[state=active]:bg-gradient-to-br data-[state=active]:from-orange-50/40 data-[state=active]:via-white data-[state=active]:to-white";
  }
  return "";
};

const DEBT_PLAN_HORIZON_OPTIONS: DebtPlanHorizonUi[] = ["1 year", "3 years", "5 years", "All"];

function dueDaySuffix(day: number, language: string): string {
  if (language.startsWith("cs")) return ".";
  if (day >= 11 && day <= 13) return "th";
  const last = day % 10;
  if (last === 1) return "st";
  if (last === 2) return "nd";
  if (last === 3) return "rd";
  return "th";
}

const DebtTile = ({
  planId,
  debt,
  currency,
  onShowMergedPlan,
  onPaymentCreated,
}: {
  planId: number;
  debt: Debt;
  currency: CurrencyOut;
  onShowMergedPlan: () => void;
  onPaymentCreated?: () => void;
}) => {
  const { t, i18n } = useTranslation(["paymentPlan", "common"]);
  const navigate = useNavigate();
  const [paymentsSheetOpen, setPaymentsSheetOpen] = useState(false);
  const [paymentsHistoryLoading, setPaymentsHistoryLoading] = useState(false);
  const [paymentsHistoryError, setPaymentsHistoryError] = useState<string | null>(null);
  const [paymentsHistory, setPaymentsHistory] = useState<DebtPaymentRowOut[]>([]);
  const [notificationsSheetOpen, setNotificationsSheetOpen] = useState(false);
  const [planTrackingSheetOpen, setPlanTrackingSheetOpen] = useState(false);
  const [debtPlanHorizon, setDebtPlanHorizon] = useState<DebtPlanHorizonUi>("1 year");
  const [debtPlanUnpaidOnly, setDebtPlanUnpaidOnly] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [isAutopayEnabled, setIsAutopayEnabled] = useState(debt.autopay);

  const fmt = (amount: number) => formatCurrencyAmount(amount, currency);
  const plannedAmount = debt.monthlyPayment;
  const payoffInfo = formatPayoffFromYearMonth(debt.debtFreeDate);
  const DebtIcon = initiatedPlanDebtTypeIcon(debt.debtType);
  const typeLabel = debtTypeLabel(debt.debtType);
  const aprLabel = formatInitiatedDebtAprPercent(debt.interestRate);

  const formatPaymentDate = (actionAt: string) => {
    const d = new Date(actionAt);
    if (!isValid(d)) return actionAt;
    return format(d, "MMM d, yyyy");
  };

  const getPaymentTypeLabel = (status: EPaymentStatus): string => {
    switch (status) {
      case EPaymentStatus.PAID_MINIMAL:
        return t("common:paymentStatus.minimum");
      case EPaymentStatus.PAID_EXTRA:
        return t("common:paymentStatus.extra");
      case EPaymentStatus.PAID_PLANNED:
      case EPaymentStatus.PAID_PLANNED_AUTO:
        return t("common:paymentStatus.planned");
      case EPaymentStatus.MISSED:
        return t("common:paymentStatus.missed");
      case EPaymentStatus.WITHDRAWAL:
        return t("common:paymentStatus.withdrawal");
      case EPaymentStatus.CLOSING:
        return t("common:paymentStatus.closing");
      case EPaymentStatus.DEPOSIT:
      case EPaymentStatus.UNPAID:
      default:
        return status;
    }
  };

  const renderPaymentStatusBadge = (status: EPaymentStatus) => {
    switch (status) {
      case EPaymentStatus.MISSED:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-destructive/10 text-destructive">
            <XCircle className="h-3 w-3" />
            {t("common:paymentStatus.missed")}
          </span>
        );
      case EPaymentStatus.WITHDRAWAL:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-muted/40 text-muted-foreground">
            <XCircle className="h-3 w-3" />
            {t("common:paymentStatus.withdrawal")}
          </span>
        );
      case EPaymentStatus.CLOSING:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
            <CheckCircle className="h-3 w-3" />
            {t("common:paymentStatus.paidOff")}
          </span>
        );
      case EPaymentStatus.PAID_PLANNED:
      case EPaymentStatus.PAID_PLANNED_AUTO:
      case EPaymentStatus.PAID_MINIMAL:
      case EPaymentStatus.PAID_EXTRA:
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
            <CheckCircle className="h-3 w-3" />
            {t("common:paymentStatus.paid")}
          </span>
        );
    }
  };

  const handleConfirmPayment = async (amount: number, option: "planned" | "larger" | "minimum" | "extra") => {
    if (option === "extra") {
      await apiService.createExtraPayment(planId, debt.debtId, { amount });
    } else {
      const payload = paymentInFromModalOption(amount, option, isAutopayEnabled);
      await apiService.createPayment(planId, debt.debtId, payload);
    }
    onPaymentCreated?.();
  };

  const openPaymentModal = () => {
    setPaymentModalOpen(true);
  };

  useEffect(() => {
    if (!paymentsSheetOpen) return;

    let cancelled = false;
    setPaymentsHistoryLoading(true);
    setPaymentsHistoryError(null);
    setPaymentsHistory([]);

    apiService
      .getDebtPayments(planId, debt.debtId)
      .then((out) => {
        if (cancelled) return;
        setPaymentsHistory(out.payments ?? []);
      })
      .catch((err) => {
        if (cancelled) return;
        const message =
          err instanceof ApiHttpError
            ? `${err.message}${err.errorCode ? ` (${err.errorCode})` : ""}`
            : t("paymentPlan:debtPlan.paymentHistoryLoadError");
        setPaymentsHistoryError(message);
        setPaymentsHistory([]);
      })
      .finally(() => {
        if (cancelled) return;
        setPaymentsHistoryLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [paymentsSheetOpen, planId, debt.debtId]);

  // Mock notification history
  const notificationHistory = [
    { id: "1", date: "Dec 15, 2024", type: "reminder", channel: "email" },
    { id: "2", date: "Dec 10, 2024", type: "reminder", channel: "sms" },
    { id: "3", date: "Nov 15, 2024", type: "reminder", channel: "email" },
    { id: "4", date: "Nov 1, 2024", type: "dayoff", channel: "email" },
    { id: "5", date: "Oct 20, 2024", type: "overdue", channel: "sms" },
    { id: "6", date: "Oct 15, 2024", type: "reminder", channel: "email" },
  ];

  const handleViewMergedPlan = () => {
    setPlanTrackingSheetOpen(false);
    // Delay opening merged plan sheet slightly so the sheet close animation can play
    setTimeout(() => {
      onShowMergedPlan();
    }, 250);
  };

  const handleAutopayToggle = () => {
    setIsAutopayEnabled(!isAutopayEnabled);
    toast({
      title: isAutopayEnabled ? t("paymentPlan:debtTile.autopayDisabled") : t("paymentPlan:debtTile.autopayEnabled"),
      description: isAutopayEnabled
        ? t("paymentPlan:debtTile.autopayTurnedOff", { name: debt.name })
        : t("paymentPlan:debtTile.autopayTurnedOn", { name: debt.name }),
    });
  };

  const remaining = debt.balance;
  const total = debt.originalBalance;
  const remainingPrincipal = remaining;
  const remainingInterestEstimate = debt.remainingInterestEstimate;
  const barTotal =
    debt.principalPaid +
    debt.currentInterest +
    remainingInterestEstimate +
    remainingPrincipal;
  const toBarPercent = (part: number) => (barTotal > 0 ? (part / barTotal) * 100 : 0);
  const principalPercent = toBarPercent(debt.principalPaid);
  const interestPercent = toBarPercent(debt.currentInterest);
  const remainingInterestPercent = toBarPercent(remainingInterestEstimate);

  const progressPercentage = total > 0 ? Math.min(100, Math.max(0, debt.progressRatio * 100)) : 0;
  const progressPercentageString = progressPercentage.toFixed(1);

  const getDebtTypeBadgeColors = () => {
    switch (debt.debtType) {
      case EDebtType.CREDIT_CARD:
        return "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-300 dark:border-red-800/50";
      case EDebtType.STUDENT_LOAN:
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800/50";
      case EDebtType.MORTGAGE:
        return "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-300 dark:border-green-800/50";
      case EDebtType.AUTO_LOAN:
        return "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-300 dark:border-purple-800/50";
      case EDebtType.LOAN:
        return "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/30 dark:text-orange-300 dark:border-orange-800/50";
      default:
        return "bg-secondary/50 text-secondary-foreground";
    }
  };

  // Accent border color options:
  // "primary" = app green accent for all tiles
  // "category" = accent matches category badge color
  // "soft-green" = light green accent for all tiles (like mortgage badge)
  // "none" = no accent border
  type AccentMode = "primary" | "category" | "soft-green" | "none";
  const ACCENT_MODE = "none" as AccentMode;


  const getAccentBorderColor = () => {
    if (ACCENT_MODE === "none") {
      return null;
    }
    if (ACCENT_MODE === "primary") {
      return "bg-gradient-to-b from-primary via-primary to-primary/70";
    }
    if (ACCENT_MODE === "soft-green") {
      return "bg-gradient-to-b from-green-200 via-green-200 to-green-100";
    }
    switch (debt.debtType) {
      case EDebtType.CREDIT_CARD:
        return "bg-gradient-to-b from-red-200 via-red-200 to-red-100";
      case EDebtType.STUDENT_LOAN:
        return "bg-gradient-to-b from-blue-200 via-blue-200 to-blue-100";
      case EDebtType.MORTGAGE:
        return "bg-gradient-to-b from-green-200 via-green-200 to-green-100";
      case EDebtType.AUTO_LOAN:
        return "bg-gradient-to-b from-purple-200 via-purple-200 to-purple-100";
      case EDebtType.LOAN:
        return "bg-gradient-to-b from-orange-200 via-orange-200 to-orange-100";
      default:
        return "bg-gradient-to-b from-primary via-primary to-primary/70";
    }
  };

  const getCardBackgroundColor = () => {
    if (CARD_TINT_MODE === "category") {
      switch (debt.debtType) {
        case EDebtType.CREDIT_CARD:
          return getCardTintClasses("red");
        case EDebtType.STUDENT_LOAN:
          return getCardTintClasses("blue");
        case EDebtType.MORTGAGE:
          return getCardTintClasses("green");
        case EDebtType.AUTO_LOAN:
          return getCardTintClasses("purple");
        case EDebtType.LOAN:
          return getCardTintClasses("orange");
        default:
          return "";
      }
    }
    return getCardTintClasses(CARD_TINT_MODE);
  };

  return (
    <Card className={`hover:shadow-elegant transition-all duration-300 overflow-hidden relative ${getCardBackgroundColor()} shadow-sm hover:shadow-lg border`}>
      {/* Left Accent Border - color based on ACCENT_MODE */}
      {getAccentBorderColor() && (
        <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${getAccentBorderColor()} rounded-l-lg`} />
      )}
      {/* Header Row */}
      <div className="p-4 pb-3 pl-5">
        <div className="flex items-start justify-between gap-3">
          {/* Left: Icon, Name, Type Badge */}
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <HoverCard openDelay={200} closeDelay={100}>
              <HoverCardTrigger asChild>
                <div className="p-2 rounded-lg bg-primary/10 shrink-0 cursor-pointer hover:bg-primary/20 transition-colors">
                  <DebtIcon className="h-5 w-5 text-primary" />
                </div>
              </HoverCardTrigger>
              <HoverCardContent side="right" align="start" className="w-72 p-0 overflow-hidden">
                <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-3 border-b border-border">
                  <div className="flex items-center gap-2">
                    <DebtIcon className="h-4 w-4 text-primary" />
                    <span className="font-semibold text-sm">{debt.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{typeLabel}</span>
                </div>
                <div className="p-3 space-y-2.5">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-0.5">
                      <span className="text-xs text-muted-foreground">{t("paymentPlan:debtTile.currentBalance")}</span>
                      <p className="text-sm font-bold text-foreground">{fmt(remaining)}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-xs text-muted-foreground">{t("common:labels.original")}</span>
                      <p className="text-sm font-medium text-foreground">{fmt(total)}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-xs text-muted-foreground">{t("common:labels.apr")}</span>
                      <p className="text-sm font-medium text-foreground">{aprLabel}%</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-xs text-muted-foreground">{t("paymentPlan:debtTile.monthlyPayment")}</span>
                      <p className="text-sm font-medium text-foreground">{fmt(debt.minimumPayment)}</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-border">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-muted-foreground">{t("common:labels.progress")}</span>
                      <span className="text-xs font-medium text-primary">{progressPercentageString}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-500"
                        style={{ width: `${progressPercentage}%` }}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
                    <div className="flex items-center gap-1.5 text-xs">
                      <TrendingUp className="h-3 w-3 text-primary" />
                      <span className="text-muted-foreground">{t("paymentPlan:debtTile.principal")}</span>
                      <span className="font-medium">{fmt(debt.principalPaid)}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                      <Target className="h-3 w-3 text-orange-500" />
                      <span className="text-muted-foreground">{t("paymentPlan:debtTile.interest")}</span>
                      <span className="font-medium">{fmt(debt.currentInterest)}</span>
                    </div>
                  </div>
                </div>
              </HoverCardContent>
            </HoverCard>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-lg font-semibold text-foreground truncate">{debt.name}</h3>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getDebtTypeBadgeColors()} shrink-0`}
                >
                  {typeLabel}
                </span>
                {debt.debtStatus === EDebtStatus.ACTIVE &&
                  debt.monthlyPaymentStatus === EMonthlyPaymentStatus.BEHIND_DUE_DATE && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border border-destructive/50 text-destructive bg-destructive/10 shrink-0">
                    <AlertTriangle className="h-3 w-3" />
                    {t("paymentPlan:debtTileUi.behind")}
                  </span>
                )}
                {debt.debtStatus === EDebtStatus.ACTIVE &&
                  debt.monthlyPaymentStatus === EMonthlyPaymentStatus.PAID && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border border-primary/50 text-primary bg-primary/10 shrink-0">
                    <CheckCircle className="h-3 w-3" />
                    {t("common:paymentStatus.paid")}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Banknote className="h-3 w-3" />
                  {t("paymentPlan:debtTileUi.minPerMonth", { amount: fmt(debt.minimumPayment) })}
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign className="h-3 w-3" />
                  {t("paymentPlan:debtTileUi.originalLabel")} {fmt(debt.originalBalance)}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {t("paymentPlan:debtTileUi.dueDay", {
                    day: debt.dueDate,
                    suffix: dueDaySuffix(debt.dueDate, i18n.language),
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-1 shrink-0">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Edit className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Balance & Progress */}
        <div className="mt-4">
          <div className="flex items-baseline justify-between mb-2">
            <div>
              <span className="text-2xl font-bold text-foreground">{fmt(remaining)}</span>
              <span className="text-sm text-muted-foreground ml-2">{t("paymentPlan:debtTile.toPayOff")}</span>
            </div>
            <span className="text-primary">
              <span className="text-xl font-semibold">{progressPercentageString}%</span>
              <span className="text-sm font-medium ml-1">{t("paymentPlan:debtTile.paid")}</span>
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full flex">
              <div className="bg-primary transition-all duration-500" style={{ width: `${principalPercent}%` }} />
              <div className="bg-orange-500 transition-all duration-500" style={{ width: `${interestPercent}%` }} />
              <div className="bg-gray-300 dark:bg-gray-700 transition-all duration-500" style={{ width: `${remainingInterestPercent}%` }} />
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground flex-wrap">
            <span className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-primary" />
              {t("paymentPlan:debtTile.paidPrincipal")}: {fmt(debt.principalPaid)}
            </span>
            <span className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              {t("paymentPlan:debtTile.paidInterest")}: {fmt(debt.currentInterest)}
            </span>
            <span className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-700" />
              {t("paymentPlan:debtTile.remainingInterest")}: {fmt(remainingInterestEstimate)}
            </span>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="px-4 py-3 bg-muted/30 border-t border-border">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-4 gap-y-2 text-sm">
          <div>
            <p className="text-lg font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded inline-block leading-tight">
              <span className="text-sm font-medium text-primary/85">{format(new Date(), "MMM")} </span>
              {fmt(debt.monthlyPayment)}
            </p>
            <p className="text-xs text-muted-foreground leading-[1] mt-1 block pl-[6px]">
              {format(addMonths(new Date(), 1), "MMM")} {fmt(debt.nextMonthMonthlyPayment)}
            </p>
          </div>
          <div>
            <span className="text-muted-foreground text-xs">{t("common:labels.apr")}</span>
            <p className="font-medium">{aprLabel}%</p>
          </div>
          {payoffInfo && (
            <div>
              <span className="text-muted-foreground text-xs">{t("paymentPlan:debtTile.payoffDate")}</span>
              <p className="font-medium">
                {payoffInfo.formatted}{" "}
                <span className="font-normal text-muted-foreground">
                  ({payoffInfo.years > 0 && `${payoffInfo.years}y`}
                  {payoffInfo.years > 0 && payoffInfo.months > 0 && " "}
                  {payoffInfo.months > 0 && `${payoffInfo.months}m`}
                  {payoffInfo.years === 0 && payoffInfo.months === 0 && "< 1m"})
                </span>
              </p>
            </div>
          )}
          <div
            onClick={handleAutopayToggle}
            className={`group cursor-pointer rounded-lg px-2 py-1.5 -mx-1 transition-all duration-200 ${
              isAutopayEnabled
                ? "hover:bg-emerald-50 dark:hover:bg-emerald-950/30 border border-transparent hover:border-emerald-200 dark:hover:border-emerald-800/50"
                : "hover:bg-muted/50 dark:hover:bg-muted/80 border border-transparent hover:border-border"
            }`}
          >
            <span className="text-muted-foreground text-xs flex items-center gap-1">
              {t("paymentPlan:debtTileUi.autopay")}
              <Zap
                className={`h-3 w-3 transition-colors ${isAutopayEnabled ? "text-emerald-500 dark:text-emerald-400" : "text-muted-foreground/50"}`}
              />
            </span>
            <div className="font-medium flex items-center gap-1.5 mt-0.5">
              <Switch
                checked={isAutopayEnabled}
                onCheckedChange={handleAutopayToggle}
                onClick={(e) => e.stopPropagation()}
                disabled={debt.paymentState === "completed"}
                className={`data-[state=checked]:bg-emerald-500 h-4 w-11 shrink-0 ${isAutopayEnabled ? "" : "bg-muted-foreground/30"}`}
              />
              <span
                className={`text-sm transition-colors min-w-[28px] ${isAutopayEnabled ? "text-emerald-600 dark:text-emerald-400 font-semibold" : "text-muted-foreground"}`}
              >
                {isAutopayEnabled ? t("paymentPlan:debtTileUi.on") : t("paymentPlan:debtTileUi.off")}
              </span>
            </div>
          </div>

          {/* Payment State Actions */}
          <div className="col-span-2 sm:col-span-1 flex items-center">
            <PaymentActionButton
              paymentState={debt.paymentState}
              minimumPayment={debt.minimumPayment}
              dueDate={debt.dueDate}
              paidDate={debt.paidDate}
              onAddPayment={() => setPaymentModalOpen(true)}
              onWithdraw={() => {
                toast({
                  title: t("paymentPlan:debtDetail.withdrawPayment"),
                  description: t("paymentPlan:debtTileUi.withdrawDescription", { name: debt.name }),
                });
              }}
              onPayExtra={() => {
                setPaymentModalOpen(true);
              }}
              onPayNow={() => {
                setPaymentModalOpen(true);
              }}
            />
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="grid grid-cols-3 border-t border-border">
        <Button
          variant="ghost"
          onClick={() => setPaymentsSheetOpen(true)}
          className="flex items-center justify-center gap-2 rounded-none py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 border-r border-border"
        >
          <Banknote className="h-4 w-4" />
          {t("paymentPlan:debtTileUi.payments")}
        </Button>
        <Button
          variant="ghost"
          onClick={() => setNotificationsSheetOpen(true)}
          className="flex items-center justify-center gap-2 rounded-none py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 border-r border-border"
        >
          <Bell className="h-4 w-4" />
          {t("paymentPlan:debtTileUi.notifications")}
        </Button>
        <Button
          variant="ghost"
          onClick={() => setPlanTrackingSheetOpen(true)}
          className="flex items-center justify-center gap-2 rounded-none py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50"
        >
          <FileText className="h-4 w-4" />
          {t("paymentPlan:debtTileUi.debtPlan")}
        </Button>
      </div>

      {/* Payments Sheet */}
      <Sheet open={paymentsSheetOpen} onOpenChange={setPaymentsSheetOpen}>
        <SheetContent
          side="right"
          className="!w-[90vw] !max-w-[90vw] p-0 overflow-hidden [&>button]:hidden sheet-ultra-wide"
        >
          <div className="h-full flex flex-col">
            {/* Header */}
            <div className="px-6 py-5 border-b border-border bg-gradient-to-r from-muted/50 to-background">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Banknote className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">{debt.name}</h2>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-secondary/50 text-secondary-foreground mt-1">
                      {typeLabel}
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setPaymentsSheetOpen(false)}
                  className="rounded-full"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-6 animate-slide-down">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">{t("paymentPlan:debtDetail.addNewPayment")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {t("paymentPlan:debtTileUi.addPaymentDescription")}
                    </p>
                    <Button className="w-full" variant="hero" onClick={openPaymentModal}>
                      <Plus className="h-4 w-4 mr-2" />
                      {t("paymentPlan:paymentActions.addPayment")}
                    </Button>
                  </CardContent>
                </Card>

                {/* Payment History */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">{t("paymentPlan:debtDetail.paymentHistory")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>{t("common:table.date")}</TableHead>
                          <TableHead>{t("common:table.amount")}</TableHead>
                          <TableHead>{t("common:table.type")}</TableHead>
                          <TableHead>{t("common:table.status")}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {paymentsHistoryLoading ? (
                          <TableRow>
                            <TableCell colSpan={4} className="text-center text-muted-foreground py-4">
                              {t("common:actions.loading")}
                            </TableCell>
                          </TableRow>
                        ) : paymentsHistoryError ? (
                          <TableRow>
                            <TableCell colSpan={4} className="text-center text-destructive py-4">
                              {paymentsHistoryError}
                            </TableCell>
                          </TableRow>
                        ) : paymentsHistory.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={4} className="text-center text-muted-foreground py-4">
                              {t("paymentPlan:debtTileUi.noPaymentsYet")}
                            </TableCell>
                          </TableRow>
                        ) : (
                          paymentsHistory.map((p) => (
                            <TableRow key={`${p.actionAt}-${p.amount}-${p.paymentStatus}`}>
                              <TableCell>{formatPaymentDate(p.actionAt)}</TableCell>
                              <TableCell>{fmt(p.amount)}</TableCell>
                              <TableCell>{getPaymentTypeLabel(p.paymentStatus)}</TableCell>
                              <TableCell>{renderPaymentStatusBadge(p.paymentStatus)}</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Notifications Sheet */}
      <Sheet open={notificationsSheetOpen} onOpenChange={setNotificationsSheetOpen}>
        <SheetContent
          side="right"
          className="!w-[90vw] !max-w-[90vw] p-0 overflow-hidden [&>button]:hidden sheet-ultra-wide"
        >
          <div className="h-full flex flex-col">
            {/* Header */}
            <div className="px-6 py-5 border-b border-border bg-gradient-to-r from-muted/50 to-background">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-900/30">
                    <Bell className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">{debt.name}</h2>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-secondary/50 text-secondary-foreground mt-1">
                      {typeLabel}
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setNotificationsSheetOpen(false)}
                  className="rounded-full"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-6 animate-slide-down">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t("paymentPlan:debtDetail.notificationHistory")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>{t("common:table.date")}</TableHead>
                          <TableHead>{t("common:table.type")}</TableHead>
                          <TableHead>{t("common:table.channel")}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                      {notificationHistory.map((notification) => (
                        <TableRow key={notification.id}>
                          <TableCell className="font-medium">{notification.date}</TableCell>
                          <TableCell>
                            <span
                              className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                notification.type === "reminder"
                                  ? "bg-amber-100 text-amber-700 border border-amber-200 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-800/50"
                                  : notification.type === "overdue"
                                    ? "bg-red-100 text-red-700 border border-red-200 dark:bg-red-950/30 dark:text-red-300 dark:border-red-800/50"
                                    : "bg-blue-100 text-blue-700 border border-blue-200 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800/50"
                              }`}
                            >
                              {notification.type === "reminder"
                                ? t("paymentPlan:debtDetail.reminder")
                                : notification.type === "overdue"
                                  ? t("paymentPlan:debtDetail.overdue")
                                  : t("paymentPlan:debtDetail.dayOff")}
                            </span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {notification.channel === "email" ? (
                                <>
                                  <Mail className="h-4 w-4 text-rose-600" />
                                  <span className="text-sm text-muted-foreground">{t("paymentPlan:debtDetail.email")}</span>
                                </>
                              ) : (
                                <>
                                  <MessageSquare className="h-4 w-4 text-rose-600" />
                                  <span className="text-sm text-muted-foreground">{t("paymentPlan:debtDetail.sms")}</span>
                                </>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Plan Tracking Sheet */}
      <Sheet open={planTrackingSheetOpen} onOpenChange={setPlanTrackingSheetOpen}>
        <SheetContent
          side="right"
          className="!w-[90vw] !max-w-[90vw] p-0 overflow-hidden [&>button]:hidden sheet-ultra-wide"
        >
          <div className="h-full flex flex-col">
            {/* Header */}
            <div className="px-6 py-5 border-b border-border bg-gradient-to-r from-muted/50 to-background">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">{debt.name}</h2>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-secondary/50 text-secondary-foreground mt-1">
                      {typeLabel}
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setPlanTrackingSheetOpen(false)}
                  className="rounded-full"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="px-6 py-3 bg-background flex items-center justify-between">
              <div className="flex items-center gap-1">
                {DEBT_PLAN_HORIZON_OPTIONS.map((period) => (
                  <Button
                    key={period}
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setDebtPlanHorizon(period)}
                    className={`text-sm ${period === debtPlanHorizon ? "bg-accent text-accent-foreground" : "text-muted-foreground"}`}
                  >
                    {horizonLabel(t, period)}
                  </Button>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Switch
                    id={`unpaid-only-${debt.debtId}`}
                    checked={debtPlanUnpaidOnly}
                    onCheckedChange={setDebtPlanUnpaidOnly}
                  />
                  <Label htmlFor={`unpaid-only-${debt.debtId}`} className="text-sm text-muted-foreground cursor-pointer">
                    {t("paymentPlan:debtPlan.unpaidOnly")}
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    <Printer className="h-4 w-4" />
                    {t("paymentPlan:debtPlan.print")}
                  </Button>
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    <FileDown className="h-4 w-4" />
                    {t("paymentPlan:debtPlan.pdf")}
                  </Button>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-1 min-h-0 flex-col overflow-hidden px-6 pb-6 pt-4 animate-slide-down">
              <PlanTrackingTable
                planId={planId}
                debtId={debt.debtId}
                currency={currency}
                isOpen={planTrackingSheetOpen}
                horizon={debtPlanHorizon}
                unpaidOnly={debtPlanUnpaidOnly}
                onViewMergedPlan={handleViewMergedPlan}
              />
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Payment Modal */}
      <PaymentModal
        open={paymentModalOpen}
        onOpenChange={setPaymentModalOpen}
        debtName={debt.name}
        planId={planId}
        debtId={debt.debtId}
        currency={currency}
        plannedAmount={plannedAmount}
        minimumAmount={debt.minimumPayment}
        isOverdue={debt.paymentState === "overdue"}
        mode={debt.monthlyPaymentStatus === EMonthlyPaymentStatus.PAID ? "extra-only" : "standard"}
        onConfirmPayment={async (amount, option) => {
          try {
            await handleConfirmPayment(amount, option);
          } catch (error) {
            const errorCode = error instanceof ApiHttpError ? error.errorCode : undefined;
            toast({
              title: t("paymentPlan:toasts.paymentFailed"),
              description: paymentErrorMessage(errorCode),
              variant: "destructive",
            });
            throw error;
          }
        }}
      />
    </Card>
  );
};

const MONTH_NAME_KEYS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
] as const;

const PaymentPlanDetail = () => {
  const { t } = useTranslation(["paymentPlan", "common", "dashboard"]);
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const localizedMonthNames = useMemo(
    () => MONTH_NAME_KEYS.map((key) => t(`common:months.${key}`)),
    [t],
  );
  const [planDetailSummary, setPlanDetailSummary] = useState<PlanDetailSummaryOut | null>(null);
  const planLabel = planDetailSummary?.planName ?? "";
  const [initiatedPlanDebts, setInitiatedPlanDebts] = useState<DebtListInitiatedPlanOut | null>(null);
  const [loadingInitiatedPlanDebts, setLoadingInitiatedPlanDebts] = useState(false);
  const [displayedPlanDebts, setDisplayedPlanDebts] = useState<DebtListDisplayedPlanOut | null>(null);
  const [loadingDisplayedPlanDebts, setLoadingDisplayedPlanDebts] = useState(false);
  const [monthlyBudget, setMonthlyBudget] = useState("");
  const [budgetEditModalOpen, setBudgetEditModalOpen] = useState(false);
  const [modalBudget, setModalBudget] = useState(monthlyBudget);
  const [modalSelectedMonth, setModalSelectedMonth] = useState<string>("");
  const [modalSelectedYear, setModalSelectedYear] = useState<string>("");
  const [modalCalculatedBudget, setModalCalculatedBudget] = useState<number | null>(null);
  const [selectedBudgetOption, setSelectedBudgetOption] = useState<1 | 2 | null>(null);
  const [selectedModalBudgetOption, setSelectedModalBudgetOption] = useState<1 | 2 | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [calculatedBudget, setCalculatedBudget] = useState<number | null>(null);
  const [calculatingBudgetForTarget, setCalculatingBudgetForTarget] = useState(false);
  const [budgetForTargetNotFeasible, setBudgetForTargetNotFeasible] = useState(false);
  const [budgetForTargetProjectedDate, setBudgetForTargetProjectedDate] = useState<string | null>(null);
  const [modalCalculatingBudgetForTarget, setModalCalculatingBudgetForTarget] = useState(false);
  const [modalBudgetForTargetNotFeasible, setModalBudgetForTargetNotFeasible] = useState(false);
  const [modalBudgetForTargetProjectedDate, setModalBudgetForTargetProjectedDate] = useState<string | null>(null);
  const [budgetForTargetMonthsUntil, setBudgetForTargetMonthsUntil] = useState<number | null>(null);
  const [modalBudgetForTargetMonthsUntil, setModalBudgetForTargetMonthsUntil] = useState<number | null>(null);
  const [isModalBudgetSaving, setIsModalBudgetSaving] = useState(false);
  const [isStrategyVisualizationOpen, setIsStrategyVisualizationOpen] = useState(false);
  const [changeStrategyModalOpen, setChangeStrategyModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("debts");
  const [previousActiveTab, setPreviousActiveTab] = useState<string>("debts");
  const [mergedPlanSheetOpen, setMergedPlanSheetOpen] = useState(false);
  const [mergedPlanTimeFilter, setMergedPlanTimeFilter] = useState<"1 year" | "3 years" | "5 years" | "All">("1 year");
  const [planDetailRefreshKey, setPlanDetailRefreshKey] = useState(0);

  /** Seed activate-plan budget field from GET initiated-debts `initiatedDebtsMinPaymentsSum`. */
  const hasSeededBudgetFromBackend = useRef(false);
  const skipNextUrlTabInitRef = useRef(false);

  useEffect(() => {
    hasSeededBudgetFromBackend.current = false;
  }, [id, planDetailRefreshKey]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const calendarConnected = params.get("calendarConnected") === "1";

    if (calendarConnected) {
      setActiveTab("calendar");
    } else if (skipNextUrlTabInitRef.current) {
      skipNextUrlTabInitRef.current = false;
    } else {
      const tabParam = params.get("tab");
      if (tabParam === "debts" || tabParam === "calendar" || tabParam === "notifications") {
        setActiveTab(tabParam);
      } else if (tabParam === "calculate") {
        // If URL has "calculate" tab, open the merged plan sheet and default to "debts" tab
        setPreviousActiveTab("debts");
        setActiveTab("debts");
        setMergedPlanSheetOpen(true);
      } else {
        setActiveTab("debts");
      }
    }

    if (calendarConnected) {
      toast({
        title: t("paymentPlan:toasts.googleCalendarConnected"),
        description: t("paymentPlan:toasts.googleCalendarSyncDescription"),
      });
      params.delete("calendarConnected");
      skipNextUrlTabInitRef.current = true;
      const nextSearch = params.toString();
      navigate(
        { pathname: location.pathname, search: nextSearch ? `?${nextSearch}` : "" },
        { replace: true },
      );
    }
  }, [location.search, location.pathname, navigate]);

  useEffect(() => {
    let cancelled = false;
    const planId = Number(id);

    if (!Number.isFinite(planId)) {
      toast({
        title: t("paymentPlan:toasts.couldNotLoadPlanDetail"),
        description: t("common:errors.requestNotSuccessful"),
        variant: "destructive",
      });
      navigate("/plans");
      return;
    }

    apiService
      .getPlanDetailOverview(planId)
      .then((summary) => {
        if (!cancelled) {
          setPlanDetailSummary(summary);
        }
      })
      .catch((error) => {
        if (cancelled) {
          return;
        }
        if (error instanceof ApiHttpError && error.errorCode === "E010") {
          toast({
            title: t("paymentPlan:toasts.couldNotLoadPlanDetail"),
            description: t("paymentPlan:toasts.planNotFound"),
            variant: "destructive",
          });
          return;
        }
        toast({
          title: t("paymentPlan:toasts.couldNotLoadPlanDetail"),
          description: t("common:errors.requestNotSuccessful"),
          variant: "destructive",
        });
        navigate("/plans");
      });

    return () => {
      cancelled = true;
    };
  }, [id, navigate, planDetailRefreshKey]);

  useEffect(() => {
    let cancelled = false;
    const planId = Number(id);

    if (!Number.isFinite(planId) || planDetailSummary?.status !== EPlanStatus.INITIATED) {
      setInitiatedPlanDebts(null);
      setLoadingInitiatedPlanDebts(false);
      return;
    }

    setLoadingInitiatedPlanDebts(true);
    setInitiatedPlanDebts(null);

    apiService
      .getInitiatedPlanDebts(planId)
      .then((data) => {
        if (!cancelled) {
          setInitiatedPlanDebts(data);
        }
      })
      .catch((error) => {
        if (cancelled) {
          return;
        }
        if (error instanceof ApiHttpError && error.errorCode === "E010") {
          toast({
            title: t("paymentPlan:toasts.couldNotLoadDebts"),
            description: t("paymentPlan:toasts.planNotFound"),
            variant: "destructive",
          });
        } else {
          toast({
            title: t("paymentPlan:toasts.couldNotLoadDebts"),
            description: t("common:errors.requestNotSuccessful"),
            variant: "destructive",
          });
        }
        if (planDetailSummary) {
          setInitiatedPlanDebts({
            planId,
            currency: planDetailSummary.currency,
            initiatedDebts: [],
            initiatedDebtsBalancesSum: 0,
            initiatedDebtsMinPaymentsSum: 0,
          });
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingInitiatedPlanDebts(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id, planDetailSummary?.status, planDetailSummary?.currency, planDetailRefreshKey]);

  const displayedDebtTiles = useMemo(
    () => displayedPlanDebts?.displayedDebts.map(debtOutToDisplayedTile) ?? [],
    [displayedPlanDebts],
  );
  const tileCurrency = displayedPlanDebts?.currency ?? planDetailSummary?.currency ?? null;

  useEffect(() => {
    let cancelled = false;
    const planId = Number(id);

    if (!Number.isFinite(planId) || planDetailSummary?.status !== EPlanStatus.ACTIVE) {
      setDisplayedPlanDebts(null);
      setLoadingDisplayedPlanDebts(false);
      return;
    }

    setLoadingDisplayedPlanDebts(true);
    setDisplayedPlanDebts(null);

    apiService
      .getDisplayedPlanDebts(planId)
      .then((data) => {
        if (!cancelled) {
          setDisplayedPlanDebts(data);
        }
      })
      .catch((error) => {
        if (cancelled) {
          return;
        }
        if (error instanceof ApiHttpError) {
          if (error.errorCode === "E010") {
            toast({
              title: t("paymentPlan:toasts.couldNotLoadDebts"),
              description: t("paymentPlan:toasts.planNotFound"),
              variant: "destructive",
            });
            return;
          }
          if (error.errorCode === "E017") {
            toast({
              title: t("paymentPlan:toasts.couldNotLoadDebts"),
              description: t("paymentPlan:toasts.scheduleNotReady"),
              variant: "destructive",
            });
            return;
          }
          if (error.errorCode === "E018") {
            toast({
              title: t("paymentPlan:toasts.couldNotLoadDebts"),
              description: t("paymentPlan:toasts.planNotActive"),
              variant: "destructive",
            });
            return;
          }
        }
        toast({
          title: t("paymentPlan:toasts.couldNotLoadDebts"),
          description: t("common:errors.requestNotSuccessful"),
          variant: "destructive",
        });
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingDisplayedPlanDebts(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id, planDetailSummary?.status, planDetailRefreshKey]);

  // Safety check: ensure activeTab is always a valid tab (not "calculate")
  useEffect(() => {
    if (activeTab !== "debts" && activeTab !== "calendar" && activeTab !== "notifications") {
      setActiveTab("debts");
    }
  }, [activeTab]);

  // Handlers for merged plan sheet to preserve active tab
  const handleOpenMergedPlanSheet = () => {
    // Store current active tab if it's a valid tab (not "calculate")
    if (activeTab === "debts" || activeTab === "calendar" || activeTab === "notifications") {
      setPreviousActiveTab(activeTab);
    }
    setMergedPlanSheetOpen(true);
  };

  const handleCloseMergedPlanSheet = (open: boolean) => {
    setMergedPlanSheetOpen(open);
    if (!open) {
      // Restore previous active tab when sheet closes
      // If previous tab was "calculate" or invalid, default to "debts"
      if (previousActiveTab === "debts" || previousActiveTab === "calendar" || previousActiveTab === "notifications") {
        setActiveTab(previousActiveTab);
      } else {
        setActiveTab("debts");
      }
    }
  };

  // Notification settings state
  const [notificationsPaused, setNotificationsPaused] = useState(false);
  const [emailMonthlySummary, setEmailMonthlySummary] = useState(true);
  const [emailAutopay, setEmailAutopay] = useState(true);
  const [smsMonthlySummary, setSmsMonthlySummary] = useState(false);
  const [smsAutopay, setSmsAutopay] = useState(true);
  const [debtNotifications, setDebtNotifications] = useState<
    Record<
      string,
      {
        email: { reminder: boolean; dayOff: boolean; overdue: boolean };
        sms: { reminder: boolean; dayOff: boolean; overdue: boolean };
      }
    >
  >(() => {
    const initial: Record<
      string,
      {
        email: { reminder: boolean; dayOff: boolean; overdue: boolean };
        sms: { reminder: boolean; dayOff: boolean; overdue: boolean };
      }
    > = {};
    return initial;
  });

  useEffect(() => {
    if (displayedDebtTiles.length === 0) {
      return;
    }
    setDebtNotifications((prev) => {
      const next = { ...prev };
      for (const debt of displayedDebtTiles) {
        if (debt.balance > 0 && !next[debt.id]) {
          next[debt.id] = {
            email: { reminder: true, dayOff: true, overdue: true },
            sms: { reminder: false, dayOff: true, overdue: true },
          };
        }
      }
      return next;
    });
  }, [displayedDebtTiles]);

  // Generate year options (current year to 50 years ahead)
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth();
  const years = Array.from({ length: 51 }, (_, i) => currentYear + i);

  // Update target date when month/year changes
  const targetDate =
    selectedMonth && selectedYear
      ? new Date(parseInt(selectedYear), localizedMonthNames.indexOf(selectedMonth), 1)
      : undefined;

  // Calculate months until target date
  const getMonthsUntilTarget = () => {
    if (!targetDate) return null;
    const today = new Date();
    const yearsDiff = targetDate.getFullYear() - today.getFullYear();
    const monthsDiff = targetDate.getMonth() - today.getMonth();
    return yearsDiff * 12 + monthsDiff;
  };

  const monthsUntilTarget = getMonthsUntilTarget();

  // Check if selected date is valid (not in the past)
  const isDateValid = targetDate ? targetDate >= new Date(new Date().getFullYear(), new Date().getMonth(), 1) : true;

  const modalTargetDate =
    modalSelectedMonth && modalSelectedYear
      ? new Date(parseInt(modalSelectedYear), months.indexOf(modalSelectedMonth), 1)
      : undefined;
  const isModalDateValid = modalTargetDate
    ? modalTargetDate >= new Date(new Date().getFullYear(), new Date().getMonth(), 1)
    : true;

  const displayMonthsUntilTarget = budgetForTargetMonthsUntil ?? monthsUntilTarget;
  const displayModalMonthsUntilTarget = modalBudgetForTargetMonthsUntil;

  // Reset target-budget results when the selected date changes
  useEffect(() => {
    setCalculatedBudget(null);
    setBudgetForTargetNotFeasible(false);
    setBudgetForTargetProjectedDate(null);
    setBudgetForTargetMonthsUntil(null);
  }, [selectedMonth, selectedYear]);

  useEffect(() => {
    setModalCalculatedBudget(null);
    setModalBudgetForTargetNotFeasible(false);
    setModalBudgetForTargetProjectedDate(null);
    setModalBudgetForTargetMonthsUntil(null);
  }, [modalSelectedMonth, modalSelectedYear]);

  // Determine plan state
  const isInitiated = planDetailSummary?.status === EPlanStatus.INITIATED;
  const hasNoDebts = isInitiated && planDetailSummary.activeDebtsCount === 0;
  const hasOneDebt = isInitiated && planDetailSummary.activeDebtsCount === 1;
  const needsBudget = isInitiated && planDetailSummary.activeDebtsCount >= 2;
  const isActivePlan = planDetailSummary?.status === EPlanStatus.ACTIVE && (planDetailSummary.activeDebtsCount ?? 0) >= 2;

  const planMethod: PlanUiMethod | null = planDetailSummary
    ? planTypeToUiMethod(planDetailSummary.type)
    : null;

  const isInitiatedDebtsUi = isInitiated && (hasOneDebt || needsBudget);

  // Initiated debt UI only: from DebtListInitiatedPlanOut. `?? 0` = response not in state yet (loading).
  // When `isInitiatedDebtsUi` is false, these are not used for mock plan math â€” see `activePlanDebts*` below.
  const minimumBudget = isInitiatedDebtsUi
    ? (initiatedPlanDebts?.initiatedDebtsMinPaymentsSum ?? 0)
    : 0;

  useEffect(() => {
    if (!needsBudget || loadingInitiatedPlanDebts || !initiatedPlanDebts) {
      return;
    }
    if (hasSeededBudgetFromBackend.current) {
      return;
    }
    const sum = initiatedPlanDebts.initiatedDebtsMinPaymentsSum;
    if (typeof sum !== "number" || !Number.isFinite(sum) || sum <= 0) {
      return;
    }
    const formatted = Math.round(sum).toLocaleString();
    setMonthlyBudget(formatted);
    setModalBudget(formatted);
    hasSeededBudgetFromBackend.current = true;
  }, [needsBudget, loadingInitiatedPlanDebts, initiatedPlanDebts]);

  const totalRemaining = isInitiatedDebtsUi
    ? (initiatedPlanDebts?.initiatedDebtsBalancesSum ?? 0)
    : 0;

  const activeDebtsMinPaymentsSum = planDetailSummary?.activeDebtsMinPaymentsSum ?? 0;

  const formatBudgetInputAmount = (amount: number) => {
    if (!Number.isFinite(amount) || amount <= 0) {
      return "";
    }
    return Math.round(amount).toLocaleString();
  };

  const openBudgetEditModal = () => {
    setModalBudget(planDetailSummary ? formatBudgetInputAmount(planDetailSummary.budget) : "");
    setBudgetEditModalOpen(true);
  };

  const resetBudgetEditModal = () => {
    setModalBudget(planDetailSummary ? formatBudgetInputAmount(planDetailSummary.budget) : "");
    setModalSelectedMonth("");
    setModalSelectedYear("");
    setModalCalculatedBudget(null);
    setModalCalculatingBudgetForTarget(false);
    setModalBudgetForTargetNotFeasible(false);
    setModalBudgetForTargetProjectedDate(null);
    setModalBudgetForTargetMonthsUntil(null);
    setSelectedModalBudgetOption(null);
  };

  const handleCalculateBudgetForTarget = async (
    monthName: string,
    year: string,
    context: "activation" | "modal",
  ) => {
    const planId = Number(id);
    const targetYearMonth = monthYearToTargetYearMonth(monthName, year, localizedMonthNames);

    if (!targetYearMonth) {
      toast({
        title: t("paymentPlan:toasts.selectDate"),
        description: t("paymentPlan:toasts.selectDateDescription"),
        variant: "destructive",
      });
      return;
    }

    if (!Number.isFinite(planId)) {
      return;
    }

    const setLoading = context === "activation" ? setCalculatingBudgetForTarget : setModalCalculatingBudgetForTarget;
    const setNotFeasible =
      context === "activation" ? setBudgetForTargetNotFeasible : setModalBudgetForTargetNotFeasible;
    const setBudget = context === "activation" ? setCalculatedBudget : setModalCalculatedBudget;
    const setBudgetInput = context === "activation" ? setMonthlyBudget : setModalBudget;
    const setProjected =
      context === "activation" ? setBudgetForTargetProjectedDate : setModalBudgetForTargetProjectedDate;
    const setMonthsUntil =
      context === "activation" ? setBudgetForTargetMonthsUntil : setModalBudgetForTargetMonthsUntil;

    setLoading(true);
    setNotFeasible(false);
    setBudget(null);
    setProjected(null);
    setMonthsUntil(null);

    try {
      const result = await apiService.calculateBudgetForTarget(planId, { targetYearMonth });
      const budgetValue = Math.round(result.requiredMonthlyBudget);
      setBudget(budgetValue);
      setBudgetInput(budgetValue.toLocaleString());
      setProjected(result.projectedDebtFreeYearMonth);
      setMonthsUntil(result.monthsUntilTarget);
      toast({
        title: t("paymentPlan:toasts.budgetCalculated"),
        description: t("paymentPlan:toasts.budgetCalculatedDescription"),
      });
    } catch (error) {
      if (error instanceof ApiHttpError && error.errorCode === "E030") {
        setNotFeasible(true);
        return;
      }
      if (error instanceof ApiHttpError && error.errorCode === "E029") {
        toast({
          title: t("paymentPlan:toasts.invalidTargetDate"),
          description: t("paymentPlan:toasts.invalidTargetDateDescription"),
          variant: "destructive",
        });
        return;
      }
      toast({
        title: t("paymentPlan:toasts.couldNotCalculateBudget"),
        description: t("common:errors.requestNotSuccessful"),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const overallProgress = planDetailSummary
    ? Math.round(Number(planDetailSummary.progress) * 100)
    : 0;

  const strategyEffectPercent =
    planDetailSummary && planDetailSummary.maximalStrategyContribution > 0
      ? Math.round(
          (planDetailSummary.currentStrategyContribution / planDetailSummary.maximalStrategyContribution) * 100,
        )
      : 0;

  const savedInterestPercent = (() => {
    if (!planDetailSummary) {
      return 0;
    }
    const { totalInterestToBeSaved, totalInterestAlreadySaved } = planDetailSummary;
    const total = totalInterestToBeSaved + totalInterestAlreadySaved;
    if (total <= 0) {
      return 0;
    }
    return Math.round((totalInterestAlreadySaved / total) * 100);
  })();

  const totalInterestSavingPotential = planDetailSummary
    ? planDetailSummary.totalInterestToBeSaved + planDetailSummary.totalInterestAlreadySaved
    : 0;

  const debtFreeDate = (() => {
    if (!planDetailSummary?.debtFreeDate) {
      return null;
    }
    const parsed = parse(planDetailSummary.debtFreeDate, "yyyy-MM", new Date());
    return isValid(parsed) ? parsed : null;
  })();

  const getTimeUntilDebtFree = () => {
    if (!debtFreeDate) return null;

    const today = new Date();
    const yearsDiff = debtFreeDate.getFullYear() - today.getFullYear();
    const monthsDiff = debtFreeDate.getMonth() - today.getMonth();

    const totalMonths = Math.max(0, yearsDiff * 12 + monthsDiff);
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    return { years, months, totalMonths };
  };

  const timeUntilDebtFree = getTimeUntilDebtFree();

  const handleActivatePlan = () => {
    const budgetValue = parseInt(monthlyBudget.replace(/,/g, "")) || 0;
    if (budgetValue < minimumBudget) {
      toast({
        title: t("paymentPlan:toasts.budgetRequired"),
        description: `Please set a budget of at least $${minimumBudget.toLocaleString()} to activate the plan.`,
        variant: "destructive",
      });
      return;
    }
    apiService
      .activatePlan(Number(id), { monthlyBudget: budgetValue })
      .then(() => {
        setPlanDetailRefreshKey((k) => k + 1);
      })
      .catch((error) => {
        if (error instanceof ApiHttpError && error.errorCode === "E003") {
          toast({
            title: t("paymentPlan:toasts.budgetTooLow"),
            description: t("paymentPlan:toasts.budgetTooLowMinimum"),
            variant: "destructive",
          });
        } else if (error instanceof ApiHttpError && error.errorCode === "E010") {
          toast({
            title: t("paymentPlan:toasts.planNotFound"),
            description: t("paymentPlan:toasts.planNotFound"),
            variant: "destructive",
          });
        } else if (error instanceof ApiHttpError && error.errorCode === "E009") {
          toast({
            title: t("paymentPlan:toasts.accessDenied"),
            description: t("paymentPlan:toasts.planNotYours"),
            variant: "destructive",
          });
        } else if (error instanceof ApiHttpError && error.errorCode === "E005") {
          toast({
            title: t("paymentPlan:toasts.cannotActivate"),
            description: t("paymentPlan:toasts.minDebtCount"),
            variant: "destructive",
          });
        } else {
          toast({
            title: t("paymentPlan:toasts.couldNotActivate"),
            description: t("common:errors.requestNotSuccessful"),
            variant: "destructive",
          });
        }
      });
  };

  const handleUpdatePlanBudgetError = (error: unknown) => {
    if (error instanceof ApiHttpError && error.errorCode === "E003") {
      toast({
        title: t("paymentPlan:toasts.budgetTooLow"),
        description: t("paymentPlan:toasts.budgetTooLowMinimum"),
        variant: "destructive",
      });
      return;
    }
    if (error instanceof ApiHttpError && error.errorCode === "E018") {
      toast({
        title: t("paymentPlan:toasts.planNotActive"),
        description: t("paymentPlan:toasts.planNotActiveBudget"),
        variant: "destructive",
      });
      return;
    }
    if (error instanceof ApiHttpError && error.errorCode === "E031") {
      toast({
        title: t("paymentPlan:toasts.noActiveDebts"),
        description: t("paymentPlan:toasts.noActiveDebts"),
        variant: "destructive",
      });
      return;
    }
    if (error instanceof ApiHttpError && error.errorCode === "E009") {
      toast({
        title: t("paymentPlan:toasts.accessDenied"),
        description: t("paymentPlan:toasts.planNotYours"),
        variant: "destructive",
      });
      return;
    }
    if (error instanceof ApiHttpError && error.errorCode === "E010") {
      toast({
        title: t("paymentPlan:toasts.planNotFound"),
        description: t("paymentPlan:toasts.planNotFound"),
        variant: "destructive",
      });
      return;
    }
    toast({
      title: t("paymentPlan:toasts.couldNotUpdateBudget"),
      description: t("common:errors.requestNotSuccessful"),
      variant: "destructive",
    });
  };

  const persistModalPlanBudget = async (budgetValue: number, budgetDisplay: string) => {
    if (budgetValue < activeDebtsMinPaymentsSum) {
      toast({
        title: t("paymentPlan:toasts.budgetTooLowTitle"),
        description: planDetailSummary
          ? t("paymentPlan:summary.budgetAtLeast", {
              amount: formatCurrencyAmount(activeDebtsMinPaymentsSum, planDetailSummary.currency),
            })
          : t("paymentPlan:toasts.budgetTooLowMinimum"),
        variant: "destructive",
      });
      return;
    }

    const planId = Number(id);
    if (!Number.isFinite(planId)) {
      return;
    }

    const currentBudget = planDetailSummary ? Math.round(Number(planDetailSummary.budget)) : null;
    if (currentBudget !== null && budgetValue === currentBudget) {
      toast({
        title: t("paymentPlan:toasts.budgetUnchanged"),
        description: planDetailSummary
          ? t("paymentPlan:summary.budgetAlreadySet", {
              amount: formatCurrencyAmount(budgetValue, planDetailSummary.currency),
            })
          : t("paymentPlan:toasts.budgetUnchangedFallback"),
      });
      return;
    }

    setIsModalBudgetSaving(true);
    try {
      const result = await apiService.updatePlanBudget(planId, { monthlyBudget: budgetValue });
      setMonthlyBudget(budgetDisplay);
      setBudgetEditModalOpen(false);
      resetBudgetEditModal();
      setPlanDetailRefreshKey((k) => k + 1);

      const projected = formatPayoffFromYearMonth(result.projectedDebtFreeYearMonth);
      toast({
        title: t("paymentPlan:toasts.budgetUpdated"),
        description: planDetailSummary
          ? `Monthly budget updated to ${formatCurrencyAmount(budgetValue, planDetailSummary.currency)}${
              projected ? ` — debt-free by ${projected.formatted}` : ""
            }`
          : `Monthly budget updated to $${budgetDisplay}`,
      });
    } catch (error) {
      handleUpdatePlanBudgetError(error);
    } finally {
      setIsModalBudgetSaving(false);
    }
  };

  const handleModalBudgetSave = () => {
    const budgetValue = parseInt(modalBudget.replace(/,/g, ""), 10) || 0;
    void persistModalPlanBudget(budgetValue, modalBudget);
  };

  const handleApplyModalCalculatedBudget = () => {
    if (modalCalculatedBudget === null) {
      return;
    }
    const budgetDisplay = modalCalculatedBudget.toLocaleString();
    void persistModalPlanBudget(modalCalculatedBudget, budgetDisplay);
  };

  const handleModalBudgetInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleModalBudgetSave();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <Header />
      <div className="container max-w-7xl mx-auto px-4 py-8 pt-24">
        {/* Header */}
        {isActivePlan && planMethod != null && planMethod !== "ai-dynamic" ? (
          <Collapsible open={isStrategyVisualizationOpen} onOpenChange={setIsStrategyVisualizationOpen}>
            <div className="flex items-start justify-between mb-8 gap-6">
              <div className="flex gap-4 flex-1">
                <div className="flex items-start pt-1.5">
                  <Button variant="ghost" size="icon" onClick={() => navigate("/plans")}>
                    <ArrowLeft className="h-5 w-5" />
                  </Button>
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-foreground">{planLabel}</h1>
                  <div className="flex items-center gap-2 mt-2">
                    {planMethod && (
                    <CollapsibleTrigger asChild>
                      <button
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full transition-all hover:opacity-80 ${
                          planMethod === "snowball"
                            ? "bg-blue-100 dark:bg-blue-900/30"
                            : planMethod === "avalanche"
                              ? "bg-purple-100 dark:bg-purple-900/30"
                              : "bg-emerald-100 dark:bg-emerald-900/30"
                        }`}
                      >
                        {planMethod === "snowball" ? (
                          <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        ) : planMethod === "avalanche" ? (
                          <TrendingDown className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        ) : (
                          <Brain className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        )}
                        <span
                          className={`text-sm font-medium ${
                            planMethod === "snowball"
                              ? "text-blue-700 dark:text-blue-300"
                              : planMethod === "avalanche"
                                ? "text-purple-700 dark:text-purple-300"
                                : "text-emerald-700 dark:text-emerald-300"
                          }`}
                        >
                          {planMethodDisplayName(t, planMethod)}
                        </span>
                        <ChevronRight
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isStrategyVisualizationOpen ? "rotate-90" : ""
                          } ${
                            planMethod === "snowball"
                              ? "text-blue-600 dark:text-blue-400"
                              : planMethod === "avalanche"
                                ? "text-purple-600 dark:text-purple-400"
                                : "text-emerald-600 dark:text-emerald-400"
                          }`}
                        />
                      </button>
                    </CollapsibleTrigger>
                    )}

                    {/* Change Strategy Button - only visible when expanded */}
                    {planMethod && (
                    <div
                      className={`transition-all duration-300 ease-out ${
                        isStrategyVisualizationOpen
                          ? "opacity-100 translate-x-0 scale-100"
                          : "opacity-0 -translate-x-2 scale-95 pointer-events-none"
                      }`}
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 gap-1.5 text-muted-foreground hover:text-foreground"
                        onClick={() => setChangeStrategyModalOpen(true)}
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        {t("paymentPlan:header.changeStrategy")}
                      </Button>
                    </div>
                    )}
                  </div>
                </div>
              </div>
              {isActivePlan && (
                <div className="flex items-start gap-12">
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground mb-1">{t("paymentPlan:header.monthlyBudget")}</p>
                      <p className="text-2xl font-bold text-foreground">
                        {planDetailSummary
                          ? formatCurrencyAmount(planDetailSummary.budget, planDetailSummary.currency)
                          : "â€”"}
                      </p>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 shrink-0"
                      onClick={openBudgetEditModal}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                  {debtFreeDate && timeUntilDebtFree && (
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground mb-1">{t("paymentPlan:header.debtFreeDate")}</p>
                      <p className="text-2xl font-bold text-foreground mb-0.5">{format(debtFreeDate, "MMM yyyy")}</p>
                      <p className="text-xs text-muted-foreground">
                        {timeUntilDebtFree.years > 0
                          ? `${timeUntilDebtFree.years} ${timeUntilDebtFree.years === 1 ? t("common:labels.year") : t("common:labels.years")}`
                          : ""}
                        {timeUntilDebtFree.years > 0 && timeUntilDebtFree.months > 0 ? ", " : ""}
                        {timeUntilDebtFree.months > 0
                          ? `${timeUntilDebtFree.months} ${timeUntilDebtFree.months === 1 ? t("common:labels.month") : t("common:labels.months")}`
                          : ""}
                        {timeUntilDebtFree.years === 0 && timeUntilDebtFree.months === 0 && t("common:labels.lessThanOneMonth")}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
            <CollapsibleContent className="w-full -mt-8 mb-8 data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up overflow-visible">
              <StrategyVisualization
                method={planMethod}
                debts={displayedDebtTiles.map((d) => ({
                  id: d.id,
                  name: d.name,
                  balance: d.balance,
                  originalBalance: d.originalBalance,
                  interestRate: d.interestRate * 100,
                  status:
                    d.monthlyPaymentStatus === EMonthlyPaymentStatus.BEHIND_DUE_DATE
                      ? "behind"
                      : d.monthlyPaymentStatus === EMonthlyPaymentStatus.PAID
                        ? "paid"
                        : "current",
                }))}
              />
            </CollapsibleContent>
          </Collapsible>
        ) : (
          <div className="flex items-start justify-between mb-8 gap-6">
            <div className="flex gap-4 flex-1">
              <div className="flex items-start pt-1.5">
                <Button variant="ghost" size="icon" onClick={() => navigate("/plans")}>
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-foreground">{planLabel}</h1>
                <div className="flex items-center gap-4 mt-2">
                  {planMethod && (
                  <div
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${
                      planMethod === "snowball"
                        ? "bg-blue-100 dark:bg-blue-900/30"
                        : planMethod === "avalanche"
                          ? "bg-purple-100 dark:bg-purple-900/30"
                          : "bg-emerald-100 dark:bg-emerald-900/30"
                    }`}
                  >
                    {planMethod === "snowball" ? (
                      <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    ) : planMethod === "avalanche" ? (
                      <TrendingDown className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    ) : (
                      <Brain className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        planMethod === "snowball"
                          ? "text-blue-700 dark:text-blue-300"
                          : planMethod === "avalanche"
                            ? "text-purple-700 dark:text-purple-300"
                            : "text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      {planMethodDisplayName(t, planMethod)}
                    </span>
                  </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STATE 1: No Debts - Prompt to add debts */}
        {hasNoDebts && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="max-w-md text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-violet-500/20 to-violet-500/10 flex items-center justify-center">
                <CreditCard className="h-10 w-10 text-violet-500" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-3">{t("paymentPlan:emptyStates.addFirstDebtTitle")}</h2>
              <p className="text-muted-foreground mb-8">
                {t("paymentPlan:emptyStates.addFirstDebtDescription")}
              </p>
              <AddNewDebtModal planId={Number(id)} onDebtCreated={() => setPlanDetailRefreshKey((k) => k + 1)}>
                <Button variant="hero" size="lg" className="gap-2">
                  <Plus className="h-5 w-5" />
                  {t("paymentPlan:emptyStates.addFirstDebtCta")}
                </Button>
              </AddNewDebtModal>
            </div>
          </div>
        )}

        {/* STATE 1.5: One Debt - Prompt to add one more */}
        {isInitiated && hasOneDebt && (
          <div className="flex flex-col items-center py-16">
            <div className="max-w-md w-full space-y-8">
              {/* Prompt to add another debt */}
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-violet-500/20 to-violet-500/10 flex items-center justify-center">
                  <Plus className="h-10 w-10 text-violet-500" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-3">{t("paymentPlan:emptyStates.addAnotherDebtTitle")}</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  <span className="font-medium text-foreground">1 debt</span> added â€¢{" "}
                  {loadingInitiatedPlanDebts ? (
                    <span className="text-muted-foreground">â€¦</span>
                  ) : initiatedPlanDebts ? (
                    <>
                      {formatCurrencyAmount(totalRemaining, initiatedPlanDebts.currency)}{" "}
                      total
                    </>
                  ) : (
                    <span className="text-muted-foreground">â€¦</span>
                  )}
                </p>

                {/* Already Added Debt Info Box - Same as needsBudget state */}
                <div className="space-y-3 mb-8">
                  {loadingInitiatedPlanDebts ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                  ) : initiatedPlanDebts ? (
                    initiatedPlanDebts.initiatedDebts.map((debt) => {
                      const DebtIcon = initiatedPlanDebtTypeIcon(debt.debtType);
                      return (
                        <div key={debt.debtId} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                          <div className="flex items-center gap-3">
                            <div className="p-1.5 rounded-md bg-primary/10">
                              <DebtIcon className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground line-clamp-1">{debt.name}</p>
                              <p className="text-xs text-muted-foreground">{formatInitiatedDebtAprPercent(debt.interestRate)}% APR</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-foreground">
                              {formatCurrencyAmount(debt.currentBalance, initiatedPlanDebts.currency)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {formatCurrencyAmount(debt.minimumPayment, initiatedPlanDebts.currency)}/mo min
                            </p>
                          </div>
                        </div>
                      );
                    })
                  ) : null}
                </div>

                <p className="text-muted-foreground mb-8">
                  {t("paymentPlan:emptyStates.addAnotherDebtDescription")}
                </p>
                <AddNewDebtModal planId={Number(id)} onDebtCreated={() => setPlanDetailRefreshKey((k) => k + 1)}>
                  <Button variant="hero" size="lg" className="gap-2">
                    <Plus className="h-5 w-5" />
                    {t("paymentPlan:emptyStates.addAnotherDebtCta")}
                  </Button>
                </AddNewDebtModal>
              </div>
            </div>
          </div>
        )}

        {/* STATE 2: Has Debts, Needs Budget */}
        {needsBudget && (
          <>
            {/* Budget Setup Banner */}
            <Card className="mb-8 border-2 border-amber-500/30 bg-gradient-to-r from-amber-500/5 via-amber-500/10 to-amber-500/5 overflow-hidden">
              <CardContent className="p-0">
                <div className="flex flex-col lg:flex-row items-stretch">
                  {/* Left: Info */}
                  <div className="flex-1 p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-amber-500/20">
                        <DollarSign className="h-6 w-6 text-amber-600" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-foreground">{t("paymentPlan:budgetSetup.title")}</h2>
                        <p className="text-sm text-muted-foreground">{t("paymentPlan:budgetSetup.subtitle")}</p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div className="flex items-start gap-3">
                        <div>
                          <p className="font-medium text-foreground">
                            {t("paymentPlan:budgetSetup.minimumRequired")}{" "}
                            {loadingInitiatedPlanDebts || !initiatedPlanDebts ? (
                              <span className="text-muted-foreground">â€¦</span>
                            ) : (
                              <>
                                {formatCurrencyAmount(minimumBudget, initiatedPlanDebts.currency)}
                                {t("paymentPlan:budgetTarget.perMonth")}
                              </>
                            )}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {t("paymentPlan:budgetSetup.minimumDescription")}
                          </p>
                        </div>
                      </div>

                      {/* Option #1 */}
                      <button
                        type="button"
                        onClick={() => setSelectedBudgetOption(selectedBudgetOption === 1 ? null : 1)}
                        className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                          selectedBudgetOption === 1
                            ? "bg-amber-500/15 border-amber-500/60 shadow-sm"
                            : "bg-amber-500/10 border-dashed border-amber-500/30 hover:bg-amber-500/15 hover:border-amber-500/50 hover:shadow-sm"
                        }`}
                      >
                        <div className="p-2 rounded-lg bg-amber-500/20 shrink-0">
                          <Info className="h-5 w-5 text-amber-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold text-amber-600 bg-amber-500/20 px-2 py-0.5 rounded">
                              {t("paymentPlan:budgetSetup.option1Label")}
                            </span>
                            <p className="font-semibold text-foreground">{t("paymentPlan:budgetSetup.option1Title")}</p>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {t("paymentPlan:budgetSetup.option1Description")}
                          </p>
                        </div>
                      </button>

                      {selectedBudgetOption === 1 && (
                        <div className="flex items-center gap-4 pt-1">
                          <div className="relative flex-1 max-w-xs">
                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                              type="text"
                              placeholder={
                                loadingInitiatedPlanDebts || !initiatedPlanDebts
                                  ? "â€¦"
                                  : minimumBudget > 0
                                    ? minimumBudget.toLocaleString()
                                    : "0"
                              }
                              value={monthlyBudget}
                              onChange={(e) => setMonthlyBudget(e.target.value)}
                              className="pl-10 h-12 text-lg font-semibold"
                            />
                          </div>
                          <Button variant="hero" size="lg" className="gap-2 h-12" onClick={handleActivatePlan}>
                            <Zap className="h-5 w-5" />
                            {t("paymentPlan:budgetSetup.activatePlan")}
                          </Button>
                        </div>
                      )}

                      {/* Option #2 */}
                      <button
                        type="button"
                        onClick={() => setSelectedBudgetOption(selectedBudgetOption === 2 ? null : 2)}
                        className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                          selectedBudgetOption === 2
                            ? "bg-amber-500/15 border-amber-500/60 shadow-sm"
                            : "bg-amber-500/10 border-dashed border-amber-500/30 hover:bg-amber-500/15 hover:border-amber-500/50 hover:shadow-sm"
                        }`}
                      >
                        <div className="p-2 rounded-lg bg-amber-500/20 shrink-0">
                          <Calendar className="h-5 w-5 text-amber-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold text-amber-600 bg-amber-500/20 px-2 py-0.5 rounded">
                              {t("paymentPlan:budgetSetup.option2Label")}
                            </span>
                            <p className="font-semibold text-foreground">{t("paymentPlan:budgetSetup.option2Title")}</p>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {t("paymentPlan:budgetSetup.option2Description")}
                          </p>
                        </div>
                      </button>

                      {selectedBudgetOption === 2 && (
                        <div className="space-y-3 pt-1">
                          <div className="flex items-end gap-3">
                            <div className="flex flex-1 max-w-xs gap-2">
                            <div className="flex flex-col gap-1.5 flex-1">
                              <Label
                                htmlFor="month-select"
                                className="text-xs font-medium text-foreground"
                              >
                                {t("paymentPlan:budgetTarget.monthLabel")}
                              </Label>
                              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                                <SelectTrigger
                                  id="month-select"
                                  className="h-9 w-full !border-amber-500/30 focus:!ring-amber-500 focus:!ring-2"
                                >
                                  <SelectValue placeholder={t("paymentPlan:budgetTarget.selectMonth")}>
                                    {selectedMonth && (
                                      <span className="font-medium">{selectedMonth.slice(0, 3)}</span>
                                    )}
                                  </SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                  {localizedMonthNames.map((month, index) => {
                                    const today = new Date();
                                    const firstOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
                                    const monthDate = new Date(
                                      selectedYear ? parseInt(selectedYear) : today.getFullYear(),
                                      index,
                                      1,
                                    );
                                    const isDisabled = !selectedYear ? false : monthDate < firstOfCurrentMonth;

                                    return (
                                      <SelectItem
                                        key={month}
                                        value={month}
                                        disabled={isDisabled}
                                        className={isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                                      >
                                        <div className="flex items-center justify-between w-full">
                                          <span>{month}</span>
                                          {isDisabled && (
                                            <span className="text-xs text-muted-foreground ml-2">{t("paymentPlan:budgetSetup.pastMonth")}</span>
                                          )}
                                        </div>
                                      </SelectItem>
                                    );
                                  })}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="flex flex-col gap-1.5 flex-1">
                              <Label
                                htmlFor="year-select"
                                className="text-xs font-medium text-foreground"
                              >
                                {t("paymentPlan:budgetTarget.yearLabel")}
                              </Label>
                              <Select value={selectedYear} onValueChange={setSelectedYear}>
                                <SelectTrigger
                                  id="year-select"
                                  className="h-9 w-full !border-amber-500/30 focus:!ring-amber-500 focus:!ring-2"
                                >
                                  <SelectValue placeholder={t("paymentPlan:budgetTarget.selectYear")} />
                                </SelectTrigger>
                                <SelectContent className="max-h-[300px]">
                                  {years.map((year) => {
                                    const isCurrentYear = year === currentYear;
                                    return (
                                      <SelectItem key={year} value={year.toString()} className="cursor-pointer">
                                        <div className="flex items-center gap-2">
                                          <span>{year}</span>
                                          {isCurrentYear && (
                                            <span className="text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-700 font-medium">
                                              {t("paymentPlan:budgetSetup.thisYear")}
                                            </span>
                                          )}
                                        </div>
                                      </SelectItem>
                                    );
                                  })}
                                </SelectContent>
                              </Select>
                            </div>
                            </div>
                            <Button
                              type="button"
                              variant="outline"
                              className="h-9 gap-2"
                              disabled={calculatingBudgetForTarget || !selectedMonth || !selectedYear || !isDateValid}
                              onClick={() => {
                                if (selectedMonth && selectedYear && isDateValid) {
                                  void handleCalculateBudgetForTarget(selectedMonth, selectedYear, "activation");
                                } else {
                                  toast({
                                    title: t("paymentPlan:toasts.selectDate"),
                                    description: t("paymentPlan:budgetTarget.selectDateFuture"),
                                    variant: "destructive",
                                  });
                                }
                              }}
                            >
                              {calculatingBudgetForTarget ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <Calculator className="h-4 w-4" />
                              )}
                              {t("paymentPlan:budgetTarget.calculateBudget")}
                            </Button>
                          </div>

                          {targetDate && isDateValid && (
                            <div className="p-3 rounded-lg bg-gradient-to-r from-amber-500/10 to-amber-500/5 border border-amber-500/20">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="text-xs text-muted-foreground mb-0.5">{t("paymentPlan:budgetTarget.targetDate")}</p>
                                  <p className="text-sm font-semibold text-foreground">
                                    {selectedMonth} {selectedYear}
                                  </p>
                                </div>
                                {displayMonthsUntilTarget !== null && displayMonthsUntilTarget > 0 && (
                                  <div className="text-right">
                                    <p className="text-xs text-muted-foreground mb-0.5">{t("paymentPlan:budgetTarget.timeframe")}</p>
                                    <p className="text-sm font-semibold text-amber-700">
                                      {displayMonthsUntilTarget === 1
                                        ? t("paymentPlan:budgetTarget.oneMonth")
                                        : t("paymentPlan:budgetTarget.monthsCount", { count: displayMonthsUntilTarget })}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}

                          {targetDate && !isDateValid && (
                            <div className="p-2.5 rounded-lg bg-red-50 border border-red-200">
                              <p className="text-xs text-red-700">{t("paymentPlan:budgetTarget.futureDateRequired")}</p>
                            </div>
                          )}

                          <BudgetForTargetFeedback
                            variant="amber"
                            loading={calculatingBudgetForTarget}
                            notFeasible={budgetForTargetNotFeasible}
                            calculatedBudget={calculatedBudget}
                            projectedDebtFreeYearMonth={budgetForTargetProjectedDate}
                            currency={initiatedPlanDebts?.currency}
                          />

                          <div className="flex items-center gap-4 pt-1">
                            <div className="relative flex-1 max-w-xs">
                              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                              <Input
                                type="text"
                                placeholder={
                                  loadingInitiatedPlanDebts || !initiatedPlanDebts
                                    ? "â€¦"
                                    : minimumBudget > 0
                                      ? minimumBudget.toLocaleString()
                                      : "0"
                                }
                                value={monthlyBudget}
                                onChange={(e) => setMonthlyBudget(e.target.value)}
                                className="pl-10 h-12 text-lg font-semibold"
                              />
                            </div>
                            <Button variant="hero" size="lg" className="gap-2 h-12" onClick={handleActivatePlan}>
                              <Zap className="h-5 w-5" />
                              Activate Plan
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Debt Summary */}
                  <div className="lg:w-80 bg-background/50 border-t lg:border-t-0 lg:border-l border-border p-6">
                    <h3 className="font-semibold text-foreground mb-4">{t("paymentPlan:pages.debtsTitle")}</h3>
                    <div className="space-y-3">
                      {loadingInitiatedPlanDebts ? (
                        <div className="flex justify-center py-8">
                          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        </div>
                      ) : initiatedPlanDebts ? (
                        initiatedPlanDebts.initiatedDebts.map((debt) => {
                          const DebtIcon = initiatedPlanDebtTypeIcon(debt.debtType);
                          return (
                            <div key={debt.debtId} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                              <div className="flex items-center gap-3">
                                <div className="p-1.5 rounded-md bg-primary/10">
                                  <DebtIcon className="h-4 w-4 text-primary" />
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-foreground line-clamp-1">{debt.name}</p>
                                  <p className="text-xs text-muted-foreground">{formatInitiatedDebtAprPercent(debt.interestRate)}% APR</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-semibold text-foreground">
                                  {formatCurrencyAmount(debt.currentBalance, initiatedPlanDebts.currency)}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {formatCurrencyAmount(debt.minimumPayment, initiatedPlanDebts.currency)}/mo min
                                </p>
                              </div>
                            </div>
                          );
                        })
                      ) : null}
                    </div>
                    <div className="mt-4 pt-4 border-t border-border">
                      {loadingInitiatedPlanDebts || !initiatedPlanDebts ? (
                        <div className="flex justify-center py-4">
                          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                      ) : (
                        <>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">{t("paymentPlan:planOverview.totalDebt")}</span>
                            <span className="text-lg font-bold text-foreground">
                              {formatCurrencyAmount(totalRemaining, initiatedPlanDebts.currency)}
                            </span>
                          </div>
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-sm text-muted-foreground">{t("paymentPlan:planOverview.minPayment")}</span>
                            <span className="text-sm font-medium text-foreground">
                              {formatCurrencyAmount(minimumBudget, initiatedPlanDebts.currency)}
                              {t("common:labels.perMonth")}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                    <AddNewDebtModal planId={Number(id)} onDebtCreated={() => setPlanDetailRefreshKey((k) => k + 1)}>
                      <Button variant="outline" size="sm" className="w-full mt-4 gap-2">
                        <Plus className="h-4 w-4" />
                        {t("paymentPlan:emptyStates.addAnotherDebtCta")}
                      </Button>
                    </AddNewDebtModal>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Info Boxes */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border">
                <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                  <Info className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{t("paymentPlan:infoBoxes.flexibleBudgetTitle")}</p>
                  <p className="text-sm text-muted-foreground">
                    {t("paymentPlan:infoBoxes.flexibleBudgetDescription")}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border">
                <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                  <Info className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{t("paymentPlan:infoBoxes.dynamicPlanTitle")}</p>
                  <p className="text-sm text-muted-foreground">
                    {t("paymentPlan:infoBoxes.dynamicPlanDescription")}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* STATE 3: Active Plan - Full Dashboard */}
        {isActivePlan && (
          <>
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <Card className={`${getCardTintClasses()} shadow-sm hover:shadow-lg`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-red-100 dark:bg-red-950/30 rounded-lg">
                      <DollarSign className="h-5 w-5 text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">
                        {planDetailSummary
                          ? formatCurrencyAmount(planDetailSummary.totalRemaining, planDetailSummary.currency)
                          : "â€”"}
                      </div>
                      <div className="text-sm text-muted-foreground">{t("dashboard:stats.totalRemaining")}</div>
                    </div>
                  </div>
                  <div className="border-t pt-3 space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("common:table.principal")}</span>
                      <span className="font-medium">
                        {planDetailSummary
                          ? formatCurrencyAmount(
                              planDetailSummary.totalRemainingPrincipal,
                              planDetailSummary.currency,
                            )
                          : "â€”"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("common:table.interest")}</span>
                      <span className="font-medium">
                        {planDetailSummary
                          ? formatCurrencyAmount(
                              planDetailSummary.totalRemainingInterest,
                              planDetailSummary.currency,
                            )
                          : "â€”"}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={`${getCardTintClasses()} shadow-sm hover:shadow-lg`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <DollarSign className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">
                        {planDetailSummary
                          ? formatCurrencyAmount(planDetailSummary.totalPaid, planDetailSummary.currency)
                          : "â€”"}
                      </div>
                      <div className="text-sm text-muted-foreground">{t("dashboard:stats.totalPaid")}</div>
                    </div>
                  </div>
                  <div className="border-t pt-3 space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("common:table.principal")}</span>
                      <span className="font-medium">
                        {planDetailSummary
                          ? formatCurrencyAmount(planDetailSummary.totalPaidPrincipal, planDetailSummary.currency)
                          : "â€”"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t("common:table.interest")}</span>
                      <span className="font-medium">
                        {planDetailSummary
                          ? formatCurrencyAmount(planDetailSummary.totalPaidInterest, planDetailSummary.currency)
                          : "â€”"}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={`${getCardTintClasses()} shadow-sm hover:shadow-lg`}>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-blue-100 dark:bg-blue-950/30 rounded-md">
                          <CreditCard className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <span className="text-sm text-muted-foreground">{t("paymentPlan:summary.activeDebts")}</span>
                      </div>
                      <span className="text-lg font-bold text-foreground">
                        {planDetailSummary?.activeDebtsCount ?? 0}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-primary/10 rounded-md">
                          <CheckCircle className="h-3.5 w-3.5 text-primary" />
                        </div>
                        <span className="text-sm text-muted-foreground">{t("paymentPlan:summary.paidOffDebts")}</span>
                      </div>
                      <span className="text-lg font-bold text-primary">{planDetailSummary?.paidOffDebts ?? 0}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-gray-100 dark:bg-gray-800/50 rounded-md">
                          <XCircle className="h-3.5 w-3.5 text-gray-500 dark:text-gray-400" />
                        </div>
                        <span className="text-sm text-muted-foreground">{t("paymentPlan:summary.closedDebts")}</span>
                      </div>
                      <span className="text-lg font-bold text-foreground">{planDetailSummary?.closedDebts ?? 0}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={`${getCardTintClasses()} shadow-sm hover:shadow-lg`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-purple-100 dark:bg-purple-950/30 rounded-lg">
                      <Percent className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">{overallProgress}%</div>
                      <div className="text-sm text-muted-foreground">{t("paymentPlan:summary.progress")}</div>
                    </div>
                  </div>
                  <TooltipProvider delayDuration={100}>
                    <div className="border-t pt-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm text-muted-foreground">{t("paymentPlan:summary.strategyEffect")}</span>
                        <div className="text-right">
                          <span className="text-sm font-bold text-primary">
                            {planDetailSummary
                              ? formatCurrencyAmount(
                                  planDetailSummary.currentStrategyContribution,
                                  planDetailSummary.currency,
                                )
                              : "â€”"}
                          </span>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button
                                type="button"
                                className="inline-flex items-center gap-0.5 text-xs text-muted-foreground ml-1 rounded-sm hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                aria-label={t("paymentPlan:summary.strategyEffectAria")}
                              >
                                <span>({strategyEffectPercent}%)</span>
                                <HelpCircle className="h-3 w-3 shrink-0 opacity-70" />
                              </button>
                            </TooltipTrigger>
                            <TooltipContent side="top" align="end" className="max-w-xs text-left">
                              <p className="text-xs leading-relaxed text-left">
                                {planDetailSummary ? (
                                  <Trans
                                    ns="paymentPlan"
                                    i18nKey="summary.strategyEffectTooltip"
                                    values={{
                                      max: formatCurrencyAmount(
                                        planDetailSummary.maximalStrategyContribution,
                                        planDetailSummary.currency,
                                      ),
                                      percent: strategyEffectPercent,
                                    }}
                                    components={{ strong: <span className="font-semibold" /> }}
                                  />
                                ) : (
                                  t("paymentPlan:summary.strategyEffectLoading")
                                )}
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm text-muted-foreground">{t("paymentPlan:summary.savedInterest")}</span>
                        <div className="text-right">
                          <span className="text-sm font-bold text-primary">
                            {planDetailSummary
                              ? formatCurrencyAmount(
                                  planDetailSummary.totalInterestAlreadySaved,
                                  planDetailSummary.currency,
                                )
                              : "â€”"}
                          </span>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button
                                type="button"
                                className="inline-flex items-center gap-0.5 text-xs text-muted-foreground ml-1 rounded-sm hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                aria-label={t("paymentPlan:summary.savedInterestAria")}
                              >
                                <span>({savedInterestPercent}%)</span>
                                <HelpCircle className="h-3 w-3 shrink-0 opacity-70" />
                              </button>
                            </TooltipTrigger>
                            <TooltipContent side="top" align="end" className="max-w-xs text-left">
                              <p className="text-xs leading-relaxed text-left">
                                {planDetailSummary ? (
                                  <Trans
                                    ns="paymentPlan"
                                    i18nKey="summary.savedInterestTooltip"
                                    values={{
                                      max: formatCurrencyAmount(
                                        totalInterestSavingPotential,
                                        planDetailSummary.currency,
                                      ),
                                      percent: savedInterestPercent,
                                    }}
                                    components={{ strong: <span className="font-semibold" /> }}
                                  />
                                ) : (
                                  t("paymentPlan:summary.savedInterestLoading")
                                )}
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      </div>
                    </div>
                  </TooltipProvider>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Tabs */}
            <Tabs 
              value={activeTab} 
              onValueChange={(value) => {
                // Prevent setting activeTab to "calculate" since it opens a sheet instead
                if (value !== "calculate") {
                  setActiveTab(value);
                }
              }} 
              className="w-full"
            >
              {TAB_STYLE_MODE === "1" ? (
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="debts" className={getTabTintClasses()}>{t("paymentPlan:tabs.debts")}</TabsTrigger>
                  <TabsTrigger value="calendar" className={getTabTintClasses()}>{t("paymentPlan:tabs.calendar")}</TabsTrigger>
                  <TabsTrigger value="notifications" className={getTabTintClasses()}>{t("paymentPlan:tabs.notificationSettings")}</TabsTrigger>
                  <TabsTrigger value="calculate" className={getTabTintClasses()} onClick={(e) => { e.preventDefault(); handleOpenMergedPlanSheet(); }}>{t("paymentPlan:tabs.mergedPlan")}</TabsTrigger>
                </TabsList>
              ) : (
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border/50">
                  <button
                    onClick={() => setActiveTab("debts")}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
                      activeTab === "debts"
                        ? "bg-primary/10 text-primary shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <CreditCard className="h-4 w-4" />
                    {t("paymentPlan:tabs.debts")}
                  </button>
                  <button
                    onClick={() => setActiveTab("calendar")}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
                      activeTab === "calendar"
                        ? "bg-primary/10 text-primary shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <Calendar className="h-4 w-4" />
                    {t("paymentPlan:tabs.calendar")}
                  </button>
                  <button
                    onClick={() => setActiveTab("notifications")}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
                      activeTab === "notifications"
                        ? "bg-primary/10 text-primary shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <Bell className="h-4 w-4" />
                    {t("paymentPlan:tabs.notificationSettings")}
                  </button>
                  <button
                    onClick={handleOpenMergedPlanSheet}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
                      activeTab === "calculate"
                        ? "bg-primary/10 text-primary shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <Calculator className="h-4 w-4" />
                    {t("paymentPlan:tabs.mergedPlan")}
                  </button>
                </div>
              )}

              <TabsContent value="debts" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-foreground">{t("paymentPlan:pages.debtsTitle")}</h2>
                  <AddNewDebtModal planId={Number(id)} onDebtCreated={() => setPlanDetailRefreshKey((k) => k + 1)}>
                    <Button variant="hero">
                      <Plus className="h-4 w-4 mr-2" />
                      {t("paymentPlan:pages.addNewDebt")}
                    </Button>
                  </AddNewDebtModal>
                </div>

                <div className="grid gap-6">
                  {loadingDisplayedPlanDebts ? (
                    <div className="flex justify-center py-12">
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                  ) : !tileCurrency ? null : displayedDebtTiles.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">{t("paymentPlan:pages.noDebtsToDisplay")}</p>
                  ) : (
                    displayedDebtTiles.map((debt) => (
                      <DebtTile
                        key={debt.id}
                        planId={Number(id)}
                        debt={debt}
                        currency={tileCurrency}
                        onShowMergedPlan={handleOpenMergedPlanSheet}
                        onPaymentCreated={() => setPlanDetailRefreshKey((k) => k + 1)}
                      />
                    ))
                  )}
                </div>
              </TabsContent>

              <TabsContent value="calendar" className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-foreground">{t("paymentPlan:pages.paymentCalendar")}</h2>
                  </div>
                  {tileCurrency != null && Number.isFinite(Number(id)) && displayedPlanDebts ? (
                    <PaymentCalendar
                      planId={Number(id)}
                      currency={tileCurrency}
                      debts={displayedPlanDebts.displayedDebts}
                      refreshKey={planDetailRefreshKey}
                      displayMode="mini-cards"
                    />
                  ) : (
                    <div className="flex justify-center py-16">
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-6">
                <div className="space-y-6">
                  {/* Pause Notifications */}
                  <Card className="border-rose-200 dark:border-rose-900/50">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-900/30">
                            <Bell className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{t("paymentPlan:notifications.pauseTitle")}</h3>
                            <p className="text-sm text-muted-foreground">
                              {t("paymentPlan:notifications.pauseDescription")}
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={notificationsPaused}
                          onCheckedChange={setNotificationsPaused}
                          className="data-[state=checked]:bg-rose-600"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {!notificationsPaused && (
                    <>
                      {/* Email Section */}
                      <Card className="border-rose-200 dark:border-rose-900/50">
                        <CardHeader className="bg-gradient-to-r from-rose-50/50 to-red-50/50 dark:from-rose-950/20 dark:to-red-950/10">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-900/30">
                              <Mail className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                            </div>
                            <CardTitle className="text-foreground">{t("paymentPlan:notifications.emailTitle")}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <CheckCircle2 className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                                <div>
                                  <Label htmlFor="email-monthly" className="font-medium text-foreground cursor-pointer">
                                    {t("paymentPlan:notifications.monthlySummary")}
                                  </Label>
                                  <p className="text-sm text-muted-foreground">{t("paymentPlan:notifications.monthlySummaryDescription")}</p>
                                </div>
                              </div>
                              <Checkbox
                                id="email-monthly"
                                checked={emailMonthlySummary}
                                onCheckedChange={(checked) => setEmailMonthlySummary(checked === true)}
                                className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                              />
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <Zap className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                                <div>
                                  <Label htmlFor="email-autopay" className="font-medium text-foreground cursor-pointer">
                                    {t("paymentPlan:notifications.autopay")}
                                  </Label>
                                  <p className="text-sm text-muted-foreground">{t("paymentPlan:notifications.autopayDescription")}</p>
                                </div>
                              </div>
                              <Checkbox
                                id="email-autopay"
                                checked={emailAutopay}
                                onCheckedChange={(checked) => setEmailAutopay(checked === true)}
                                className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                              />
                            </div>
                          </div>

                          {/* Debts Matrix - Email */}
                          <div className="pt-4 border-t border-border">
                            <h4 className="font-semibold text-foreground mb-4">{t("paymentPlan:notifications.debtNotifications")}</h4>
                            <div className="overflow-x-auto">
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead className="min-w-[200px]">{t("common:labels.debt")}</TableHead>
                                    <TableHead className="text-center">{t("paymentPlan:debtDetail.reminder")}</TableHead>
                                    <TableHead className="text-center">{t("paymentPlan:debtDetail.dayOff")}</TableHead>
                                    <TableHead className="text-center">{t("paymentPlan:debtDetail.overdue")}</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {displayedDebtTiles
                                    .filter((debt) => debt.balance > 0)
                                    .map((debt) => (
                                      <TableRow key={debt.id}>
                                        <TableCell className="font-medium">{debt.name}</TableCell>
                                        <TableCell className="text-center">
                                          <Checkbox
                                            checked={debtNotifications[debt.id]?.email.reminder ?? false}
                                            onCheckedChange={(checked) => {
                                              setDebtNotifications((prev) => ({
                                                ...prev,
                                                [debt.id]: {
                                                  ...prev[debt.id],
                                                  email: {
                                                    ...prev[debt.id]?.email,
                                                    reminder: checked === true,
                                                  },
                                                },
                                              }));
                                            }}
                                            className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                                          />
                                        </TableCell>
                                        <TableCell className="text-center">
                                          <Checkbox
                                            checked={debtNotifications[debt.id]?.email.dayOff ?? false}
                                            onCheckedChange={(checked) => {
                                              setDebtNotifications((prev) => ({
                                                ...prev,
                                                [debt.id]: {
                                                  ...prev[debt.id],
                                                  email: {
                                                    ...prev[debt.id]?.email,
                                                    dayOff: checked === true,
                                                  },
                                                },
                                              }));
                                            }}
                                            className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                                          />
                                        </TableCell>
                                        <TableCell className="text-center">
                                          <Checkbox
                                            checked={debtNotifications[debt.id]?.email.overdue ?? false}
                                            onCheckedChange={(checked) => {
                                              setDebtNotifications((prev) => ({
                                                ...prev,
                                                [debt.id]: {
                                                  ...prev[debt.id],
                                                  email: {
                                                    ...prev[debt.id]?.email,
                                                    overdue: checked === true,
                                                  },
                                                },
                                              }));
                                            }}
                                            className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                                          />
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                </TableBody>
                              </Table>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* SMS Section */}
                      <Card className="border-rose-200 dark:border-rose-900/50">
                        <CardHeader className="bg-gradient-to-r from-rose-50/50 to-red-50/50 dark:from-rose-950/20 dark:to-red-950/10">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-900/30">
                              <MessageSquare className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                            </div>
                            <CardTitle className="text-foreground">{t("paymentPlan:notifications.smsTitle")}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <CheckCircle2 className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                                <div>
                                  <Label htmlFor="sms-monthly" className="font-medium text-foreground cursor-pointer">
                                    {t("paymentPlan:notifications.monthlySummary")}
                                  </Label>
                                  <p className="text-sm text-muted-foreground">{t("paymentPlan:notifications.monthlySummaryDescription")}</p>
                                </div>
                              </div>
                              <Checkbox
                                id="sms-monthly"
                                checked={smsMonthlySummary}
                                onCheckedChange={(checked) => setSmsMonthlySummary(checked === true)}
                                className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                              />
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <Zap className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                                <div>
                                  <Label htmlFor="sms-autopay" className="font-medium text-foreground cursor-pointer">
                                    {t("paymentPlan:notifications.autopay")}
                                  </Label>
                                  <p className="text-sm text-muted-foreground">{t("paymentPlan:notifications.autopayDescription")}</p>
                                </div>
                              </div>
                              <Checkbox
                                id="sms-autopay"
                                checked={smsAutopay}
                                onCheckedChange={(checked) => setSmsAutopay(checked === true)}
                                className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                              />
                            </div>
                          </div>

                          {/* Debts Matrix - SMS */}
                          <div className="pt-4 border-t border-border">
                            <h4 className="font-semibold text-foreground mb-4">{t("paymentPlan:notifications.debtNotifications")}</h4>
                            <div className="overflow-x-auto">
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead className="min-w-[200px]">{t("common:labels.debt")}</TableHead>
                                    <TableHead className="text-center">{t("paymentPlan:debtDetail.reminder")}</TableHead>
                                    <TableHead className="text-center">{t("paymentPlan:debtDetail.dayOff")}</TableHead>
                                    <TableHead className="text-center">{t("paymentPlan:debtDetail.overdue")}</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {displayedDebtTiles
                                    .filter((debt) => debt.balance > 0)
                                    .map((debt) => (
                                      <TableRow key={debt.id}>
                                        <TableCell className="font-medium">{debt.name}</TableCell>
                                        <TableCell className="text-center">
                                          <Checkbox
                                            checked={debtNotifications[debt.id]?.sms.reminder ?? false}
                                            onCheckedChange={(checked) => {
                                              setDebtNotifications((prev) => ({
                                                ...prev,
                                                [debt.id]: {
                                                  ...prev[debt.id],
                                                  sms: {
                                                    ...prev[debt.id]?.sms,
                                                    reminder: checked === true,
                                                  },
                                                },
                                              }));
                                            }}
                                            className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                                          />
                                        </TableCell>
                                        <TableCell className="text-center">
                                          <Checkbox
                                            checked={debtNotifications[debt.id]?.sms.dayOff ?? false}
                                            onCheckedChange={(checked) => {
                                              setDebtNotifications((prev) => ({
                                                ...prev,
                                                [debt.id]: {
                                                  ...prev[debt.id],
                                                  sms: {
                                                    ...prev[debt.id]?.sms,
                                                    dayOff: checked === true,
                                                  },
                                                },
                                              }));
                                            }}
                                            className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                                          />
                                        </TableCell>
                                        <TableCell className="text-center">
                                          <Checkbox
                                            checked={debtNotifications[debt.id]?.sms.overdue ?? false}
                                            onCheckedChange={(checked) => {
                                              setDebtNotifications((prev) => ({
                                                ...prev,
                                                [debt.id]: {
                                                  ...prev[debt.id],
                                                  sms: {
                                                    ...prev[debt.id]?.sms,
                                                    overdue: checked === true,
                                                  },
                                                },
                                              }));
                                            }}
                                            className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                                          />
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                </TableBody>
                              </Table>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Save Button */}
                      <div className="flex justify-end">
                        <Button
                          variant="hero"
                          className="gap-2 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700"
                          onClick={() => {
                            toast({
                              title: t("paymentPlan:notifications.settingsSaved"),
                              description: t("paymentPlan:notifications.settingsSavedDescription"),
                            });
                          }}
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          {t("paymentPlan:notifications.saveSettings")}
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </TabsContent>

            </Tabs>
          </>
        )}

        {/* Budget Edit Modal */}
        <Dialog
          open={budgetEditModalOpen}
          onOpenChange={(open) => {
            if (!open && isModalBudgetSaving) {
              return;
            }
            setBudgetEditModalOpen(open);
            if (!open) {
              resetBudgetEditModal();
            }
          }}
        >
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{t("paymentPlan:budgetModal.title")}</DialogTitle>
              <DialogDescription>{t("paymentPlan:budgetModal.description")}</DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              {/* Minimum Required */}
              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <p className="font-medium text-foreground mb-1">
                  {t("paymentPlan:budgetSetup.minimumRequired")}{" "}
                  {planDetailSummary ? (
                    <>
                      {formatCurrencyAmount(activeDebtsMinPaymentsSum, planDetailSummary.currency)}
                      {t("paymentPlan:budgetTarget.perMonth")}
                    </>
                  ) : (
                    "—"
                  )}
                </p>
                <p className="text-sm text-muted-foreground">{t("paymentPlan:budgetSetup.minimumDescription")}</p>
              </div>

              {/* Option #1 */}
              <button
                type="button"
                onClick={() => setSelectedModalBudgetOption(selectedModalBudgetOption === 1 ? null : 1)}
                className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                  selectedModalBudgetOption === 1
                    ? "bg-primary/10 border-primary/60 shadow-sm"
                    : "bg-primary/5 border-dashed border-primary/30 hover:bg-primary/10 hover:border-primary/50 hover:shadow-sm"
                }`}
              >
                <div className="p-2 rounded-lg bg-primary/20 shrink-0">
                  <Info className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-primary bg-primary/20 px-2 py-0.5 rounded">
                      {t("paymentPlan:budgetSetup.option1Label")}
                    </span>
                    <p className="font-semibold text-foreground">{t("paymentPlan:budgetSetup.option1Title")}</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t("paymentPlan:budgetSetup.option1Description")}
                  </p>
                </div>
              </button>

              {selectedModalBudgetOption === 1 && (
                <div className="flex items-center gap-4 pt-1">
                  <div className="relative flex-1 max-w-xs">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="modal-budget-input-option1"
                      type="text"
                      placeholder={formatBudgetInputAmount(activeDebtsMinPaymentsSum)}
                      value={modalBudget}
                      onChange={(e) => setModalBudget(e.target.value)}
                      onKeyDown={handleModalBudgetInputKeyDown}
                      disabled={isModalBudgetSaving}
                      className="pl-10 h-12 text-lg font-semibold"
                    />
                  </div>
                  <Button
                    variant="hero"
                    onClick={handleModalBudgetSave}
                    disabled={isModalBudgetSaving}
                    className="gap-2 h-12"
                  >
                    <Zap className="h-4 w-4" />
                    {isModalBudgetSaving ? t("common:actions.saving") : t("paymentPlan:budgetModal.setNewBudget")}
                  </Button>
                </div>
              )}

              {/* Option #2 */}
              <button
                type="button"
                onClick={() => setSelectedModalBudgetOption(selectedModalBudgetOption === 2 ? null : 2)}
                className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                  selectedModalBudgetOption === 2
                    ? "bg-primary/10 border-primary/60 shadow-sm"
                    : "bg-primary/5 border-dashed border-primary/30 hover:bg-primary/10 hover:border-primary/50 hover:shadow-sm"
                }`}
              >
                <div className="p-2 rounded-lg bg-primary/20 shrink-0">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-primary bg-primary/20 px-2 py-0.5 rounded">
                      {t("paymentPlan:budgetSetup.option2Label")}
                    </span>
                    <p className="font-semibold text-foreground">{t("paymentPlan:budgetSetup.option2Title")}</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t("paymentPlan:budgetSetup.option2Description")}
                  </p>
                </div>
              </button>

              {selectedModalBudgetOption === 2 && (
                <div className="space-y-3 pt-1">
                  <div className="flex items-end gap-3">
                    <div className="flex flex-1 max-w-xs gap-2">
                      <div className="flex flex-col gap-1.5 flex-1">
                        <Label htmlFor="modal-month-select" className="text-xs font-medium text-foreground">
                          {t("paymentPlan:budgetTarget.monthLabel")}
                        </Label>
                        <Select value={modalSelectedMonth} onValueChange={setModalSelectedMonth}>
                          <SelectTrigger
                            id="modal-month-select"
                            className="h-9 w-full !border-primary/30 focus:!ring-primary focus:!ring-2"
                          >
                            <SelectValue placeholder={t("paymentPlan:budgetTarget.selectMonth")}>
                              {modalSelectedMonth && (
                                <span className="font-medium">{modalSelectedMonth.slice(0, 3)}</span>
                              )}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            {localizedMonthNames.map((month, index) => {
                              const today = new Date();
                              const firstOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
                              const monthDate = new Date(
                                modalSelectedYear ? parseInt(modalSelectedYear) : today.getFullYear(),
                                index,
                                1,
                              );
                              const isDisabled = !modalSelectedYear ? false : monthDate < firstOfCurrentMonth;

                              return (
                                <SelectItem
                                  key={month}
                                  value={month}
                                  disabled={isDisabled}
                                  className={isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                                >
                                  <div className="flex items-center justify-between w-full">
                                    <span>{month}</span>
                                    {isDisabled && (
                                      <span className="text-xs text-muted-foreground ml-2">
                                        {t("paymentPlan:budgetSetup.pastMonth")}
                                      </span>
                                    )}
                                  </div>
                                </SelectItem>
                              );
                            })}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex flex-col gap-1.5 flex-1">
                        <Label htmlFor="modal-year-select" className="text-xs font-medium text-foreground">
                          {t("paymentPlan:budgetTarget.yearLabel")}
                        </Label>
                        <Select value={modalSelectedYear} onValueChange={setModalSelectedYear}>
                          <SelectTrigger
                            id="modal-year-select"
                            className="h-9 w-full !border-primary/30 focus:!ring-primary focus:!ring-2"
                          >
                            <SelectValue placeholder={t("paymentPlan:budgetTarget.selectYear")} />
                          </SelectTrigger>
                          <SelectContent className="max-h-[300px]">
                            {years.map((year) => {
                              const isCurrentYear = year === currentYear;
                              return (
                                <SelectItem key={year} value={year.toString()} className="cursor-pointer">
                                  <div className="flex items-center gap-2">
                                    <span>{year}</span>
                                    {isCurrentYear && (
                                      <span className="text-xs px-1.5 py-0.5 rounded bg-primary/20 text-primary font-medium">
                                        {t("paymentPlan:budgetSetup.thisYear")}
                                      </span>
                                    )}
                                  </div>
                                </SelectItem>
                              );
                            })}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      className="h-9 gap-2"
                      disabled={
                        modalCalculatingBudgetForTarget ||
                        !modalSelectedMonth ||
                        !modalSelectedYear ||
                        !isModalDateValid
                      }
                      onClick={() => {
                        if (modalSelectedMonth && modalSelectedYear && isModalDateValid) {
                          void handleCalculateBudgetForTarget(modalSelectedMonth, modalSelectedYear, "modal");
                        } else {
                          toast({
                            title: t("paymentPlan:toasts.selectDate"),
                            description: t("paymentPlan:budgetTarget.selectDateFuture"),
                            variant: "destructive",
                          });
                        }
                      }}
                    >
                      {modalCalculatingBudgetForTarget ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Calculator className="h-4 w-4" />
                      )}
                      {t("paymentPlan:budgetTarget.calculateBudget")}
                    </Button>
                  </div>

                  {modalSelectedMonth && modalSelectedYear && isModalDateValid && displayModalMonthsUntilTarget !== null && (
                    <div className="p-3 rounded-lg bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground mb-0.5">{t("paymentPlan:budgetTarget.targetDate")}</p>
                          <p className="text-sm font-semibold text-foreground">
                            {modalSelectedMonth} {modalSelectedYear}
                          </p>
                        </div>
                        {displayModalMonthsUntilTarget > 0 && (
                          <div className="text-right">
                            <p className="text-xs text-muted-foreground mb-0.5">{t("paymentPlan:budgetTarget.timeframe")}</p>
                            <p className="text-sm font-semibold text-primary">
                              {displayModalMonthsUntilTarget === 1
                                ? t("paymentPlan:budgetTarget.oneMonth")
                                : t("paymentPlan:budgetTarget.monthsCount", { count: displayModalMonthsUntilTarget })}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {modalSelectedMonth && modalSelectedYear && !isModalDateValid && (
                    <div className="p-2.5 rounded-lg bg-red-50 border border-red-200">
                      <p className="text-xs text-red-700">{t("paymentPlan:budgetTarget.futureDateRequired")}</p>
                    </div>
                  )}

                  <BudgetForTargetFeedback
                    variant="primary"
                    loading={modalCalculatingBudgetForTarget}
                    notFeasible={modalBudgetForTargetNotFeasible}
                    calculatedBudget={modalCalculatedBudget}
                    projectedDebtFreeYearMonth={modalBudgetForTargetProjectedDate}
                    currency={planDetailSummary?.currency}
                    applyAction={
                      modalCalculatedBudget !== null && !modalBudgetForTargetNotFeasible
                        ? {
                            label: t("paymentPlan:budgetTarget.applyCalculatedBudget"),
                            loading: isModalBudgetSaving,
                            disabled: modalCalculatingBudgetForTarget,
                            onClick: handleApplyModalCalculatedBudget,
                          }
                        : undefined
                    }
                  />

                  <div className="flex items-center gap-4 pt-1">
                    <div className="relative flex-1 max-w-xs">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="modal-budget-input-option2"
                        type="text"
                        placeholder={formatBudgetInputAmount(activeDebtsMinPaymentsSum)}
                        value={modalBudget}
                        onChange={(e) => setModalBudget(e.target.value)}
                        onKeyDown={handleModalBudgetInputKeyDown}
                        disabled={isModalBudgetSaving}
                        className="pl-10 h-12 text-lg font-semibold"
                      />
                    </div>
                    <Button
                      variant="hero"
                      onClick={handleModalBudgetSave}
                      disabled={isModalBudgetSaving}
                      className="gap-2 h-12"
                    >
                      <Zap className="h-4 w-4" />
                      {isModalBudgetSaving ? t("common:actions.saving") : t("paymentPlan:budgetModal.setNewBudget")}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                disabled={isModalBudgetSaving}
                onClick={() => {
                  setBudgetEditModalOpen(false);
                  resetBudgetEditModal();
                }}
              >
                {t("common:actions.cancel")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Change Strategy Modal */}
        {planMethod && (
        <ChangeStrategyModal
          open={changeStrategyModalOpen}
          onOpenChange={setChangeStrategyModalOpen}
          currentMethod={planMethod}
          totalInterest={12450}
          payoffDate={debtFreeDate ? format(debtFreeDate, "MMM yyyy") : "Dec 2027"}
          onStrategyChange={(newMethod) => {
            console.log("Strategy changed to:", newMethod);
            // In real app, this would update the plan's method
          }}
        />
        )}

        {/* Merged Plan Sheet */}
        <Sheet open={mergedPlanSheetOpen} onOpenChange={handleCloseMergedPlanSheet}>
          <SheetContent
            side="right"
            className="!w-[90vw] !max-w-[90vw] p-0 overflow-hidden [&>button]:hidden sheet-ultra-wide"
          >
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="px-6 py-5 border-b border-border bg-gradient-to-r from-muted/50 to-background">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-foreground">{t("paymentPlan:tabs.mergedPlan")}</h2>
                      {planMethod && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-secondary/50 text-secondary-foreground mt-1">
                        {planMethodDisplayName(t, planMethod)}
                      </span>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleCloseMergedPlanSheet(false)}
                    className="rounded-full"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Filter Bar */}
              <div className="px-6 py-3 bg-background flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {(["1 year", "3 years", "5 years", "All"] as const).map((period) => (
                    <Button
                      key={period}
                      variant="ghost"
                      size="sm"
                      onClick={() => setMergedPlanTimeFilter(period)}
                      className={`text-sm ${mergedPlanTimeFilter === period ? "bg-accent text-accent-foreground" : "text-muted-foreground"}`}
                    >
                      {horizonLabel(t, period)}
                    </Button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    <Share2 className="h-4 w-4" />
                    {t("paymentPlan:debtPlan.share")}
                  </Button>
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    <Mail className="h-4 w-4" />
                    {t("paymentPlan:debtPlan.sendInEmail")}
                  </Button>
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    <FileText className="h-4 w-4" />
                    {t("paymentPlan:debtPlan.csv")}
                  </Button>
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    <Printer className="h-4 w-4" />
                    {t("paymentPlan:debtPlan.print")}
                  </Button>
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    <FileDown className="h-4 w-4" />
                    {t("paymentPlan:debtPlan.pdf")}
                  </Button>
                </div>
              </div>

              {/* Controls stay fixed; only the table area scrolls (vertical + horizontal) */}
              <div className="flex flex-1 min-h-0 w-full min-w-0 flex-col overflow-hidden px-6 pb-6 pt-4">
                <p className="shrink-0 text-muted-foreground mb-4">
                  {planMethod
                    ? t("paymentPlan:debtPlan.combinedSchedule", {
                        method: planMethodDisplayName(t, planMethod, "short"),
                      })
                    : t("paymentPlan:debtPlan.combinedScheduleGeneric")}
                </p>

                {tileCurrency != null && Number.isFinite(Number(id)) ? (
                  <MergedPlanTrackingTable
                    planId={Number(id)}
                    currency={tileCurrency}
                    isOpen={mergedPlanSheetOpen}
                    horizon={mergedPlanTimeFilter}
                  />
                ) : (
                  <div className="flex justify-center py-16">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  </div>
                )}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};

export default PaymentPlanDetail;
