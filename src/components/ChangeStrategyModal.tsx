import React, { useState } from "react";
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

export const ChangeStrategyModal: React.FC<ChangeStrategyModalProps> = ({
  open,
  onOpenChange,
  currentMethod,
  totalInterest,
  payoffDate,
  onStrategyChange,
}) => {
  const [selectedMethod, setSelectedMethod] = useState<"snowball" | "avalanche" | "ai-dynamic" | null>(null);

  // Mock data for comparison - in real app this would be calculated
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

  const methods = [
    {
      value: "snowball" as const,
      label: "Snowball Strategy",
      icon: Snowflake,
      description: "Pay off smallest debts first for quick wins and motivation.",
      gradient: "from-blue-500/10 to-cyan-500/10",
      borderActive: "border-blue-500",
      iconColor: "text-blue-500",
      bgColor: "bg-blue-500",
      pros: ["Quick wins boost motivation", "Simple to follow"],
      cons: ["May pay more interest"],
      disabled: false,
    },
    {
      value: "avalanche" as const,
      label: "Avalanche Strategy",
      icon: TrendingDown,
      description: "Pay off highest interest debts first to save the most money.",
      gradient: "from-emerald-500/10 to-teal-500/10",
      borderActive: "border-emerald-500",
      iconColor: "text-emerald-500",
      bgColor: "bg-emerald-500",
      pros: ["Saves more in interest", "Mathematically optimal"],
      cons: ["Results take longer to see"],
      disabled: false,
    },
    {
      value: "ai-dynamic" as const,
      label: "AI Dynamic Strategy",
      icon: Sparkles,
      description: "AI analyzes your situation and dynamically adjusts strategy.",
      gradient: "",
      borderActive: "border-violet-500",
      iconColor: "text-violet-500",
      bgColor: "bg-violet-500",
      pros: ["Outperforms traditional methods", "Adapts to your situation"],
      cons: [],
      disabled: true,
    },
  ];

  // Filter out current method
  const availableMethods = methods.filter((m) => m.value !== currentMethod);

  const handleConfirm = () => {
    if (!selectedMethod) return;
    
    toast({
      title: "Strategy Changed",
      description: `Your plan now uses the ${selectedMethod === "ai-dynamic" ? "AI Dynamic" : selectedMethod.charAt(0).toUpperCase() + selectedMethod.slice(1)} strategy.`,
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

  const currentMethodLabel = currentMethod === "snowball" ? "Snowball" : currentMethod === "avalanche" ? "Avalanche" : "AI Dynamic";

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">Change Strategy</DialogTitle>
          <DialogDescription>
            Switch to a different payoff strategy. Your payment schedule will be recalculated.
          </DialogDescription>
        </DialogHeader>

        {/* Current Strategy Info */}
        <div className="p-4 rounded-xl bg-muted/50 border border-border/50 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Info className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">Current Strategy: {currentMethodLabel}</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-background">
                <DollarSign className="h-4 w-4 text-amber-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Interest</p>
                <p className="text-lg font-bold text-foreground">{formatCurrency(totalInterest)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-background">
                <Calendar className="h-4 w-4 text-blue-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Payoff Date</p>
                <p className="text-lg font-bold text-foreground">{payoffDate}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Strategy Options */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-foreground">Switch to:</p>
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
                  {/* PRO badge for disabled */}
                  {method.disabled && (
                    <Badge className="absolute top-3 right-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white border-0 gap-1">
                      <Lock className="h-3 w-3" />
                      PRO
                    </Badge>
                  )}

                  {/* Selection indicator for enabled options */}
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
                    {/* Icon */}
                    <div
                      className={cn(
                        "flex-shrink-0 p-2.5 rounded-lg bg-background/80 backdrop-blur-sm",
                        !method.disabled && isSelected && "ring-2 ring-offset-2 ring-offset-transparent",
                        !method.disabled && isSelected && method.borderActive.replace("border-", "ring-")
                      )}
                    >
                      <Icon className={cn("h-5 w-5", method.iconColor)} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 pr-8">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-foreground">{method.label}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{method.description}</p>
                    </div>
                  </div>

                  {/* Comparison Stats */}
                  <div className="mt-3 pt-3 border-t border-border/50 grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-3.5 w-3.5 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Total Interest</p>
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
                        <p className="text-xs text-muted-foreground">Payoff Date</p>
                        <span className="text-sm font-semibold">{comparison.payoffDate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Pros */}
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
                      <p>Upgrade to Pro to unlock AI-powered dynamic debt optimization</p>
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
            Cancel
          </Button>
          <Button
            type="button"
            variant="hero"
            disabled={!selectedMethod}
            onClick={handleConfirm}
            className="gap-2"
          >
            Change Strategy
            <ArrowRight className="h-4 w-4" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
