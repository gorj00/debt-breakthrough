import React, { useState, useRef, useCallback, useEffect, useId } from "react";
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
import { useTranslation } from "react-i18next";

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

// Global state to track which button is currently showing options
let activeButtonId: string | null = null;
const activeButtonCallbacks = new Map<string, () => void>();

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
  const { t } = useTranslation(["paymentPlan", "common"]);
  const buttonId = useId();
  const [isHovered, setIsHovered] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const buttonRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const startXRef = useRef<number>(0);
  const targetXRef = useRef<number>(0);
  const optionRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const optionAnimationsRef = useRef<Map<number, number | null>>(new Map());

  const hideOptionsRef = useRef<(() => void) | null>(null);

  const updatePosition = useCallback(() => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPosition({
        top: rect.top + rect.height / 2,
        left: rect.right + 6, // Position on the RIGHT with minimal space
      });
    }
  }, []);

  // Easing function: cubic-bezier(0.16, 1, 0.3, 1)
  const easeOutCubic = (t: number): number => {
    return 1 - Math.pow(1 - t, 3);
  };

  const animateSlide = useCallback((targetX: number) => {
    if (!slideRef.current) return;

    const duration = 1200; // 1.2 seconds in milliseconds (reduced by about a third)
    const startX = startXRef.current;
    const startTime = performance.now();
    startTimeRef.current = startTime;
    targetXRef.current = targetX;

    const animate = (currentTime: number) => {
      if (!slideRef.current || !startTimeRef.current) return;

      const elapsed = currentTime - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);
      
      const currentX = startX + (targetX - startX) * easedProgress;
      slideRef.current.style.transform = `translateX(${currentX}px)`;

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        startXRef.current = targetX;
        animationFrameRef.current = null;
        startTimeRef.current = null;
      }
    };

    // Cancel any existing animation
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    animationFrameRef.current = requestAnimationFrame(animate);
  }, []);

  // Function to hide options - defined after animateSlide
  const hideOptions = useCallback(() => {
    setIsHovered(false);
    if (activeButtonId === buttonId) {
      activeButtonId = null;
    }
    if (slideRef.current) {
      startXRef.current = isHovered ? -40 : 0;
      animateSlide(0);
    }
  }, [animateSlide, isHovered, buttonId]);

  // Store hideOptions in ref for global access
  useEffect(() => {
    hideOptionsRef.current = hideOptions;
  }, [hideOptions]);

  // Hide options on scroll - use passive listener for better performance
  useEffect(() => {
    if (!isHovered || activeButtonId !== buttonId) return;

    const handleScroll = () => {
      // Only hide if this button is still the active one
      if (activeButtonId === buttonId) {
        hideOptions();
      }
    };

    // Listen to scroll with capture phase to catch all scroll events
    const options = { capture: true, passive: true };
    window.addEventListener('scroll', handleScroll, options);
    document.addEventListener('scroll', handleScroll, options);
    
    return () => {
      window.removeEventListener('scroll', handleScroll, options);
      document.removeEventListener('scroll', handleScroll, options);
    };
  }, [isHovered, buttonId, hideOptions]);

  // Hide options when modals open (detect by checking for modal elements)
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const modals = document.querySelectorAll('[role="dialog"], [data-state="open"]');
      if (modals.length > 0 && isHovered && activeButtonId === buttonId) {
        hideOptions();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-state', 'role']
    });

    return () => observer.disconnect();
  }, [isHovered, buttonId, hideOptions]);

  const handleMouseEnter = useCallback(() => {
    // Hide other buttons' options if they're showing - do this synchronously first
    if (activeButtonId && activeButtonId !== buttonId) {
      const hideOther = activeButtonCallbacks.get(activeButtonId);
      if (hideOther) {
        hideOther();
      }
      // Clear the active button ID immediately
      activeButtonId = null;
    }
    
    // Set this button as active
    activeButtonId = buttonId;
    updatePosition();
    if (slideRef.current) {
      startXRef.current = isHovered ? -40 : 0;
      animateSlide(-40);
    }
    setIsHovered(true);
  }, [updatePosition, animateSlide, isHovered, buttonId]);
  
  const handleMouseLeave = useCallback(() => {
    if (slideRef.current) {
      startXRef.current = isHovered ? -40 : 0;
      animateSlide(0);
    }
    setIsHovered(false);
    if (activeButtonId === buttonId) {
      activeButtonId = null;
    }
  }, [animateSlide, isHovered, buttonId]);

  // Animate option button
  const animateOption = useCallback((buttonRef: HTMLButtonElement | null, targetX: number, delay: number) => {
    if (!buttonRef) return;

    const duration = 500; // 0.5 seconds
    const startX = -20;
    const startTime = performance.now() + delay;
    const startOpacity = 0;
    const targetOpacity = 1;

    const animate = (currentTime: number) => {
      if (!buttonRef) return;

      const elapsed = Math.max(0, currentTime - startTime);
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);
      
      const currentX = startX + (targetX - startX) * easedProgress;
      const currentOpacity = startOpacity + (targetOpacity - startOpacity) * easedProgress;
      const currentScale = 0.9 + (1 - 0.9) * easedProgress;
      
      buttonRef.style.transform = `translateX(${currentX}px) scale(${currentScale})`;
      buttonRef.style.opacity = currentOpacity.toString();

      if (progress < 1) {
        const frameId = requestAnimationFrame(animate);
        const buttonIndex = Array.from(optionRefs.current.values()).indexOf(buttonRef);
        if (buttonIndex !== -1) {
          optionAnimationsRef.current.set(buttonIndex, frameId);
        }
      }
    };

    requestAnimationFrame(animate);
  }, []);

  // Animate options when hover state changes
  useEffect(() => {
    if (isHovered) {
      optionRefs.current.forEach((buttonRef, index) => {
        if (buttonRef) {
          animateOption(buttonRef, 8, index * 100);
        }
      });
    } else {
      optionRefs.current.forEach((buttonRef) => {
        if (buttonRef) {
          buttonRef.style.transform = "translateX(-20px) scale(0.9)";
          buttonRef.style.opacity = "0";
        }
      });
    }
  }, [isHovered, animateOption]);

  // Cleanup animations on unmount
  useEffect(() => {
    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      optionAnimationsRef.current.forEach((frameId) => {
        if (frameId !== null) {
          cancelAnimationFrame(frameId);
        }
      });
    };
  }, []);

  const getDueDateSuffix = (day: number) => {
    if (day === 1) return "st";
    if (day === 2) return "nd";
    if (day === 3) return "rd";
    return "th";
  };

  // Modern floating button style with improved design
  const floatingBtnClass = cn(
    "h-9 px-4 text-sm font-medium",
    "rounded-lg whitespace-nowrap",
    "transition-all duration-300 ease-out",
    "bg-background/95 border border-border/80",
    "text-foreground",
    "active:scale-95"
  );

  // Withdraw button
  const WithdrawBtn = ({ index = 0 }: { index?: number }) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    
    useEffect(() => {
      if (buttonRef.current) {
        optionRefs.current.set(index, buttonRef.current);
        // Set initial state
        buttonRef.current.style.transform = "translateX(-20px) scale(0.9)";
        buttonRef.current.style.opacity = "0";
      }
      return () => {
        optionRefs.current.delete(index);
      };
    }, [index]);

    return (
      <button
        ref={buttonRef}
        className={cn(
          floatingBtnClass,
          "border-emerald-500/60 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
          "hover:opacity-80"
        )}
        style={{
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.25), 0 4px 10px -2px rgba(0, 0, 0, 0.15)",
        }}
        onClick={(e) => {
          e.stopPropagation();
          onWithdraw?.();
          setIsHovered(false);
        }}
      >
        <span className="flex items-center gap-2.5">
          <Undo2 className="h-4 w-4" />
          {t("paymentPlan:paymentActions.withdraw")}
        </span>
      </button>
    );
  };

  // Pay Extra button
  const PayExtraBtn = ({ index = 0 }: { index?: number }) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    
    useEffect(() => {
      if (buttonRef.current) {
        optionRefs.current.set(index, buttonRef.current);
        // Set initial state
        buttonRef.current.style.transform = "translateX(-20px) scale(0.9)";
        buttonRef.current.style.opacity = "0";
      }
      return () => {
        optionRefs.current.delete(index);
      };
    }, [index]);

    return (
      <button
        ref={buttonRef}
        className={cn(
          floatingBtnClass,
          "border-purple-500/60 text-purple-600 dark:text-purple-400 bg-purple-500/10",
          "hover:opacity-80"
        )}
        style={{
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.25), 0 4px 10px -2px rgba(0, 0, 0, 0.15)",
        }}
        onClick={(e) => {
          e.stopPropagation();
          onPayExtra?.();
          setIsHovered(false);
        }}
      >
        <span className="flex items-center gap-2.5">
          <Sparkles className="h-4 w-4" />
          {t("paymentPlan:paymentActions.payExtra")}
        </span>
      </button>
    );
  };

  // Pay Now button
  const PayNowBtn = ({ index = 0 }: { index?: number }) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    
    useEffect(() => {
      if (buttonRef.current) {
        optionRefs.current.set(index, buttonRef.current);
        // Set initial state
        buttonRef.current.style.transform = "translateX(-20px) scale(0.9)";
        buttonRef.current.style.opacity = "0";
      }
      return () => {
        optionRefs.current.delete(index);
      };
    }, [index]);

    return (
      <button
        ref={buttonRef}
        className={cn(
          floatingBtnClass,
          "border-blue-500/60 text-blue-600 dark:text-blue-400 bg-blue-500/10",
          "hover:opacity-80"
        )}
        style={{
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.25), 0 4px 10px -2px rgba(0, 0, 0, 0.15)",
        }}
        onClick={(e) => {
          e.stopPropagation();
          onPayNow?.();
          setIsHovered(false);
        }}
      >
        <span className="flex items-center gap-2.5">
          <DollarSign className="h-4 w-4" />
          {t("paymentPlan:paymentActions.payNow")}
        </span>
      </button>
    );
  };

  // Floating action panel - no container background, just floating buttons
  const FloatingActions = ({ children }: { children: React.ReactNode }) => {
    // Only render if this button is the active one
    if (!isHovered || activeButtonId !== buttonId) return null;

    return createPortal(
      <div
        className="fixed z-[9999] pointer-events-auto"
        style={{
          top: position.top,
          left: position.left,
          transform: "translateY(-50%)",
        }}
        onMouseEnter={() => {
          // Ensure this button is marked as active
          if (activeButtonId !== buttonId) {
            // Hide other button first
            if (activeButtonId) {
              const hideOther = activeButtonCallbacks.get(activeButtonId);
              if (hideOther) hideOther();
            }
            activeButtonId = buttonId;
          }
          setIsHovered(true);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          if (activeButtonId === buttonId) {
            activeButtonId = null;
          }
        }}
      >
        <div className="flex flex-col gap-3 items-start">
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
  }) => {
    useEffect(() => {
      if (slideRef.current) {
        slideRef.current.style.willChange = "transform";
        slideRef.current.style.transform = "translateX(0px)";
        startXRef.current = 0;
      }
    }, []);

    return (
      <div
        ref={buttonRef}
        className="relative inline-flex items-center"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
      {/* Main button with MUCH SLOWER, SMOOTHER, MORE SIGNIFICANT slide to the left */}
      <div
        style={{
          transform: isHovered ? "scale(1.1)" : "scale(1)",
          transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div
          ref={slideRef}
        >
          <div style={{ transition: "none" }}>
            {children}
          </div>
        </div>
      </div>

        <FloatingActions>{actions}</FloatingActions>
      </div>
    );
  };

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
          {t("paymentPlan:paymentActions.addPayment")}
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
          {t("paymentPlan:paymentActions.overduePayNow")}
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
            <span className="text-sm font-semibold text-primary">{t("common:paymentStatus.paid")}</span>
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
              <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">{t("paymentPlan:paymentActions.autoPay")}</span>
              <span className="text-sm font-bold text-blue-800 dark:text-blue-200">${minimumPayment}</span>
            </div>
            <span className="text-xs text-blue-600 dark:text-blue-400">
              {t("paymentPlan:paymentActions.due", {
                day: dueDate,
                suffix: getDueDateSuffix(dueDate),
              })}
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
                {t("paymentPlan:paymentActions.autoPaid")}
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
          <span className="text-sm font-bold text-primary">{t("paymentPlan:paymentActions.completed")}</span>
          <span className="text-xs text-primary/80">{t("common:labels.paidOffCelebration")}</span>
        </div>
      </div>
    );
  }

  // Fallback
  return (
    <Button size="sm" variant="hero" className="w-full sm:w-auto" onClick={onAddPayment}>
      <Plus className="h-3.5 w-3.5 mr-1.5" />
      {t("paymentPlan:paymentActions.addPayment")}
    </Button>
  );
};