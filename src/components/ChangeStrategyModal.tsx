import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { Snowflake, TrendingDown, Check, Sparkles, Lock, Calendar, DollarSign, ArrowRight, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChangeStrategyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentMethod: "snowball" | "avalanche" | "ai-dynamic";
  totalInterest: number;
  payoffDate: string;
  onStrategyChange?: (newMethod: "snowball" | "avalanche" | "ai-dynamic") => void;
}

type StrategyMethod = "snowball" | "avalanche" | "ai-dynamic";

function strategyI18nKey(method: StrategyMethod): string {
  if (method === "ai-dynamic") return "common:strategy.aiDynamic";
  if (method === "avalanche") return "common:strategy.avalanche";
  return "common:strategy.snowball";
}

export const ChangeStrategyModal: React.FC<ChangeStrategyModalProps> = ({
  open,
  onOpenChange,
  currentMethod,
  totalInterest,
  payoffDate,
  onStrategyChange,
}) => {
  const { t } = useTranslation(["modals", "common"]);
  const [selectedMethod, setSelectedMethod] = useState<StrategyMethod | null>(null);

  const strategyComparison = {
    snowball: {
      totalInterest: currentMethod === "snowball" ? totalInterest : totalInterest * 1.08,
      payoffDate: currentMethod === "snowball" ? payoffDate : "Aug 2027",
    },
    avalanche: {
      totalInterest: currentMethod === "avalanche" ? totalInterest : totalInterest * 0.92,
      payoffDate: currentMethod === "avalanche" ? payoffDate : "Jun 2027",
    },
    "ai-dynamic": {
      totalInterest: totalInterest * 0.85,
      payoffDate: "Apr 2027",
    },
  };

  const methods = useMemo(
    () => [
      {
        value: "snowball" as const,
        labelKey: "modals:changeStrategy.snowballLabel",
        icon: Snowflake,
        descriptionKey: "modals:changeStrategy.snowballDescription",
        gradient: "from-blue-500/10 to-cyan-500/10",
        borderActive: "border-blue-500",
        iconColor: "text-blue-500",
        bgColor: "bg-blue-500",
        pros: [
          t("modals:changeStrategy.pros.quickWins"),
          t("modals:changeStrategy.pros.simple"),
        ],
        cons: [t("modals:changeStrategy.cons.moreInterest")],
        disabled: false,
      },
      {
        value: "avalanche" as const,
        labelKey: "modals:changeStrategy.avalancheLabel",
        icon: TrendingDown,
        descriptionKey: "modals:changeStrategy.avalancheDescription",
        gradient: "from-emerald-500/10 to-teal-500/10",
        borderActive: "border-emerald-500",
        iconColor: "text-emerald-500",
        bgColor: "bg-emerald-500",
        pros: [
          t("modals:changeStrategy.pros.savesInterest"),
          t("modals:changeStrategy.pros.mathematicallyOptimal"),
        ],
        cons: [t("modals:changeStrategy.cons.slowerResults")],
        disabled: false,
      },
      {
        value: "ai-dynamic" as const,
        labelKey: "modals:changeStrategy.aiDynamicLabel",
        icon: Sparkles,
        descriptionKey: "modals:changeStrategy.aiDynamicDescription",
        gradient: "",
        borderActive: "border-violet-500",
        iconColor: "text-violet-500",
        bgColor: "bg-violet-500",
        pros: [
          t("modals:changeStrategy.pros.outperforms"),
          t("modals:changeStrategy.pros.adapts"),
        ],
        cons: [] as string[],
        disabled: true,
      },
    ],
    [t],
  );

  const availableMethods = methods.filter((m) => m.value !== currentMethod);

  const handleConfirm = () => {
    if (!selectedMethod) return;

    toast({
      title: t("modals:changeStrategy.toastTitle"),
      description: t("modals:changeStrategy.toastDescription", {
        strategy: t(strategyI18nKey(selectedMethod)),
      }),
    });
    onStrategyChange?.(selectedMethod);
    onOpenChange(false);
    setSelectedMethod(null);
  };

  const handleClose = () => {
    onOpenChange(false);
    setSelectedMethod(null);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const currentMethodLabel = t(strategyI18nKey(currentMethod));

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">{t("modals:changeStrategy.title")}</DialogTitle>
          <DialogDescription>{t("modals:changeStrategy.description")}</DialogDescription>
        </DialogHeader>

        <div className="p-4 rounded-xl bg-muted/50 border border-border/50 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Info className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">
              {t("modals:changeStrategy.currentStrategy", { strategy: currentMethodLabel })}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-background">
                <DollarSign className="h-4 w-4 text-amber-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{t("modals:changeStrategy.totalInterest")}</p>
                <p className="text-lg font-bold text-foreground">{formatCurrency(totalInterest)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-background">
                <Calendar className="h-4 w-4 text-blue-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{t("modals:changeStrategy.payoffDate")}</p>
                <p className="text-lg font-bold text-foreground">{payoffDate}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium text-foreground">{t("modals:changeStrategy.switchTo")}</p>
          <TooltipProvider delayDuration={0}>
            {availableMethods.map((method) => {
              const isSelected = selectedMethod === method.value;
              const Icon = method.icon;
              const comparison = strategyComparison[method.value];
              const interestDiff = comparison.totalInterest - totalInterest;
              const savesInterest = interestDiff < 0;

              const cardContent = (
                <div
                  className={cn(
                    "relative flex flex-col p-4 rounded-xl border-2 transition-all duration-200 text-left",
                    method.disabled
                      ? "opacity-70 cursor-not-allowed bg-muted/50 border-muted-foreground/20"
                      : "hover:shadow-md hover:scale-[1.01] cursor-pointer",
                    !method.disabled && `bg-gradient-to-br ${method.gradient}`,
                    !method.disabled && isSelected
                      ? `${method.borderActive} shadow-md`
                      : !method.disabled && "border-border/50 hover:border-border"
                  )}
                >
                  {method.disabled && (
                    <Badge className="absolute top-3 right-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white border-0 gap-1">
                      <Lock className="h-3 w-3" />
                      {t("common:actions.pro")}
                    </Badge>
                  )}

                  {!method.disabled && (
                    <div
                      className={cn(
                        "absolute top-3 right-3 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all",
                        isSelected ? `${method.borderActive} bg-background` : "border-muted-foreground/30"
                      )}
                    >
                      {isSelected && <Check className={cn("h-3 w-3", method.iconColor)} />}
                    </div>
                  )}

                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "flex-shrink-0 p-2.5 rounded-lg bg-background/80 backdrop-blur-sm",
                        !method.disabled && isSelected && "ring-2 ring-offset-2 ring-offset-transparent",
                        !method.disabled && isSelected && method.borderActive.replace("border-", "ring-")
                      )}
                    >
                      <Icon className={cn("h-5 w-5", method.iconColor)} />
                    </div>

                    <div className="flex-1 pr-8">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-foreground">{t(method.labelKey)}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{t(method.descriptionKey)}</p>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-border/50 grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-3.5 w-3.5 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">{t("modals:changeStrategy.totalInterest")}</p>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-semibold">{formatCurrency(comparison.totalInterest)}</span>
                          {!method.disabled && (
                            <span className={cn("text-xs font-medium", savesInterest ? "text-emerald-500" : "text-amber-500")}>
                              {savesInterest ? `−${formatCurrency(Math.abs(interestDiff))}` : `+${formatCurrency(interestDiff)}`}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">{t("modals:changeStrategy.payoffDate")}</p>
                        <span className="text-sm font-semibold">{comparison.payoffDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                    {method.pros.map((pro, i) => (
                      <span key={i} className={method.disabled ? "text-muted-foreground" : "text-emerald-600"}>
                        + {pro}
                      </span>
                    ))}
                    {method.cons.map((con, i) => (
                      <span key={i} className="text-amber-600">
                        − {con}
                      </span>
                    ))}
                  </div>
                </div>
              );

              if (method.disabled) {
                return (
                  <Tooltip key={method.value}>
                    <TooltipTrigger asChild>
                      <div>{cardContent}</div>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="max-w-[200px]">
                      <p>{t("modals:changeStrategy.proTooltip")}</p>
                    </TooltipContent>
                  </Tooltip>
                );
              }

              return (
                <button key={method.value} type="button" className="w-full" onClick={() => setSelectedMethod(method.value)}>
                  {cardContent}
                </button>
              );
            })}
          </TooltipProvider>
        </div>

        <DialogFooter className="gap-2 sm:gap-0 mt-4">
          <Button type="button" variant="outline" onClick={handleClose}>
            {t("common:actions.cancel")}
          </Button>
          <Button
            type="button"
            variant="hero"
            disabled={!selectedMethod}
            onClick={handleConfirm}
            className="gap-2"
          >
            {t("modals:changeStrategy.confirm")}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
