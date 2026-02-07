import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import {
  Plus,
  AlertTriangle,
  CheckCircle,
  Zap,
  Undo2,
  Sparkles,
  DollarSign,
} from "lucide-react";
import { cn } from "@/lib/utils";

type PaymentState =
  | "pending"
  | "overdue"
  | "paid"
  | "autopay-scheduled"
  | "autopay-paid"
  | "completed";

interface PaymentActionButtonProps {
  paymentState: PaymentState;
  minimumPayment: number;
  dueDate: number;
  paidDate?: string;
  onAddPayment: () => void;
  onWithdraw?: () => void;
  onPayExtra?: () => void;
  onPayNow?: () => void;
}

export const PaymentActionButton: React.FC<PaymentActionButtonProps> = ({
  paymentState,
  minimumPayment,
  dueDate,
  paidDate,
  onAddPayment,
  onWithdraw,
  onPayExtra,
  onPayNow,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [portalPosition, setPortalPosition] = useState({ top: 0, left: 0, height: 0 });

  // Update portal position when hovered
  useEffect(() => {
    if (isHovered && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setPortalPosition({
        top: rect.top + window.scrollY,
        left: rect.right + 12, // 12px gap from the button
        height: rect.height,
      });
    }
  }, [isHovered]);

  const getDueDateSuffix = (day: number) => {
    if (day === 1) return "st";
    if (day === 2) return "nd";
    if (day === 3) return "rd";
    return "th";
  };

  // Shared action button styling
  const actionBtnClass = cn(
    "h-9 px-4 text-xs font-medium rounded-xl whitespace-nowrap",
    "transition-all duration-200 ease-out",
    "bg-card border border-border/60",
    "hover:bg-accent hover:border-border",
    "text-muted-foreground hover:text-foreground",
    "shadow-sm hover:shadow-md"
  );

  // Withdraw button
  const WithdrawBtn = () => (
    <Button
      size="sm"
      variant="ghost"
      className={cn(actionBtnClass, "hover:text-destructive hover:border-destructive/30")}
      onClick={(e) => {
        e.stopPropagation();
        onWithdraw?.();
        setIsHovered(false);
      }}
    >
      <Undo2 className="h-3.5 w-3.5 mr-2" />
      Withdraw
    </Button>
  );

  // Pay Extra button
  const PayExtraBtn = () => (
    <Button
      size="sm"
      variant="ghost"
      className={cn(actionBtnClass, "hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-300 dark:hover:border-purple-700")}
      onClick={(e) => {
        e.stopPropagation();
        onPayExtra?.();
        setIsHovered(false);
      }}
    >
      <Sparkles className="h-3.5 w-3.5 mr-2" />
      Pay Extra
    </Button>
  );

  // Pay Now button
  const PayNowBtn = () => (
    <Button
      size="sm"
      variant="ghost"
      className={cn(actionBtnClass, "hover:text-primary hover:border-primary/30")}
      onClick={(e) => {
        e.stopPropagation();
        onPayNow?.();
        setIsHovered(false);
      }}
    >
      <DollarSign className="h-3.5 w-3.5 mr-2" />
      Pay Now
    </Button>
  );

  // Portal-based action panel that renders outside container
  const ActionPanel = ({ children }: { children: React.ReactNode }) => {
    if (!isHovered) return null;

    return createPortal(
      <div
        className="fixed z-[9999] pointer-events-auto"
        style={{
          top: portalPosition.top,
          left: portalPosition.left,
          minHeight: portalPosition.height,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          className={cn(
            "flex flex-col gap-1.5 p-2 rounded-2xl",
            "bg-card/95 backdrop-blur-xl",
            "border border-border/40",
            "shadow-xl shadow-black/5 dark:shadow-black/20",
            "transform transition-all duration-300 ease-out",
            isHovered
              ? "opacity-100 translate-x-0 scale-100"
              : "opacity-0 -translate-x-4 scale-95"
          )}
        >
          {children}
        </div>
      </div>,
      document.body
    );
  };

  // The sliding container wrapper
  const SlideWrapper = ({
    children,
    actions,
  }: {
    children: React.ReactNode;
    actions: React.ReactNode;
  }) => (
    <div
      ref={containerRef}
      className="relative inline-flex items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main button container - slides left significantly on hover */}
      <div
        className={cn(
          "relative transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          isHovered && "-translate-x-6"
        )}
        style={{
          transform: isHovered ? "translateX(-24px)" : "translateX(0)",
          transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      >
        {children}
      </div>

      {/* Portal-rendered action panel */}
      <ActionPanel>{actions}</ActionPanel>
    </div>
  );

  // === PENDING STATE ===
  if (paymentState === "pending") {
    return (
      <SlideWrapper actions={<WithdrawBtn />}>
        <Button
          size="sm"
          variant="hero"
          className="w-auto shrink-0"
          onClick={onAddPayment}
        >
          <Plus className="h-3.5 w-3.5 mr-1.5" />
          Add Payment
        </Button>
      </SlideWrapper>
    );
  }

  // === OVERDUE STATE ===
  if (paymentState === "overdue") {
    return (
      <SlideWrapper actions={<WithdrawBtn />}>
        <Button
          size="sm"
          className="w-auto shrink-0 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-md hover:shadow-lg transition-all duration-300"
          onClick={onAddPayment}
        >
          <AlertTriangle className="h-3.5 w-3.5 mr-1.5" />
          Overdue - Pay Now
        </Button>
      </SlideWrapper>
    );
  }

  // === PAID STATE ===
  if (paymentState === "paid") {
    return (
      <SlideWrapper
        actions={
          <>
            <WithdrawBtn />
            <PayExtraBtn />
          </>
        }
      >
        <div className="min-w-[150px] flex items-center gap-2.5 px-4 py-2 rounded-md bg-primary/10 border border-primary/20 shrink-0">
          <CheckCircle className="h-5 w-5 text-primary" />
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-primary">Paid</span>
            <span className="text-xs text-primary/80">{paidDate}</span>
          </div>
        </div>
      </SlideWrapper>
    );
  }

  // === AUTOPAY SCHEDULED STATE ===
  if (paymentState === "autopay-scheduled") {
    return (
      <SlideWrapper
        actions={
          <>
            <WithdrawBtn />
            <PayNowBtn />
          </>
        }
      >
        <div className="min-w-[180px] flex items-center gap-3 px-4 py-2 rounded-md bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/50 shrink-0">
          <Zap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">Auto-pay</span>
              <span className="text-sm font-bold text-blue-800 dark:text-blue-200">${minimumPayment}</span>
            </div>
            <span className="text-xs text-blue-600 dark:text-blue-400">
              Due {dueDate}{getDueDateSuffix(dueDate)}
            </span>
          </div>
        </div>
      </SlideWrapper>
    );
  }

  // === AUTOPAY PAID STATE ===
  if (paymentState === "autopay-paid") {
    return (
      <SlideWrapper
        actions={
          <>
            <WithdrawBtn />
            <PayExtraBtn />
          </>
        }
      >
        <div className="min-w-[180px] flex items-center gap-3 px-4 py-2 rounded-md bg-gradient-to-r from-blue-50 to-primary/10 dark:from-blue-950/30 dark:to-primary/20 border border-blue-200 dark:border-blue-800/50 shrink-0">
          <div className="relative">
            <Zap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <CheckCircle className="h-3 w-3 text-primary absolute -bottom-0.5 -right-0.5" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold bg-gradient-to-r from-blue-700 to-primary dark:from-blue-300 dark:to-primary bg-clip-text text-transparent">
                Auto-paid
              </span>
              <span className="text-sm font-bold text-primary">${minimumPayment}</span>
            </div>
            <span className="text-xs text-blue-600 dark:text-blue-400">{paidDate}</span>
          </div>
        </div>
      </SlideWrapper>
    );
  }

  // === COMPLETED STATE - No actions ===
  if (paymentState === "completed") {
    return (
      <div className="min-w-[150px] flex items-center gap-2.5 px-4 py-2 rounded-md bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30">
        <div className="p-1 rounded-full bg-primary">
          <CheckCircle className="h-4 w-4 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold text-primary">Completed</span>
          <span className="text-xs text-primary/80">Debt paid off! 🎉</span>
        </div>
      </div>
    );
  }

  // Fallback
  return (
    <Button size="sm" variant="hero" className="w-full sm:w-auto" onClick={onAddPayment}>
      <Plus className="h-3.5 w-3.5 mr-1.5" />
      Add Payment
    </Button>
  );
};