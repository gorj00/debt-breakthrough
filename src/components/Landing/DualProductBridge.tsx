import { cn } from "@/lib/utils";
import { Sparkles, TrendingDown, Wallet } from "lucide-react";
import { useTranslation } from "react-i18next";

type DualProductBridgeProps = {
  variant?: "floating" | "ribbon";
  className?: string;
};

const DualProductBridge = ({ variant = "ribbon", className }: DualProductBridgeProps) => {
  const { t } = useTranslation("landing");
  const isFloating = variant === "floating";

  return (
    <div
      className={cn(
        "relative flex items-center justify-center",
        isFloating ? "px-2 py-2" : "w-full py-1",
        className,
      )}
      aria-label={t("dualProduct.bridgeAria")}
    >
      <div
        className={cn(
          "pointer-events-none absolute rounded-full blur-3xl",
          isFloating
            ? "h-28 w-52 bg-gradient-to-r from-budget-accent/28 via-violet-400/10 to-primary/28"
            : "h-24 w-full max-w-2xl bg-gradient-to-r from-budget-accent/20 via-transparent to-primary/20",
        )}
        aria-hidden
      />

      <div
        className={cn(
          "dual-bridge-card relative overflow-hidden bg-background/95 backdrop-blur-xl",
          isFloating
            ? "w-[min(100%,17rem)] rounded-[1.35rem] border p-1 shadow-[0_16px_55px_-16px_hsl(217_91%_48%/0.32)] sm:w-[18rem]"
            : "w-full max-w-2xl rounded-2xl border p-0.5 shadow-[0_16px_50px_-20px_hsl(220_13%_18%/0.28)]",
        )}
      >
        <div
          className={cn(
            "flex overflow-hidden bg-background/98",
            isFloating ? "flex-col rounded-[1.2rem]" : "flex-col rounded-[0.95rem] sm:flex-row sm:items-stretch sm:rounded-[0.9rem]",
          )}
        >
          <div
            className={cn(
              "flex items-center bg-gradient-to-br from-budget-accent/[0.09] to-transparent",
              isFloating
                ? "justify-center gap-2 border-b border-budget-accent/10 px-4 py-2.5"
                : "flex-1 items-center gap-2 justify-center border-b border-budget-accent/10 px-4 py-3.5 sm:border-b-0 sm:border-r sm:py-4",
            )}
          >
            <div
              className={cn(
                "flex items-center justify-center rounded-full bg-budget-accent/15 ring-1 ring-budget-accent/20",
                isFloating ? "h-7 w-7" : "h-9 w-9",
              )}
            >
              <Wallet className={cn("text-budget-accent", isFloating ? "h-3.5 w-3.5" : "h-4 w-4")} />
            </div>
            <span className={cn("font-semibold text-budget-accent", isFloating ? "text-xs" : "text-sm")}>
              {t("dualProduct.budgetLabel")}
            </span>
          </div>

          <div
            className={cn(
              "relative flex flex-col items-center justify-center text-center",
              isFloating ? "gap-0.5 px-5 py-4" : "gap-0.5 px-4 py-4 sm:px-6 sm:py-5",
            )}
          >
            <div className={cn("flex items-center gap-1.5", isFloating ? "mb-1" : "mb-1.5")}>
              <Sparkles className={cn("text-primary", isFloating ? "h-3.5 w-3.5" : "h-3.5 w-3.5")} />
              <span
                className={cn(
                  "font-bold uppercase tracking-[0.2em] text-muted-foreground",
                  isFloating ? "text-[9px]" : "text-[9px] sm:text-[10px]",
                )}
              >
                {t("dualProduct.bridgeKicker")}
              </span>
              <Sparkles className={cn("text-budget-accent", isFloating ? "h-3.5 w-3.5" : "h-3.5 w-3.5")} />
            </div>
            <p className={cn("font-bold leading-tight text-foreground", isFloating ? "text-lg lg:text-xl" : "text-lg sm:text-xl")}>
              {t("dualProduct.bridgeLine1")}
            </p>
            <p
              className={cn(
                "bg-gradient-to-r from-budget-accent via-indigo-500 to-primary bg-clip-text font-bold leading-tight text-transparent",
                isFloating ? "text-lg lg:text-xl" : "text-lg sm:text-xl",
              )}
            >
              {t("dualProduct.bridgeLine2")}
            </p>
            <p
              className={cn(
                "text-muted-foreground",
                isFloating ? "mt-1.5 text-[11px] leading-snug sm:text-xs" : "mt-1 text-xs sm:text-sm",
              )}
            >
              {t("dualProduct.bridgeSub")}
            </p>
          </div>

          <div
            className={cn(
              "flex items-center bg-gradient-to-bl from-primary/[0.09] to-transparent",
              isFloating
                ? "justify-center gap-2 border-t border-primary/10 px-4 py-2.5"
                : "flex-1 items-center gap-2 justify-center border-t border-primary/10 px-4 py-3.5 sm:border-l sm:border-t-0 sm:py-4",
            )}
          >
            <div
              className={cn(
                "flex items-center justify-center rounded-full bg-primary/15 ring-1 ring-primary/20",
                isFloating ? "h-7 w-7" : "h-9 w-9",
              )}
            >
              <TrendingDown className={cn("text-primary", isFloating ? "h-3.5 w-3.5" : "h-4 w-4")} />
            </div>
            <span className={cn("font-semibold text-primary", isFloating ? "text-xs" : "text-sm")}>
              {t("dualProduct.debtLabel")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DualProductBridge;
