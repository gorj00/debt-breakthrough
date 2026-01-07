import React, { useState, useRef, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, X, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

interface UnifiedFilterProps {
  statusFilter: string;
  strategyFilter: string;
  onStatusChange: (value: string) => void;
  onStrategyChange: (value: string) => void;
}

const statusOptions = [
  { value: "active", label: "Active", color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
  { value: "initiated", label: "Initiated", color: "bg-violet-500/10 text-violet-600 border-violet-500/20" },
  { value: "completed", label: "Completed", color: "bg-blue-500/10 text-blue-600 border-blue-500/20" },
  { value: "paused", label: "Paused", color: "bg-amber-500/10 text-amber-600 border-amber-500/20" },
];

const strategyOptions = [
  { value: "snowball", label: "Snowball", color: "bg-cyan-500/10 text-cyan-600 border-cyan-500/20" },
  { value: "avalanche", label: "Avalanche", color: "bg-purple-500/10 text-purple-600 border-purple-500/20" },
];

export function UnifiedFilter({
  statusFilter,
  strategyFilter,
  onStatusChange,
  onStrategyChange,
}: UnifiedFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const hasFilters = statusFilter !== "all" || strategyFilter !== "all";

  // Close dropdown when clicking outside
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
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 min-w-[180px] h-10 px-3 py-2 rounded-md border bg-background text-sm transition-colors",
          "hover:bg-accent/50 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
          isOpen && "ring-2 ring-ring ring-offset-2",
          hasFilters ? "border-primary/50" : "border-input"
        )}
      >
        <Filter className="h-4 w-4 text-muted-foreground shrink-0" />
        
        {!hasFilters ? (
          <span className="text-muted-foreground">Filter</span>
        ) : (
          <div className="flex items-center gap-1.5 flex-1 overflow-hidden">
            {getStatusOption() && (
              <Badge
                className={cn(
                  "text-xs px-2 py-0.5 flex items-center gap-1 shrink-0",
                  getStatusOption()?.color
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
                  getStrategyOption()?.color
                )}
              >
                {getStrategyOption()?.label}
                <X
                  className="h-3 w-3 cursor-pointer hover:opacity-70"
                  onClick={(e) => handleClearFilter("strategy", e)}
                />
              </Badge>
            )}
          </div>
        )}
        
        <ChevronDown
          className={cn(
            "h-4 w-4 text-muted-foreground shrink-0 transition-transform",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-56 rounded-md border bg-popover shadow-lg z-50 overflow-hidden animate-in fade-in-0 zoom-in-95">
          {/* Status Category */}
          <div className="p-2">
            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Status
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
                    statusFilter === option.value && "bg-accent"
                  )}
                >
                  <div
                    className={cn(
                      "w-4 h-4 rounded border-2 flex items-center justify-center transition-colors",
                      statusFilter === option.value
                        ? "border-primary bg-primary"
                        : "border-muted-foreground/30"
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
                  <Badge className={cn("text-xs", option.color)}>{option.label}</Badge>
                </button>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-border mx-2" />

          {/* Strategy Category */}
          <div className="p-2">
            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Strategy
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
                    strategyFilter === option.value && "bg-accent"
                  )}
                >
                  <div
                    className={cn(
                      "w-4 h-4 rounded border-2 flex items-center justify-center transition-colors",
                      strategyFilter === option.value
                        ? "border-primary bg-primary"
                        : "border-muted-foreground/30"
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
                  <Badge className={cn("text-xs", option.color)}>{option.label}</Badge>
                </button>
              ))}
            </div>
          </div>

          {/* Clear All */}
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
                  Clear all filters
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
