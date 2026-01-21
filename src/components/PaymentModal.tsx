import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  DollarSign,
  Target,
  TrendingUp,
  Wallet,
  Info,
  CheckCircle2,
  Sparkles,
  AlertTriangle,
  PartyPopper,
  Rocket,
} from "lucide-react";
import { cn } from "@/lib/utils";

type PaymentOption = "planned" | "larger" | "minimum";

interface PaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  debtName: string;
  plannedAmount: number;
  minimumAmount: number;
  isOverdue?: boolean;
  onConfirmPayment: (amount: number, option: PaymentOption) => void;
}

const paymentOptionInfo: Record<PaymentOption, { title: string; description: string }> = {
  planned: {
    title: "Planned Monthly Payment",
    description:
      "This is your strategically calculated payment amount based on your debt payoff plan. Staying on track with planned payments ensures you meet your debt-free date goal.",
  },
  larger: {
    title: "Pay More, Save More",
    description:
      "Making a larger payment reduces your principal faster, which means you'll pay less interest over time. Even small extra amounts can significantly shorten your debt payoff timeline.",
  },
  minimum: {
    title: "Minimum Payment",
    description:
      "This covers only the required minimum. While it keeps you current, most of this goes toward interest. Consider paying more when possible to make real progress.",
  },
};

const successMessages: Record<PaymentOption, { title: string; subtitle: string }> = {
  planned: {
    title: "Right on Track!",
    subtitle: "You're staying consistent with your debt payoff plan.",
  },
  larger: {
    title: "Amazing Progress!",
    subtitle: "That extra payment will save you interest and time!",
  },
  minimum: {
    title: "Payment Recorded",
    subtitle: "You've covered this month's minimum requirement.",
  },
};

export function PaymentModal({
  open,
  onOpenChange,
  debtName,
  plannedAmount,
  minimumAmount,
  isOverdue = false,
  onConfirmPayment,
}: PaymentModalProps) {
  const [selectedOption, setSelectedOption] = useState<PaymentOption>("planned");
  const [customAmount, setCustomAmount] = useState<string>("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [confirmedAmount, setConfirmedAmount] = useState(0);

  // Reset state when modal opens
  useEffect(() => {
    if (open) {
      setSelectedOption("planned");
      setCustomAmount("");
      setShowSuccess(false);
      setConfirmedAmount(0);
    }
  }, [open]);

  const getPaymentAmount = (): number => {
    switch (selectedOption) {
      case "planned":
        return plannedAmount;
      case "larger":
        return parseFloat(customAmount) || plannedAmount;
      case "minimum":
        return minimumAmount;
      default:
        return plannedAmount;
    }
  };

  const handleConfirm = () => {
    const amount = getPaymentAmount();
    setConfirmedAmount(amount);
    setShowSuccess(true);
    onConfirmPayment(amount, selectedOption);
    
    // Auto-close after animation
    setTimeout(() => {
      onOpenChange(false);
    }, 2500);
  };

  const isValidCustomAmount =
    selectedOption !== "larger" ||
    (parseFloat(customAmount) > plannedAmount);

  // Success State View
  if (showSuccess) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[420px] p-0 overflow-hidden bg-background border-border">
          <div className="relative py-12 px-6">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "0.5s" }} />
            </div>

            {/* Success Content */}
            <div className="relative z-10 flex flex-col items-center text-center space-y-6">
              {/* Animated Check Circle */}
              <div className="relative">
                {/* Outer ring animation */}
                <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" style={{ animationDuration: "1.5s" }} />
                {/* Middle ring */}
                <div className="absolute -inset-3 rounded-full border-4 border-primary/30 animate-[spin_3s_linear_infinite]" />
                {/* Inner circle with check */}
                <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary to-emerald-500 flex items-center justify-center shadow-lg shadow-primary/30 animate-scale-in">
                  <CheckCircle2 className="h-10 w-10 text-white animate-fade-in" style={{ animationDelay: "0.2s" }} />
                </div>
                {/* Sparkle decorations */}
                <Sparkles className="absolute -top-2 -right-2 h-5 w-5 text-amber-400 animate-bounce" style={{ animationDelay: "0.3s" }} />
                <Sparkles className="absolute -bottom-1 -left-3 h-4 w-4 text-primary animate-bounce" style={{ animationDelay: "0.5s" }} />
              </div>

              {/* Amount */}
              <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
                <p className="text-4xl font-bold bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
                  ${confirmedAmount.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground mt-1">Payment Added</p>
              </div>

              {/* Success Message */}
              <div className="animate-fade-in space-y-2" style={{ animationDelay: "0.5s" }}>
                <div className="flex items-center justify-center gap-2">
                  {selectedOption === "larger" && <Rocket className="h-5 w-5 text-emerald-500" />}
                  {selectedOption === "planned" && <PartyPopper className="h-5 w-5 text-primary" />}
                  <h3 className="text-xl font-bold text-foreground">
                    {successMessages[selectedOption].title}
                  </h3>
                </div>
                <p className="text-muted-foreground max-w-xs">
                  {successMessages[selectedOption].subtitle}
                </p>
              </div>

              {/* Debt Name */}
              <div className="animate-fade-in px-4 py-2 rounded-full bg-muted/50 border border-border" style={{ animationDelay: "0.7s" }}>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{debtName}</span>
                </p>
              </div>

              {/* Progress indicator */}
              <div className="w-full max-w-[200px] animate-fade-in" style={{ animationDelay: "0.9s" }}>
                <div className="h-1 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-emerald-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ 
                      width: "100%",
                      animation: "slideIn 1.5s ease-out forwards"
                    }} 
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">Closing automatically...</p>
              </div>
            </div>
          </div>

          <style>{`
            @keyframes slideIn {
              from { width: 0%; }
              to { width: 100%; }
            }
          `}</style>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] p-0 overflow-hidden bg-background border-border">
        {/* Header with gradient */}
        <div className={cn(
          "px-6 py-5",
          isOverdue
            ? "bg-gradient-to-r from-amber-500/10 to-orange-500/10 border-b border-amber-200/50"
            : "bg-gradient-to-r from-primary/5 to-primary/10 border-b border-primary/10"
        )}>
          <DialogHeader>
            <div className="flex items-center gap-2">
              {isOverdue && <AlertTriangle className="h-5 w-5 text-amber-600" />}
              <DialogTitle className="text-xl font-bold">
                {isOverdue ? "Overdue Payment" : "Add Payment"}
              </DialogTitle>
            </div>
            <DialogDescription className="text-muted-foreground mt-1">
              {debtName}
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="px-6 py-5 space-y-4">
          {/* Payment Options */}
          <div className="space-y-3">
            {/* Planned Amount - Featured Option */}
            <div
              onClick={() => setSelectedOption("planned")}
              className={cn(
                "relative cursor-pointer rounded-xl p-4 transition-all duration-200 border-2",
                selectedOption === "planned"
                  ? "border-primary bg-gradient-to-r from-primary/5 to-primary/10 shadow-lg shadow-primary/10"
                  : "border-muted hover:border-primary/30 hover:bg-muted/30"
              )}
            >
              {selectedOption === "planned" && (
                <div className="absolute -top-2 -right-2">
                  <div className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    Recommended
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-2.5 rounded-lg",
                    selectedOption === "planned"
                      ? "bg-primary/20"
                      : "bg-muted"
                  )}>
                    <Target className={cn(
                      "h-5 w-5",
                      selectedOption === "planned" ? "text-primary" : "text-muted-foreground"
                    )} />
                  </div>
                  <div>
                    <p className={cn(
                      "font-semibold",
                      selectedOption === "planned" ? "text-primary" : "text-foreground"
                    )}>
                      Pay Planned Amount
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Stay on track with your payoff plan
                    </p>
                  </div>
                </div>
                <div className={cn(
                  "text-right",
                  selectedOption === "planned" ? "text-primary" : "text-foreground"
                )}>
                  <p className="text-2xl font-bold">${plannedAmount}</p>
                </div>
              </div>
              {selectedOption === "planned" && (
                <div className="mt-3 flex items-center justify-center">
                  <CheckCircle2 className="h-4 w-4 text-primary mr-1.5" />
                  <span className="text-sm text-primary font-medium">Selected</span>
                </div>
              )}
            </div>

            {/* Larger Amount Option */}
            <div
              onClick={() => setSelectedOption("larger")}
              className={cn(
                "cursor-pointer rounded-xl p-4 transition-all duration-200 border-2",
                selectedOption === "larger"
                  ? "border-amber-500 bg-gradient-to-r from-amber-50 to-amber-100/50 dark:from-amber-500/10 dark:to-amber-500/5 shadow-lg shadow-amber-500/10"
                  : "border-muted hover:border-amber-300 hover:bg-muted/30"
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-2.5 rounded-lg",
                    selectedOption === "larger"
                      ? "bg-amber-500/20"
                      : "bg-muted"
                  )}>
                    <TrendingUp className={cn(
                      "h-5 w-5",
                      selectedOption === "larger" ? "text-amber-600" : "text-muted-foreground"
                    )} />
                  </div>
                  <div>
                    <p className={cn(
                      "font-semibold",
                      selectedOption === "larger" ? "text-amber-700 dark:text-amber-500" : "text-foreground"
                    )}>
                      Pay Larger Amount
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Pay extra to save on interest
                    </p>
                  </div>
                </div>
                {selectedOption === "larger" && (
                  <CheckCircle2 className="h-5 w-5 text-amber-600" />
                )}
              </div>
              {selectedOption === "larger" && (
                <div className="mt-4 space-y-2">
                  <Label htmlFor="custom-amount" className="text-sm text-amber-700 dark:text-amber-500">
                    Enter amount (more than ${plannedAmount})
                  </Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-amber-600" />
                    <Input
                      id="custom-amount"
                      type="number"
                      placeholder={`${plannedAmount + 50}`}
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="pl-9 border-amber-300 focus-visible:ring-amber-500"
                      min={plannedAmount + 1}
                    />
                  </div>
                  {customAmount && parseFloat(customAmount) <= plannedAmount && (
                    <p className="text-xs text-amber-600 flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3" />
                      Amount must be greater than ${plannedAmount}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Minimum Amount Option */}
            <div
              onClick={() => setSelectedOption("minimum")}
              className={cn(
                "cursor-pointer rounded-xl p-4 transition-all duration-200 border-2",
                selectedOption === "minimum"
                  ? "border-muted-foreground/50 bg-muted/50"
                  : "border-muted hover:border-muted-foreground/30 hover:bg-muted/30"
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-2.5 rounded-lg",
                    selectedOption === "minimum"
                      ? "bg-muted-foreground/20"
                      : "bg-muted"
                  )}>
                    <Wallet className={cn(
                      "h-5 w-5",
                      selectedOption === "minimum" ? "text-muted-foreground" : "text-muted-foreground/70"
                    )} />
                  </div>
                  <div>
                    <p className={cn(
                      "font-semibold",
                      selectedOption === "minimum" ? "text-foreground" : "text-foreground"
                    )}>
                      Pay Minimum Only
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Cover required minimum payment
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <p className={cn(
                    "text-lg font-semibold",
                    selectedOption === "minimum" ? "text-foreground" : "text-muted-foreground"
                  )}>
                    ${minimumAmount}
                  </p>
                  {selectedOption === "minimum" && (
                    <CheckCircle2 className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Info Box */}
          <div className={cn(
            "rounded-lg p-4 flex gap-3",
            selectedOption === "planned" && "bg-primary/5 border border-primary/20",
            selectedOption === "larger" && "bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30",
            selectedOption === "minimum" && "bg-muted border border-muted-foreground/20"
          )}>
            <Info className={cn(
              "h-5 w-5 shrink-0 mt-0.5",
              selectedOption === "planned" && "text-primary",
              selectedOption === "larger" && "text-amber-600",
              selectedOption === "minimum" && "text-muted-foreground"
            )} />
            <div>
              <p className={cn(
                "font-medium text-sm mb-1",
                selectedOption === "planned" && "text-primary",
                selectedOption === "larger" && "text-amber-700 dark:text-amber-500",
                selectedOption === "minimum" && "text-foreground"
              )}>
                {paymentOptionInfo[selectedOption].title}
              </p>
              <p className="text-sm text-muted-foreground">
                {paymentOptionInfo[selectedOption].description}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className="px-6 py-4 border-t bg-muted/30">
          <div className="flex items-center justify-between w-full gap-4">
            <div className="text-left">
              <p className="text-sm text-muted-foreground">Payment Amount</p>
              <p className="text-2xl font-bold text-foreground">
                ${getPaymentAmount().toLocaleString()}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleConfirm}
                disabled={!isValidCustomAmount}
                variant="hero"
                className={cn(
                  "min-w-[140px]",
                  isOverdue && "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
                )}
              >
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Add Payment
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
