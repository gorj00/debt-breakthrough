import React from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Snowflake, Mountain, Target, TrendingDown } from "lucide-react";
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation("paymentPlan");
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
                        <span>{t("strategyVisualization.initialSnowball")}</span>
                      </div>
                      <p className="text-xs opacity-80">
                        {t("strategyVisualization.initialSnowballDescription")}
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 font-semibold text-sm">
                        <Target className="h-3.5 w-3.5" />
                        <span>{t("strategyVisualization.snowballNumber", { number: snowball.index })}</span>
                      </div>
                    </>
                  )}
                  
                  {snowball.targeting && (
                    <div className="pt-1 border-t border-current/20">
                      <p className="text-xs opacity-70 mb-0.5">{t("strategyVisualization.currentlyTargeting")}</p>
                      <p className="text-sm font-medium">{snowball.targeting}</p>
                    </div>
                  )}
                  
                  {snowball.inSnowball.length > 0 && (
                    <div className="pt-1 border-t border-current/20">
                      <p className="text-xs opacity-70 mb-1">{t("strategyVisualization.absorbedInto")}</p>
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
                      {t("strategyVisualization.notYetReached")}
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

  // Avalanche visualization - mountain levels design
  const avalanches: AvalancheData[] = [];
  const numDebts = sortedDebts.length;
  const totalLevels = numDebts + 1; // Total levels = N debts + 1 init
  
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

  // Mountain shape with levels - all same size, colored levels from top
  const MountainWithLevels = ({ 
    filledLevels, 
    isActive, 
    idx 
  }: { 
    filledLevels: number; 
    isActive: boolean; 
    idx: number;
  }) => {
    // Create level bands from top to bottom
    const levelHeight = 100 / totalLevels;
    
    return (
      <svg 
        viewBox="0 0 100 100" 
        className="w-full h-full overflow-visible"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Gradient for active filled levels */}
          <linearGradient id={`mountain-active-${idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgb(192, 132, 252)" />
            <stop offset="40%" stopColor="rgb(147, 51, 234)" />
            <stop offset="100%" stopColor="rgb(126, 34, 206)" />
          </linearGradient>
          
          {/* Inactive gradient */}
          <linearGradient id={`mountain-inactive-${idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgb(226, 232, 240)" />
            <stop offset="100%" stopColor="rgb(148, 163, 184)" />
          </linearGradient>
          
          {/* Snow cap gradient */}
          <linearGradient id={`snow-cap-${idx}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
            <stop offset="50%" stopColor="rgba(255,255,255,1)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.85)" />
          </linearGradient>
          
          {/* Glow filter */}
          <filter id={`mountain-glow-${idx}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          {/* Clip path for mountain shape - natural organic curves */}
          <clipPath id={`mountain-clip-${idx}`}>
            <path d="M50 4 Q42 20, 38 28 Q32 40, 28 52 Q22 68, 18 80 Q14 92, 10 98 Q30 100, 50 100 Q70 100, 90 98 Q86 92, 82 80 Q78 68, 72 52 Q68 40, 62 28 Q58 20, 50 4 Z" />
          </clipPath>
        </defs>
        
        {/* Base mountain shape - inactive/unfilled background */}
        <path
          d="M50 4 Q42 20, 38 28 Q32 40, 28 52 Q22 68, 18 80 Q14 92, 10 98 Q30 100, 50 100 Q70 100, 90 98 Q86 92, 82 80 Q78 68, 72 52 Q68 40, 62 28 Q58 20, 50 4 Z"
          fill={`url(#mountain-inactive-${idx})`}
          className="transition-all duration-300"
        />
        
        {/* Filled levels from top - clipped to mountain shape */}
        <g clipPath={`url(#mountain-clip-${idx})`}>
          {Array.from({ length: filledLevels }).map((_, levelIdx) => {
            const yStart = levelIdx * levelHeight;
            const yEnd = (levelIdx + 1) * levelHeight;
            
            // Calculate snow accumulation on right side (more snow for higher levels)
            const snowOffset = levelIdx < 2 ? (2 - levelIdx) * 3 : 0;
            
            return (
              <rect
                key={levelIdx}
                x="-5"
                y={yStart}
                width={110 + snowOffset}
                height={levelHeight + 1}
                fill={`url(#mountain-active-${idx})`}
                filter={isActive ? `url(#mountain-glow-${idx})` : undefined}
                className="transition-all duration-500"
                style={{ 
                  opacity: 1 - (levelIdx * 0.08),
                }}
              />
            );
          })}
          
          {/* Snow/ice patches on right side for filled levels */}
          {filledLevels > 1 && (
            <>
              <ellipse
                cx="72"
                cy={levelHeight * 0.5}
                rx="8"
                ry="4"
                fill="rgba(255,255,255,0.6)"
                className="transition-all duration-500"
              />
              {filledLevels > 2 && (
                <ellipse
                  cx="68"
                  cy={levelHeight * 1.5}
                  rx="10"
                  ry="5"
                  fill="rgba(255,255,255,0.5)"
                  className="transition-all duration-500"
                />
              )}
              {filledLevels > 3 && (
                <ellipse
                  cx="65"
                  cy={levelHeight * 2.5}
                  rx="12"
                  ry="6"
                  fill="rgba(255,255,255,0.4)"
                  className="transition-all duration-500"
                />
              )}
            </>
          )}
        </g>
        
        {/* Mountain outline for definition */}
        <path
          d="M50 4 Q42 20, 38 28 Q32 40, 28 52 Q22 68, 18 80 Q14 92, 10 98 Q30 100, 50 100 Q70 100, 90 98 Q86 92, 82 80 Q78 68, 72 52 Q68 40, 62 28 Q58 20, 50 4 Z"
          fill="none"
          stroke={isActive && filledLevels > 0 ? "rgba(147, 51, 234, 0.5)" : "rgba(148, 163, 184, 0.3)"}
          strokeWidth="1"
          className="transition-all duration-300"
        />
        
        {/* Peak snow cap - always shown on filled mountains */}
        {filledLevels > 0 && (
          <path
            d="M50 4 Q44 14, 40 22 Q50 20, 60 22 Q56 14, 50 4 Z"
            fill={`url(#snow-cap-${idx})`}
            className="transition-all duration-300"
          />
        )}
        
        {/* Level divider lines (subtle) */}
        {Array.from({ length: totalLevels - 1 }).map((_, lineIdx) => {
          const y = (lineIdx + 1) * levelHeight;
          // Calculate line width based on mountain slope
          const progress = y / 100;
          const halfWidth = 38 * progress;
          return (
            <line
              key={lineIdx}
              x1={50 - halfWidth}
              y1={y}
              x2={50 + halfWidth}
              y2={y}
              stroke={lineIdx < filledLevels - 1 ? "rgba(255,255,255,0.2)" : "rgba(148, 163, 184, 0.15)"}
              strokeWidth="0.5"
              strokeDasharray="2 2"
            />
          );
        })}
        
        {/* Sparkle effects for active */}
        {isActive && filledLevels > 0 && (
          <>
            <circle cx="45" cy="8" r="1" fill="white" className="animate-pulse" />
            <circle cx="55" cy="12" r="0.8" fill="white" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
          </>
        )}
      </svg>
    );
  };

  return (
    <TooltipProvider delayDuration={100}>
      <div className="w-full py-6 flex justify-center overflow-visible">
        <div className="relative flex items-end overflow-visible gap-0" style={{ minHeight: '90px' }}>
          {avalanches.map((avalanche, idx) => {
            // How many levels to fill: init = 1, then +1 for each subsequent active
            const filledLevels = avalanche.isActive ? idx + 1 : 0;
            
            return (
              <React.Fragment key={idx}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div 
                      className={`
                        relative cursor-pointer transition-all duration-300 ease-out flex-shrink-0 z-10 flex flex-col items-center justify-end
                        ${avalanche.isActive 
                          ? 'opacity-100' 
                          : 'opacity-50'
                        }
                        hover:scale-105 hover:z-20
                      `}
                      style={{ 
                        height: '90px',
                        width: '52px',
                      }}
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
                      
                      {/* Mountain with levels */}
                      <div 
                        className="relative transition-all duration-300 w-full"
                        style={{ height: '72px' }}
                      >
                        <MountainWithLevels 
                          filledLevels={filledLevels}
                          isActive={avalanche.isActive}
                          idx={idx}
                        />
                        
                        {/* Icon overlay at peak */}
                        <div 
                          className="absolute flex items-center justify-center"
                          style={{ top: '16px', left: '50%', transform: 'translateX(-50%)' }}
                        >
                          <Mountain 
                            className={`
                              h-3 w-3 drop-shadow-sm
                              ${avalanche.isActive && filledLevels > 0
                                ? 'text-white' 
                                : 'text-slate-400'
                              }
                            `}
                          />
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
                          <p className="text-xs opacity-70">
                            Level {filledLevels} of {totalLevels}
                          </p>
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
                
                {/* Flowing connection between mountains */}
                {idx < avalanches.length - 1 && (
                  <div 
                    className="relative self-end mb-[2px]"
                    style={{ width: '2.5rem', marginLeft: '-4px', marginRight: '-4px' }}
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
                      
                      {/* Connecting line */}
                      <path
                        d="M0 10 Q25 6, 50 10 T100 10"
                        fill="none"
                        stroke={`url(#flow-gradient-${idx})`}
                        strokeWidth="2"
                        strokeLinecap="round"
                        className={avalanche.isActive && avalanches[idx + 1]?.isActive ? "opacity-100" : "opacity-40"}
                      />
                      
                      {/* Animated particles for active connections */}
                      {avalanche.isActive && avalanches[idx + 1]?.isActive && (
                        <circle r="1.5" fill="rgb(216, 180, 254)" className="animate-pulse">
                          <animateMotion dur="2s" repeatCount="indefinite" path="M0 10 Q25 6, 50 10 T100 10" />
                        </circle>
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
