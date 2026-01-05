import React from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface Debt {
  id: string;
  name: string;
  balance: number;
  originalBalance: number;
  interestRate: number;
  status?: "behind" | "paid" | "current";
}

interface StrategyVisualizationProps {
  method: "snowball" | "avalanche" | "ai-dynamic";
  debts: Debt[];
}

interface StepData {
  index: number;
  targeting: string | null;
  absorbed: string[];
  isInit: boolean;
  isActive: boolean;
}

const StrategyVisualization: React.FC<StrategyVisualizationProps> = ({ method, debts }) => {
  if (method === "ai-dynamic") return null;
  
  const isSnowball = method === "snowball";
  
  // Sort debts: snowball (smallest to largest), avalanche (highest interest to lowest)
  const sortedDebts = [...debts].sort((a, b) => {
    return isSnowball ? a.balance - b.balance : b.interestRate - a.interestRate;
  });

  const firstUnpaidIndex = sortedDebts.findIndex(d => d.balance > 0);
  const unpaidDebts = sortedDebts.filter(d => d.balance > 0);

  // Generate step data: init + N debts
  const steps: StepData[] = [];
  
  // Init step
  steps.push({
    index: 0,
    targeting: unpaidDebts[0]?.name || null,
    absorbed: [],
    isInit: true,
    isActive: unpaidDebts.length > 0,
  });

  // Add step for each debt
  sortedDebts.forEach((debt, idx) => {
    const isPaid = debt.balance === 0;
    const paidBefore = sortedDebts.slice(0, idx + 1).filter(d => d.balance === 0).map(d => d.name);
    const nextUnpaid = sortedDebts.slice(idx + 1).find(d => d.balance > 0);
    
    steps.push({
      index: idx + 1,
      targeting: isPaid ? null : (idx === firstUnpaidIndex ? debt.name : nextUnpaid?.name || null),
      absorbed: paidBefore,
      isInit: false,
      isActive: isPaid || idx === firstUnpaidIndex,
    });
  });

  // Theme colors based on method
  const colors = isSnowball 
    ? {
        bg: "bg-blue-100 dark:bg-blue-900/30",
        bgActive: "bg-blue-500 dark:bg-blue-500",
        text: "text-blue-600 dark:text-blue-400",
        textActive: "text-white dark:text-white",
        border: "border-blue-200 dark:border-blue-800",
        line: "bg-blue-200 dark:bg-blue-800",
        lineActive: "bg-blue-400 dark:bg-blue-500",
      }
    : {
        bg: "bg-purple-100 dark:bg-purple-900/30",
        bgActive: "bg-purple-500 dark:bg-purple-500",
        text: "text-purple-600 dark:text-purple-400",
        textActive: "text-white dark:text-white",
        border: "border-purple-200 dark:border-purple-800",
        line: "bg-purple-200 dark:bg-purple-800",
        lineActive: "bg-purple-400 dark:bg-purple-500",
      };

  const label = isSnowball ? "Snowball" : "Avalanche";

  return (
    <TooltipProvider delayDuration={100}>
      <div className="flex items-center gap-1 py-2">
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div 
                  className={`
                    flex items-center justify-center rounded-full cursor-pointer
                    transition-all duration-200 ease-out
                    ${step.isActive 
                      ? step.isInit 
                        ? `${colors.bgActive} ${colors.textActive} shadow-sm`
                        : `${colors.bg} ${colors.text} ring-2 ring-offset-1 ring-offset-background ${isSnowball ? 'ring-blue-400 dark:ring-blue-500' : 'ring-purple-400 dark:ring-purple-500'}`
                      : `${colors.bg} ${colors.text} opacity-40`
                    }
                  `}
                  style={{
                    width: step.isInit ? '28px' : `${24 + step.index * 3}px`,
                    height: step.isInit ? '28px' : `${24 + step.index * 3}px`,
                    minWidth: step.isInit ? '28px' : `${24 + step.index * 3}px`,
                    minHeight: step.isInit ? '28px' : `${24 + step.index * 3}px`,
                    fontSize: `${10 + Math.min(step.index, 3)}px`,
                  }}
                >
                  <span className="font-semibold">
                    {step.isInit ? "→" : step.index}
                  </span>
                </div>
              </TooltipTrigger>
              <TooltipContent 
                side="top" 
                className="max-w-[220px] p-3"
              >
                <div className="space-y-2">
                  <p className={`text-xs font-semibold ${colors.text}`}>
                    {step.isInit ? `Initial ${label}` : `${label} #${step.index}`}
                  </p>
                  
                  {step.isInit && (
                    <p className="text-xs text-muted-foreground">
                      {isSnowball 
                        ? "Extra payments start here and roll forward as debts are paid."
                        : "Targets highest interest first, building momentum."}
                    </p>
                  )}
                  
                  {step.targeting && (
                    <div className="pt-1.5 border-t border-border">
                      <p className="text-[10px] uppercase tracking-wide text-muted-foreground mb-0.5">Targeting</p>
                      <p className="text-xs font-medium text-foreground">{step.targeting}</p>
                    </div>
                  )}
                  
                  {step.absorbed.length > 0 && (
                    <div className="pt-1.5 border-t border-border">
                      <p className="text-[10px] uppercase tracking-wide text-muted-foreground mb-1">
                        In {label}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {step.absorbed.map((name, i) => (
                          <span 
                            key={i} 
                            className={`text-[10px] px-1.5 py-0.5 rounded-full ${colors.bg} ${colors.text} font-medium`}
                          >
                            {name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {!step.isActive && !step.isInit && (
                    <p className="text-[10px] text-muted-foreground italic">
                      Not yet reached
                    </p>
                  )}
                </div>
              </TooltipContent>
            </Tooltip>
            
            {/* Connector line */}
            {idx < steps.length - 1 && (
              <div 
                className={`h-[2px] flex-shrink-0 transition-colors duration-200 ${
                  step.isActive && steps[idx + 1]?.isActive 
                    ? colors.lineActive 
                    : colors.line
                }`}
                style={{ width: '6px' }}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </TooltipProvider>
  );
};

export default StrategyVisualization;
