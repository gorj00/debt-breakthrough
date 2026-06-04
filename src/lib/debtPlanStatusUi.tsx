import {
  CircleCheck,
  Clock,
  Plus,
  XCircle,
  Zap,
  CheckCircle2,
} from "lucide-react";
import i18n from "@/i18n";
import type { DebtPlanRowType, DebtPlanTrackingStatus } from "@/lib/debtPlan";

export function getDebtPlanStatusIcon(status: DebtPlanTrackingStatus) {
  switch (status) {
    case "paid-auto":
      return <Zap className="h-4 w-4" />;
    case "paid":
      return <CircleCheck className="h-4 w-4" />;
    case "extra":
      return <Plus className="h-4 w-4" />;
    case "missed":
      return <XCircle className="h-4 w-4" />;
    case "unpaid":
      return <Clock className="h-4 w-4" />;
    case "completed":
      return <CheckCircle2 className="h-4 w-4" />;
  }
}

export function getDebtPlanStatusStyles(status: DebtPlanTrackingStatus): string {
  switch (status) {
    case "paid-auto":
      return "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800/50";
    case "paid":
      return "bg-primary/10 text-primary border-primary/20 dark:bg-primary/20 dark:text-primary dark:border-primary/30";
    case "extra":
      return "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-300 dark:border-purple-800/50";
    case "missed":
      return "bg-red-100 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-300 dark:border-red-800/50";
    case "unpaid":
      return "bg-muted text-muted-foreground border-border";
    case "completed":
      return "bg-green-100 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-300 dark:border-green-800/50";
  }
}

export function getDebtPlanStatusLabel(status: DebtPlanTrackingStatus): string {
  switch (status) {
    case "paid-auto":
      return i18n.t("common:paymentStatus.paidAuto");
    case "paid":
      return i18n.t("common:paymentStatus.paid");
    case "extra":
      return i18n.t("common:paymentStatus.extra");
    case "missed":
      return i18n.t("common:paymentStatus.missed");
    case "unpaid":
      return i18n.t("common:paymentStatus.unpaid");
    case "completed":
      return i18n.t("common:paymentStatus.paidOff");
  }
}

export function getDebtPlanFillerRowClass(rowType: DebtPlanRowType): string {
  switch (rowType) {
    case "filler-extra":
      return "bg-purple-100/80 dark:bg-purple-900/30 border-purple-200 dark:border-purple-800/50";
    case "filler-missed":
      return "bg-red-100/80 dark:bg-red-900/30 border-red-200 dark:border-red-800/50";
    case "filler-plan-change":
      return "bg-muted dark:bg-muted/80 border-border";
    case "filler-default":
      return "bg-amber-100/80 dark:bg-amber-900/30 border-amber-200 dark:border-amber-800/50";
    default:
      return "bg-muted dark:bg-muted/80 border-border";
  }
}

export function getDebtPlanFillerTextClass(rowType: DebtPlanRowType): string {
  switch (rowType) {
    case "filler-extra":
      return "text-purple-700 dark:text-purple-300";
    case "filler-missed":
      return "text-red-700 dark:text-red-300";
    case "filler-plan-change":
      return "text-muted-foreground";
    case "filler-default":
      return "text-amber-800 dark:text-amber-200";
    default:
      return "text-muted-foreground";
  }
}
