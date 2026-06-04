import React, { useState, useRef, useEffect, useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, X, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import { EPlanStatus, EPlanType } from "@/lib/api";
import { useTranslation } from "react-i18next";

interface UnifiedFilterProps {
  statusFilter: string;
  strategyFilter: string;
  onStatusChange: (value: string) => void;
  onStrategyChange: (value: string) => void;
}

export function UnifiedFilter({
  statusFilter,
  strategyFilter,
  onStatusChange,
  onStrategyChange,
}: UnifiedFilterProps) {
  const { t } = useTranslation(["dashboard", "common"]);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const statusOptions = useMemo(
    () => [
      { value: EPlanStatus.INITIATED, label: t("common:planStatus.initiated"), color: "bg-violet-500/10 text-violet-600 border-violet-500/20" },
      { value: EPlanStatus.ACTIVE, label: t("common:planStatus.active"), color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
      { value: EPlanStatus.CLOSED, label: t("common:planStatus.closed"), color: "bg-slate-500/10 text-slate-600 border-slate-500/20" },
      { value: EPlanStatus.PAID_OFF, label: t("common:planStatus.paidOff"), color: "bg-blue-500/10 text-blue-600 border-blue-500/20" },
      { value: EPlanStatus.BLOCKED, label: t("common:planStatus.blocked"), color: "bg-red-500/10 text-red-600 border-red-500/20" },
      { value: EPlanStatus.PAUSED, label: t("common:planStatus.paused"), color: "bg-amber-500/10 text-amber-600 border-amber-500/20" },
    ],
    [t],
  );

  const strategyOptions = useMemo(
    () => [
      { value: EPlanType.SNOWBALL, label: t("common:strategy.snowball"), color: "bg-blue-500/10 text-blue-600 border-blue-500/20" },
      { value: EPlanType.AVALANCHE, label: t("common:strategy.avalanche"), color: "bg-purple-500/10 text-purple-600 border-purple-500/20" },
      { value: EPlanType.AI_DYNAMIC, label: t("common:strategy.aiDynamic"), color: "bg-fuchsia-500/10 text-fuchsia-600 border-fuchsia-500/20" },
    ],
    [t],
  );

  const hasFilters = statusFilter !== "all" || strategyFilter !== "all";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getStatusOption = () => statusOptions.find((o) => o.value === statusFilter);
  const getStrategyOption = () => strategyOptions.find((o) => o.value === strategyFilter);

  const handleClearFilter = (type: "status" | "strategy", e: React.MouseEvent) => {
    e.stopPropagation();
    if (type === "status") {
      onStatusChange("all");
    } else {
      onStrategyChange("all");
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 min-w-[180px] h-10 px-3 py-2 rounded-md border bg-background text-sm transition-colors",
          "hover:bg-accent/50 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
          isOpen && "ring-2 ring-ring ring-offset-2",
          hasFilters ? "border-primary/50" : "border-input",
        )}
      >
        <Filter className="h-4 w-4 text-muted-foreground shrink-0" />

        <div className="flex items-center gap-1.5 flex-1 overflow-hidden">
          {!hasFilters ? (
            <span className="text-muted-foreground">{t("common:actions.filter")}</span>
          ) : (
            <>
              {getStatusOption() && (
                <Badge
                  className={cn(
                    "text-xs px-2 py-0.5 flex items-center gap-1 shrink-0",
                    getStatusOption()?.color,
                  )}
                >
                  {getStatusOption()?.label}
                  <X
                    className="h-3 w-3 cursor-pointer hover:opacity-70"
                    onClick={(e) => handleClearFilter("status", e)}
                  />
                </Badge>
              )}
              {getStrategyOption() && (
                <Badge
                  className={cn(
                    "text-xs px-2 py-0.5 flex items-center gap-1 shrink-0",
                    getStrategyOption()?.color,
                  )}
                >
                  {getStrategyOption()?.label}
                  <X
                    className="h-3 w-3 cursor-pointer hover:opacity-70"
                    onClick={(e) => handleClearFilter("strategy", e)}
                  />
                </Badge>
              )}
            </>
          )}
        </div>

        <ChevronDown
          className={cn(
            "h-4 w-4 text-muted-foreground shrink-0 transition-transform ml-auto",
            isOpen && "rotate-180",
          )}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-56 rounded-md border bg-popover shadow-lg z-50 overflow-hidden animate-in fade-in-0 zoom-in-95">
          <div className="p-2">
            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t("dashboard:filter.status")}
            </div>
            <div className="space-y-0.5">
              {statusOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    onStatusChange(statusFilter === option.value ? "all" : option.value);
                  }}
                  className={cn(
                    "w-full flex items-center gap-2 px-2 py-2 rounded-md text-sm transition-colors text-left",
                    "hover:bg-accent",
                    statusFilter === option.value && "bg-accent",
                  )}
                >
                  <div
                    className={cn(
                      "w-4 h-4 rounded border-2 flex items-center justify-center transition-colors",
                      statusFilter === option.value
                        ? "border-primary bg-primary"
                        : "border-muted-foreground/30",
                    )}
                  >
                    {statusFilter === option.value && (
                      <svg
                        className="w-3 h-3 text-primary-foreground"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="flex-1">{option.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-border mx-2" />

          <div className="p-2">
            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t("dashboard:filter.strategy")}
            </div>
            <div className="space-y-0.5">
              {strategyOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    onStrategyChange(strategyFilter === option.value ? "all" : option.value);
                  }}
                  className={cn(
                    "w-full flex items-center gap-2 px-2 py-2 rounded-md text-sm transition-colors text-left",
                    "hover:bg-accent",
                    strategyFilter === option.value && "bg-accent",
                  )}
                >
                  <div
                    className={cn(
                      "w-4 h-4 rounded border-2 flex items-center justify-center transition-colors",
                      strategyFilter === option.value
                        ? "border-primary bg-primary"
                        : "border-muted-foreground/30",
                    )}
                  >
                    {strategyFilter === option.value && (
                      <svg
                        className="w-3 h-3 text-primary-foreground"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="flex-1">{option.label}</span>
                </button>
              ))}
            </div>
          </div>

          {hasFilters && (
            <>
              <div className="h-px bg-border mx-2" />
              <div className="p-2">
                <button
                  onClick={() => {
                    onStatusChange("all");
                    onStrategyChange("all");
                  }}
                  className="w-full px-2 py-2 rounded-md text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-colors text-center"
                >
                  {t("common:actions.clearAllFilters")}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
