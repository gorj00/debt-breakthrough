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

interface SnowballData {
  index: number;
  targeting: string | null;
  inSnowball: string[];
  isInit: boolean;
  isActive: boolean;
  size: number; // 1-6 for visual sizing
}

interface AvalancheData {
  index: number;
  targeting: string | null;
  inAvalanche: string[];
  isInit: boolean;
  isActive: boolean;
  speed: number; // 1-6 for visual sizing based on interest rate impact
}

const StrategyVisualization: React.FC<StrategyVisualizationProps> = ({ method, debts }) => {
  if (method === "ai-dynamic") return null;
  
  // Sort debts for snowball (smallest to largest) or avalanche (highest interest to lowest)
  const sortedDebts = [...debts].sort((a, b) => {
    if (method === "snowball") {
      return a.balance - b.balance;
    } else {
      return b.interestRate - a.interestRate;
    }
  });

  // Find first unpaid debt index
  const firstUnpaidIndex = sortedDebts.findIndex(d => d.balance > 0);
  const paidDebts = sortedDebts.filter(d => d.balance === 0);
  const unpaidDebts = sortedDebts.filter(d => d.balance > 0);

  if (method === "snowball") {
    // Generate snowball data: N debts + 1 extra = N + 1 total snowballs
    const snowballs: SnowballData[] = [];
    
    // Map over all debts to create N snowballs
    sortedDebts.forEach((debt, idx) => {
      const isPaid = debt.balance === 0;
      const paidBefore = sortedDebts.slice(0, idx + 1).filter(d => d.balance === 0).map(d => d.name);
      const nextUnpaid = sortedDebts.slice(idx + 1).find(d => d.balance > 0);
      
      snowballs.push({
        index: idx + 1,
        targeting: isPaid ? null : (idx === firstUnpaidIndex ? debt.name : nextUnpaid?.name || null),
        inSnowball: paidBefore,
        isInit: false,
        isActive: isPaid || idx === firstUnpaidIndex,
        size: idx + 2, // Size starts at 2 (after init which is 1)
      });
    });
    
    // Add 1 extra snowball at the beginning (the init/first one)
    snowballs.unshift({
      index: 0,
      targeting: unpaidDebts[0]?.name || null,
      inSnowball: [],
      isInit: true,
      isActive: unpaidDebts.length > 0,
      size: 1,
    });

    // Find the last active snowball index
    const lastActiveIndex = snowballs.map((s, i) => s.isActive ? i : -1).filter(i => i !== -1).pop() ?? -1;

    return (
      <TooltipProvider delayDuration={100}>
        <div className="w-full py-6 flex justify-center overflow-visible">
          <div className="relative flex items-center overflow-visible">
            {snowballs.map((snowball, idx) => (
            <React.Fragment key={idx}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div 
                    className={`
                      relative cursor-pointer transition-all duration-300 ease-out flex-shrink-0 z-10
                      ${snowball.isActive 
                        ? 'opacity-100 scale-100' 
                        : 'opacity-80'
                      }
                    `}
                  >
                    {/* Strategy effect amount above last active snowball */}
                    {idx === lastActiveIndex && snowball.isActive && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap z-50">
                        <div className="px-2 py-[0.125rem] rounded-full bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/30 shadow-sm leading-none flex items-center justify-center">
                          <span className="text-xs font-medium text-blue-700 dark:text-blue-300 leading-none">
                            $384
                          </span>
                        </div>
                      </div>
                    )}
                    {/* Snowball Circle */}
                    <div 
                      className={`
                        relative rounded-full flex items-center justify-center
                        transition-all duration-300
                        ${snowball.isActive 
                          ? 'bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 dark:from-blue-800/60 dark:via-blue-700/50 dark:to-blue-600/40 shadow-lg shadow-blue-200/50 dark:shadow-blue-900/30 ring-2 ring-blue-300/50 dark:ring-blue-500/30 hover:ring-blue-400/60 hover:shadow-xl hover:shadow-blue-300/60 dark:hover:shadow-blue-800/40' 
                          : 'bg-slate-200 dark:bg-slate-700 border border-slate-300 dark:border-slate-600'
                        }
                      `}
                      style={{
                        width: `${snowball.isActive ? 16 + snowball.size * 6 : 20 + snowball.size * 6}px`,
                        height: `${snowball.isActive ? 16 + snowball.size * 6 : 20 + snowball.size * 6}px`,
                      }}
                    >
                    {/* Inner glow/texture for active snowballs */}
                    {snowball.isActive && (
                      <>
                        <div className="absolute inset-1 rounded-full bg-gradient-to-br from-white/60 to-transparent dark:from-white/20" />
                        <div className="absolute inset-0 rounded-full bg-gradient-to-t from-blue-400/20 to-transparent dark:from-blue-400/10" />
                      </>
                    )}
                    
                    {/* Snowflake icon for all snowballs */}
                    <Snowflake 
                      className={`
                        h-3 w-3 relative z-10
                        ${snowball.isActive 
                          ? 'text-blue-600 dark:text-blue-300' 
                          : 'text-slate-400 dark:text-slate-500'
                        }
                      `}
                    />
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent 
                side="bottom" 
                className="max-w-xs z-20 mt-2"
              >
                <div className="space-y-2">
                  {snowball.isInit ? (
                    <>
                      <div className="flex items-center gap-2 font-semibold text-sm">
                        <Snowflake className="h-3.5 w-3.5" />
                        <span>Initial Snowball</span>
                      </div>
                      <p className="text-xs opacity-80">
                        Your starting point. Extra payments begin here and roll forward as debts are paid off.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 font-semibold text-sm">
                        <Target className="h-3.5 w-3.5" />
                        <span>Snowball #{snowball.index}</span>
                      </div>
                    </>
                  )}
                  
                  {snowball.targeting && (
                    <div className="pt-1 border-t border-current/20">
                      <p className="text-xs opacity-70 mb-0.5">Currently targeting:</p>
                      <p className="text-sm font-medium">{snowball.targeting}</p>
                    </div>
                  )}
                  
                  {snowball.inSnowball.length > 0 && (
                    <div className="pt-1 border-t border-current/20">
                      <p className="text-xs opacity-70 mb-1">Absorbed into snowball:</p>
                      <div className="flex flex-wrap gap-1">
                        {snowball.inSnowball.map((name, i) => (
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
                  
                  {!snowball.isActive && !snowball.isInit && (
                    <p className="text-xs opacity-60 italic">
                      Not yet reached
                    </p>
                  )}
                </div>
              </TooltipContent>
            </Tooltip>
            {/* Connecting line after each ball (except last) */}
            {idx < snowballs.length - 1 && (
              <div 
                className={`
                  flex-1 transition-all duration-300 self-center relative rounded-full
                  ${snowball.isActive && snowballs[idx + 1]?.isActive
                    ? 'bg-gradient-to-r from-blue-200/60 via-blue-300/70 to-blue-200/60 dark:from-blue-400/30 dark:via-blue-500/40 dark:to-blue-400/30 h-0.5'
                    : 'bg-slate-300 dark:bg-slate-600 h-0.5'
                  }
                `}
                style={{ minWidth: '3rem', margin: '0 1.5rem' }}
              >
              </div>
            )}
            </React.Fragment>
          ))}
          </div>
        </div>
      </TooltipProvider>
    );
  }

  // Avalanche visualization - cascading wave design
  const avalanches: AvalancheData[] = [];
  const numDebts = sortedDebts.length;
  
  // Init avalanche (always first, always active if there are unpaid debts)
  avalanches.push({
    index: 0,
    targeting: unpaidDebts[0]?.name || null,
    inAvalanche: [],
    isInit: true,
    isActive: unpaidDebts.length > 0,
    speed: 1,
  });

  // Add avalanche for each debt (N debts = N avalanches)
  for (let idx = 0; idx < numDebts; idx++) {
    const debt = sortedDebts[idx];
    const isPaid = debt.balance === 0;
    const paidBefore = sortedDebts.slice(0, idx + 1).filter(d => d.balance === 0).map(d => d.name);
    const nextUnpaid = sortedDebts.slice(idx + 1).find(d => d.balance > 0);
    
    avalanches.push({
      index: idx + 1,
      targeting: isPaid ? null : (idx === firstUnpaidIndex ? debt.name : nextUnpaid?.name || null),
      inAvalanche: paidBefore,
      isInit: false,
      isActive: isPaid || idx === firstUnpaidIndex,
      speed: idx + 2,
    });
  }

  // Find the last active avalanche index
  const lastActiveIndex = avalanches.map((a, i) => a.isActive ? i : -1).filter(i => i !== -1).pop() ?? -1;

  return (
    <TooltipProvider delayDuration={100}>
      <div className="w-full py-6 flex justify-center overflow-visible">
        <div className="relative flex items-end overflow-visible" style={{ minHeight: '80px' }}>
          {avalanches.map((avalanche, idx) => {
            // Progressive wave height - grows as avalanche gains momentum
            const waveHeight = avalanche.isInit ? 20 : 24 + avalanche.speed * 8;
            const waveWidth = avalanche.isInit ? 32 : 28 + avalanche.speed * 4;
            
            return (
              <React.Fragment key={idx}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div 
                      className={`
                        relative cursor-pointer transition-all duration-300 ease-out flex-shrink-0 z-10 flex flex-col items-center justify-end
                        ${avalanche.isActive 
                          ? 'opacity-100' 
                          : 'opacity-60'
                        }
                      `}
                      style={{ height: '80px' }}
                    >
                      {/* Current effect label above last active */}
                      {idx === lastActiveIndex && avalanche.isActive && (
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap z-50">
                          <div className="px-2 py-[0.125rem] rounded-full bg-purple-50 dark:bg-purple-950/30 border border-purple-100 dark:border-purple-900/30 shadow-sm leading-none flex items-center justify-center">
                            <span className="text-xs font-medium text-purple-700 dark:text-purple-300 leading-none">
                              $384
                            </span>
                          </div>
                        </div>
                      )}
                      
                      {/* Avalanche Wave - SVG for smooth curves */}
                      <div 
                        className="relative transition-all duration-300"
                        style={{ 
                          width: `${waveWidth}px`, 
                          height: `${waveHeight}px`,
                        }}
                      >
                        <svg 
                          viewBox="0 0 100 100" 
                          className="w-full h-full overflow-visible"
                          preserveAspectRatio="none"
                        >
                          <defs>
                            {/* Gradient for active waves */}
                            <linearGradient id={`avalanche-gradient-${idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor={avalanche.isActive ? "rgb(192, 132, 252)" : "rgb(203, 213, 225)"} />
                              <stop offset="50%" stopColor={avalanche.isActive ? "rgb(147, 51, 234)" : "rgb(148, 163, 184)"} />
                              <stop offset="100%" stopColor={avalanche.isActive ? "rgb(126, 34, 206)" : "rgb(100, 116, 139)"} />
                            </linearGradient>
                            
                            {/* Glow filter for active states */}
                            <filter id={`glow-${idx}`} x="-50%" y="-50%" width="200%" height="200%">
                              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                              <feMerge>
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                              </feMerge>
                            </filter>
                            
                            {/* Cascading pattern */}
                            <pattern id={`cascade-${idx}`} patternUnits="userSpaceOnUse" width="20" height="20">
                              <path 
                                d="M0 10 Q5 5, 10 10 T20 10" 
                                fill="none" 
                                stroke={avalanche.isActive ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.1)"}
                                strokeWidth="1"
                              />
                            </pattern>
                          </defs>
                          
                          {/* Main wave shape - organic flowing form */}
                          <path
                            d={avalanche.isInit 
                              ? "M10 100 L10 60 Q10 40, 30 35 Q50 30, 70 35 Q90 40, 90 60 L90 100 Z"
                              : "M5 100 L5 50 Q15 20, 35 15 Q50 10, 65 15 Q85 20, 95 50 L95 100 Z"
                            }
                            fill={`url(#avalanche-gradient-${idx})`}
                            filter={avalanche.isActive ? `url(#glow-${idx})` : undefined}
                            className="transition-all duration-300"
                          />
                          
                          {/* Cascading overlay texture */}
                          <path
                            d={avalanche.isInit 
                              ? "M10 100 L10 60 Q10 40, 30 35 Q50 30, 70 35 Q90 40, 90 60 L90 100 Z"
                              : "M5 100 L5 50 Q15 20, 35 15 Q50 10, 65 15 Q85 20, 95 50 L95 100 Z"
                            }
                            fill={`url(#cascade-${idx})`}
                            opacity="0.5"
                          />
                          
                          {/* Highlight shine at top */}
                          {avalanche.isActive && (
                            <ellipse
                              cx="50"
                              cy={avalanche.isInit ? "38" : "18"}
                              rx="15"
                              ry="6"
                              fill="rgba(255,255,255,0.4)"
                              className="animate-pulse"
                            />
                          )}
                          
                          {/* Momentum lines for non-init active avalanches */}
                          {avalanche.isActive && !avalanche.isInit && (
                            <>
                              <line x1="20" y1="35" x2="10" y2="40" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" />
                              <line x1="25" y1="45" x2="12" y2="52" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" />
                              <line x1="80" y1="35" x2="90" y2="40" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" />
                              <line x1="75" y1="45" x2="88" y2="52" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" />
                            </>
                          )}
                        </svg>
                        
                        {/* Icon overlay */}
                        <div className="absolute inset-0 flex items-center justify-center" style={{ paddingTop: avalanche.isInit ? '8px' : '4px' }}>
                          {avalanche.isInit ? (
                            <Mountain 
                              className={`
                                h-3.5 w-3.5 drop-shadow-sm
                                ${avalanche.isActive 
                                  ? 'text-white' 
                                  : 'text-slate-100'
                                }
                              `}
                            />
                          ) : (
                            <TrendingDown 
                              className={`
                                h-3 w-3 drop-shadow-sm
                                ${avalanche.isActive 
                                  ? 'text-white' 
                                  : 'text-slate-100'
                                }
                              `}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent 
                    side="bottom" 
                    className="max-w-xs z-20 mt-2"
                  >
                    <div className="space-y-2">
                      {avalanche.isInit ? (
                        <>
                          <div className="flex items-center gap-2 font-semibold text-sm">
                            <Mountain className="h-3.5 w-3.5" />
                            <span>Initial Avalanche</span>
                          </div>
                          <p className="text-xs opacity-80">
                            Targets highest interest first. Extra payments crush costly debt, gaining momentum as you go.
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center gap-2 font-semibold text-sm">
                            <TrendingDown className="h-3.5 w-3.5" />
                            <span>Avalanche #{avalanche.index}</span>
                          </div>
                        </>
                      )}
                      
                      {avalanche.targeting && (
                        <div className="pt-1 border-t border-current/20">
                          <p className="text-xs opacity-70 mb-0.5">Currently targeting:</p>
                          <p className="text-sm font-medium">{avalanche.targeting}</p>
                        </div>
                      )}
                      
                      {avalanche.inAvalanche.length > 0 && (
                        <div className="pt-1 border-t border-current/20">
                          <p className="text-xs opacity-70 mb-1">Conquered debts:</p>
                          <div className="flex flex-wrap gap-1">
                            {avalanche.inAvalanche.map((name, i) => (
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
                      
                      {!avalanche.isActive && !avalanche.isInit && (
                        <p className="text-xs opacity-60 italic">
                          Not yet reached
                        </p>
                      )}
                    </div>
                  </TooltipContent>
                </Tooltip>
                
                {/* Flowing connection between avalanches */}
                {idx < avalanches.length - 1 && (
                  <div 
                    className="relative self-end mb-[2px]"
                    style={{ minWidth: '3rem', margin: '0 0.5rem' }}
                  >
                    <svg 
                      viewBox="0 0 100 20" 
                      className="w-full h-4 overflow-visible"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient id={`flow-gradient-${idx}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor={avalanche.isActive ? "rgb(147, 51, 234)" : "rgb(148, 163, 184)"} />
                          <stop offset="50%" stopColor={avalanche.isActive && avalanches[idx + 1]?.isActive ? "rgb(168, 85, 247)" : "rgb(148, 163, 184)"} />
                          <stop offset="100%" stopColor={avalanches[idx + 1]?.isActive ? "rgb(147, 51, 234)" : "rgb(148, 163, 184)"} />
                        </linearGradient>
                      </defs>
                      
                      {/* Wavy flowing line */}
                      <path
                        d="M0 10 Q25 4, 50 10 T100 10"
                        fill="none"
                        stroke={`url(#flow-gradient-${idx})`}
                        strokeWidth="3"
                        strokeLinecap="round"
                        className={avalanche.isActive && avalanches[idx + 1]?.isActive ? "opacity-100" : "opacity-50"}
                      />
                      
                      {/* Animated particles for active connections */}
                      {avalanche.isActive && avalanches[idx + 1]?.isActive && (
                        <>
                          <circle r="2" fill="rgb(216, 180, 254)" className="animate-pulse">
                            <animateMotion dur="2s" repeatCount="indefinite" path="M0 10 Q25 4, 50 10 T100 10" />
                          </circle>
                        </>
                      )}
                    </svg>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </TooltipProvider>
  );
};

export default StrategyVisualization;
