import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { CheckCircle2, Snowflake, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StrategyConfirmationProps {
  strategy: "snowball" | "avalanche";
  reason: string;
  onContinue: () => void;
}

export const StrategyConfirmation: React.FC<StrategyConfirmationProps> = ({
  strategy,
  reason,
  onContinue,
}) => {
  const { t } = useTranslation(["modals", "common"]);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const isSnowball = strategy === "snowball";
  const Icon = isSnowball ? Snowflake : TrendingDown;
  const label = t(isSnowball ? "common:strategy.snowball" : "common:strategy.avalanche");
  const color = isSnowball ? "text-blue-500" : "text-emerald-500";
  const borderColor = isSnowball ? "border-blue-500/30" : "border-emerald-500/30";
  const bgGradient = isSnowball ? "from-blue-500/10 to-cyan-500/5" : "from-emerald-500/10 to-teal-500/5";
  const ringColor = isSnowball ? "ring-blue-500/20" : "ring-emerald-500/20";

  return (
    <div
      className={cn(
        "flex flex-col items-center text-center px-4 py-8 min-h-[340px] justify-center transition-all duration-500",
        show ? "opacity-100 scale-100" : "opacity-0 scale-95",
      )}
    >
      <div
        className={cn(
          "relative mb-6 rounded-full p-4 ring-4 bg-gradient-to-br",
          bgGradient,
          ringColor,
        )}
      >
        <CheckCircle2 className={cn("h-12 w-12", color)} />
        <div className={cn("absolute -bottom-1 -right-1 rounded-full p-1.5 bg-background border-2", borderColor)}>
          <Icon className={cn("h-4 w-4", color)} />
        </div>
      </div>

      <h3 className="text-2xl font-bold text-foreground mb-2">
        {t("modals:strategyConfirmation.matchTitle", { strategy: label })}
      </h3>

      <p className="text-muted-foreground leading-relaxed max-w-sm mb-8">{reason}</p>

      <Button variant="hero" size="lg" onClick={onContinue} className="gap-2">
        {t("modals:strategyConfirmation.continueWith", { strategy: label })}
      </Button>
    </div>
  );
};
