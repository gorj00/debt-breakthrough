import React, { useState, useRef, useCallback } from "react";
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
  const [position, setPosition] = useState({ top: 0, right: 0 });
  const buttonRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback(() => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPosition({
        top: rect.top + rect.height / 2,
        right: window.innerWidth - rect.left + 8,
      });
    }
  }, []);

  const handleMouseEnter = useCallback(() => {
    updatePosition();
    setIsHovered(true);
  }, [updatePosition]);

  const getDueDateSuffix = (day: number) => {
    if (day === 1) return "st";
    if (day === 2) return "nd";
    if (day === 3) return "rd";
    return "th";
  };

  // Modern floating pill button style
  const floatingBtnClass = cn(
    "h-10 px-5 text-sm font-medium",
    "rounded-full whitespace-nowrap",
    "transition-all duration-300 ease-out",
    "bg-background border-2 border-border",
    "hover:border-primary/50 hover:shadow-lg",
    "text-foreground/80 hover:text-foreground",
    "backdrop-blur-sm"
  );

  // Withdraw button
  const WithdrawBtn = ({ index = 0 }: { index?: number }) => (
    <button
      className={cn(
        floatingBtnClass,
        "hover:border-destructive/50 hover:text-destructive",
        "transform transition-all duration-300",
        isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
      )}
      style={{ transitionDelay: `${index * 50}ms` }}
      onClick={(e) => {
        e.stopPropagation();
        onWithdraw?.();
        setIsHovered(false);
      }}
    >
      <span className="flex items-center gap-2">
        <Undo2 className="h-4 w-4" />
        Withdraw
      </span>
    </button>
  );

  // Pay Extra button
  const PayExtraBtn = ({ index = 0 }: { index?: number }) => (
    <button
      className={cn(
        floatingBtnClass,
        "hover:border-purple-500/50 hover:text-purple-600 dark:hover:text-purple-400",
        "transform transition-all duration-300",
        isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
      )}
      style={{ transitionDelay: `${index * 50}ms` }}
      onClick={(e) => {
        e.stopPropagation();
        onPayExtra?.();
        setIsHovered(false);
      }}
    >
      <span className="flex items-center gap-2">
        <Sparkles className="h-4 w-4" />
        Pay Extra
      </span>
    </button>
  );

  // Pay Now button
  const PayNowBtn = ({ index = 0 }: { index?: number }) => (
    <button
      className={cn(
        floatingBtnClass,
        "hover:border-primary/50 hover:text-primary",
        "transform transition-all duration-300",
        isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
      )}
      style={{ transitionDelay: `${index * 50}ms` }}
      onClick={(e) => {
        e.stopPropagation();
        onPayNow?.();
        setIsHovered(false);
      }}
    >
      <span className="flex items-center gap-2">
        <DollarSign className="h-4 w-4" />
        Pay Now
      </span>
    </button>
  );

  // Floating action panel - no background, just floating buttons
  const FloatingActions = ({ children }: { children: React.ReactNode }) => {
    if (!isHovered) return null;

    return createPortal(
      <div
        className="fixed z-[9999]"
        style={{
          top: position.top,
          right: position.right,
          transform: "translateY(-50%)",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex flex-col gap-2 items-end">
          {children}
        </div>
      </div>,
      document.body
    );
  };

  // Slide wrapper for main button
  const SlideContainer = ({
    children,
    actions,
  }: {
    children: React.ReactNode;
    actions: React.ReactNode;
  }) => (
    <div
      ref={buttonRef}
      className="relative inline-flex items-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main button with slide animation */}
      <div
        className="transition-transform duration-500"
        style={{
          transform: isHovered ? "translateX(-32px)" : "translateX(0)",
          transition: "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {children}
      </div>

      <FloatingActions>{actions}</FloatingActions>
    </div>
  );

  // === PENDING STATE ===
  if (paymentState === "pending") {
    return (
      <SlideContainer actions={<WithdrawBtn index={0} />}>
        <Button
          size="sm"
          variant="hero"
          className="w-auto shrink-0"
          onClick={onAddPayment}
        >
          <Plus className="h-3.5 w-3.5 mr-1.5" />
          Add Payment
        </Button>
      </SlideContainer>
    );
  }

  // === OVERDUE STATE ===
  if (paymentState === "overdue") {
    return (
      <SlideContainer actions={<WithdrawBtn index={0} />}>
        <Button
          size="sm"
          className="w-auto shrink-0 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-md hover:shadow-lg transition-all duration-300"
          onClick={onAddPayment}
        >
          <AlertTriangle className="h-3.5 w-3.5 mr-1.5" />
          Overdue - Pay Now
        </Button>
      </SlideContainer>
    );
  }

  // === PAID STATE ===
  if (paymentState === "paid") {
    return (
      <SlideContainer
        actions={
          <>
            <WithdrawBtn index={0} />
            <PayExtraBtn index={1} />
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
      </SlideContainer>
    );
  }

  // === AUTOPAY SCHEDULED STATE ===
  if (paymentState === "autopay-scheduled") {
    return (
      <SlideContainer
        actions={
          <>
            <WithdrawBtn index={0} />
            <PayNowBtn index={1} />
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
      </SlideContainer>
    );
  }

  // === AUTOPAY PAID STATE ===
  if (paymentState === "autopay-paid") {
    return (
      <SlideContainer
        actions={
          <>
            <WithdrawBtn index={0} />
            <PayExtraBtn index={1} />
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
      </SlideContainer>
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