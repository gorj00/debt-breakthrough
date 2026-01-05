import React from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Snowflake, Mountain, Target, TrendingDown } from "lucide-react";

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

  // Calculate consistent size increments
  const baseSize = 12;
  const increment = 4;
  const getSize = (index: number) => baseSize + (index * increment);

  const label = isSnowball ? "Snowball" : "Avalanche";

  return (
    <TooltipProvider delayDuration={100}>
      <div className="flex items-center gap-3 py-2">
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div 
                  className={`
                    rounded-full cursor-pointer transition-all duration-200
                    ${step.isActive 
                      ? isSnowball
                        ? 'bg-blue-400/80 dark:bg-blue-500/70'
                        : 'bg-purple-400/80 dark:bg-purple-500/70'
                      : isSnowball
                        ? 'bg-blue-200/50 dark:bg-blue-800/30'
                        : 'bg-purple-200/50 dark:bg-purple-800/30'
                    }
                  `}
                  style={{
                    width: `${getSize(step.index)}px`,
                    height: `${getSize(step.index)}px`,
                  }}
                />
              </TooltipTrigger>
              <TooltipContent 
                side="top" 
                className="max-w-xs"
              >
                <div className="space-y-2">
                  {step.isInit ? (
                    <>
                      <div className="flex items-center gap-2 font-semibold text-sm">
                        {isSnowball ? (
                          <Snowflake className="h-3.5 w-3.5" />
                        ) : (
                          <Mountain className="h-3.5 w-3.5" />
                        )}
                        <span>Initial {label}</span>
                      </div>
                      <p className="text-xs opacity-80">
                        {isSnowball 
                          ? "Your starting point. Extra payments begin here and roll forward as debts are paid off."
                          : "Targets highest interest first. Extra payments crush costly debt, gaining momentum as you go."}
                      </p>
                    </>
                  ) : (
                    <div className="flex items-center gap-2 font-semibold text-sm">
                      {isSnowball ? (
                        <Target className="h-3.5 w-3.5" />
                      ) : (
                        <TrendingDown className="h-3.5 w-3.5" />
                      )}
                      <span>{label} #{step.index}</span>
                    </div>
                  )}
                  
                  {step.targeting && (
                    <div className="pt-1 border-t border-current/20">
                      <p className="text-xs opacity-70 mb-0.5">Currently targeting:</p>
                      <p className="text-sm font-medium">{step.targeting}</p>
                    </div>
                  )}
                  
                  {step.absorbed.length > 0 && (
                    <div className="pt-1 border-t border-current/20">
                      <p className="text-xs opacity-70 mb-1">
                        {isSnowball ? "Absorbed into snowball:" : "Conquered debts:"}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {step.absorbed.map((name, i) => (
                          <span 
                            key={i} 
                            className="text-xs px-1.5 py-0.5 rounded bg-current/10 font-medium"
                          >
                            {name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {!step.isActive && !step.isInit && (
                    <p className="text-xs opacity-60 italic">
                      Not yet reached
                    </p>
                  )}
                </div>
              </TooltipContent>
            </Tooltip>
          </React.Fragment>
        ))}
      </div>
    </TooltipProvider>
  );
};

export default StrategyVisualization;
