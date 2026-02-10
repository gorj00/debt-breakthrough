import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight, ArrowLeft, CreditCard, Target, TrendingUp, Sparkles } from "lucide-react";

interface QuizQuestion {
  id: number;
  question: string;
  subtitle: string;
  icon: React.ElementType;
  iconGradient: string;
  iconBg: string;
  iconBorder: string;
  iconShadow: string;
  sparkleColor: string;
  sparkle2Color: string;
  yesLabel: string;
  noLabel: string;
  yesResult: "avalanche" | "snowball" | null;
  noResult: "avalanche" | "snowball" | null;
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Do you have credit cards with over 20% interest?",
    subtitle: "High-interest debt can cost you thousands over time",
    icon: CreditCard,
    iconGradient: "from-rose-500 to-orange-500",
    iconBg: "bg-rose-500/10",
    iconBorder: "border-rose-500/30",
    iconShadow: "shadow-rose-500/30",
    sparkleColor: "text-amber-400",
    sparkle2Color: "text-rose-400",
    yesLabel: "Yes, I do",
    noLabel: "No, I don't",
    yesResult: "avalanche",
    noResult: null,
  },
  {
    id: 2,
    question: "Do you need quick wins to stay motivated?",
    subtitle: "Some people thrive on visible progress early on",
    icon: Target,
    iconGradient: "from-blue-500 to-cyan-500",
    iconBg: "bg-blue-500/10",
    iconBorder: "border-blue-500/30",
    iconShadow: "shadow-blue-500/30",
    sparkleColor: "text-cyan-400",
    sparkle2Color: "text-blue-400",
    yesLabel: "Yes, definitely",
    noLabel: "Not really",
    yesResult: "snowball",
    noResult: null,
  },
  {
    id: 3,
    question: "Is the interest rate difference between your debts greater than 5%?",
    subtitle: "A large gap means bigger savings with the right strategy",
    icon: TrendingUp,
    iconGradient: "from-emerald-500 to-teal-500",
    iconBg: "bg-emerald-500/10",
    iconBorder: "border-emerald-500/30",
    iconShadow: "shadow-emerald-500/30",
    sparkleColor: "text-amber-400",
    sparkle2Color: "text-emerald-400",
    yesLabel: "Yes, it is",
    noLabel: "No, it's close",
    yesResult: "avalanche",
    noResult: "snowball",
  },
];

interface StrategyQuizProps {
  onResult: (strategy: "snowball" | "avalanche", reason: string) => void;
  onBack: () => void;
}

const reasons: Record<number, Record<string, string>> = {
  0: {
    avalanche: "You have high-interest credit cards above 20%. Avalanche targets these first, saving you the most money over time.",
  },
  1: {
    snowball: "Quick wins keep you motivated! Snowball pays off your smallest debts first so you see progress faster.",
  },
  2: {
    avalanche: "With a significant interest rate gap, Avalanche saves you meaningfully more money — it's worth the patience.",
    snowball: "Your interest rates are similar, so the savings difference is minimal. Snowball's quick wins make it the better choice.",
  },
};

export const StrategyQuiz: React.FC<StrategyQuizProps> = ({ onResult, onBack }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showFinal, setShowFinal] = useState(false);

  const handleAnswer = (answer: "yes" | "no") => {
    const q = QUESTIONS[currentStep];
    setIsAnimating(true);

    setTimeout(() => {
      if (answer === "yes" && q.yesResult) {
        const reason = reasons[currentStep]?.[q.yesResult] || "";
        onResult(q.yesResult, reason);
      } else if (answer === "no" && q.noResult) {
        const reason = reasons[currentStep]?.[q.noResult] || "";
        onResult(q.noResult, reason);
      } else if (currentStep < QUESTIONS.length - 1) {
        setCurrentStep((prev) => prev + 1);
        setIsAnimating(false);
      } else {
        setShowFinal(true);
        setIsAnimating(false);
      }
    }, 300);
  };

  const handleFinalChoice = (strategy: "snowball" | "avalanche") => {
    const reason =
      strategy === "snowball"
        ? "Snowball is perfect if you're new to debt payoff — quick wins build habits and confidence."
        : "Avalanche is ideal for the financially disciplined — you'll save the most in interest over time.";
    onResult(strategy, reason);
  };

  const progressPercent = showFinal
    ? 100
    : ((currentStep + 1) / (QUESTIONS.length + 1)) * 100;

  const currentQ = QUESTIONS[currentStep];
  const Icon = currentQ?.icon;

  return (
    <div className="flex flex-col items-center text-center px-2 py-4 min-h-[380px]">
      {/* Progress bar */}
      <div className="w-full max-w-sm mb-6">
        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-400 transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="flex justify-between mt-1.5">
          <button
            onClick={onBack}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3 w-3" /> Back
          </button>
          <span className="text-xs text-muted-foreground">
            {showFinal ? "Final step" : `Question ${currentStep + 1} of ${QUESTIONS.length}`}
          </span>
        </div>
      </div>

      {/* Question or final */}
      <div
        className={cn(
          "flex-1 flex flex-col items-center justify-center w-full transition-all duration-300",
          isAnimating
            ? "opacity-0 translate-x-8"
            : "opacity-100 translate-x-0"
        )}
      >
        {!showFinal ? (
          <>
            {/* Animated icon — matching payment confirmation style */}
            <div className="relative mb-2">
              {/* Outer ping */}
              <div className={cn("absolute inset-0 rounded-full animate-ping opacity-20", currentQ.iconBg)} style={{ animationDuration: "2s" }} />
              {/* Middle decorative ring */}
              <div className={cn("absolute -inset-3 rounded-full border-4 opacity-30 animate-[spin_6s_linear_infinite]", currentQ.iconBorder)} />
              {/* Main icon circle */}
              <div className={cn(
                "relative w-20 h-20 rounded-full bg-gradient-to-br flex items-center justify-center shadow-lg animate-scale-in",
                currentQ.iconGradient,
                currentQ.iconShadow
              )}>
                <Icon className="h-9 w-9 text-white" />
              </div>
              {/* Sparkle decorations */}
              <Sparkles className={cn("absolute -top-2 -right-2 h-5 w-5 animate-bounce", currentQ.sparkleColor)} style={{ animationDelay: "0.3s" }} />
              <Sparkles className={cn("absolute -bottom-1 -left-3 h-4 w-4 animate-bounce", currentQ.sparkle2Color)} style={{ animationDelay: "0.6s" }} />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground leading-tight mb-2 max-w-md">
              {currentQ.question}
            </h3>
            <p className="text-sm text-muted-foreground mb-8 max-w-sm">
              {currentQ.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
              <button
                onClick={() => handleAnswer("yes")}
                className={cn(
                  "flex-1 group relative p-5 rounded-xl border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10",
                  "hover:border-primary hover:shadow-lg hover:shadow-primary/10 hover:scale-[1.03]",
                  "transition-all duration-200 text-center"
                )}
              >
                <span className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {currentQ.yesLabel}
                </span>
                <ArrowRight className="h-4 w-4 text-primary/50 group-hover:text-primary mx-auto mt-2 transition-all group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => handleAnswer("no")}
                className={cn(
                  "flex-1 group relative p-5 rounded-xl border-2 border-border bg-gradient-to-br from-muted/30 to-muted/50",
                  "hover:border-muted-foreground/50 hover:shadow-lg hover:scale-[1.03]",
                  "transition-all duration-200 text-center"
                )}
              >
                <span className="text-lg font-semibold text-foreground group-hover:text-muted-foreground transition-colors">
                  {currentQ.noLabel}
                </span>
                <ArrowRight className="h-4 w-4 text-muted-foreground/50 group-hover:text-muted-foreground mx-auto mt-2 transition-all group-hover:translate-x-1" />
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Final choice icon */}
            <div className="p-4 rounded-2xl bg-primary/10 mb-5">
              <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-emerald-500">
                <Target className="h-7 w-7 text-white" />
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-2 uppercase tracking-wider font-medium">Still unsure? No worries!</p>
            <h3 className="text-xl sm:text-2xl font-bold text-foreground leading-tight mb-8 max-w-md">
              Pick the approach that feels right for you
            </h3>
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
              <button
                onClick={() => handleFinalChoice("snowball")}
                className={cn(
                  "flex-1 group p-5 rounded-xl border-2 border-blue-500/30 bg-gradient-to-br from-blue-500/5 to-cyan-500/10",
                  "hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10 hover:scale-[1.03]",
                  "transition-all duration-200 text-left"
                )}
              >
                <span className="text-lg font-bold text-foreground">❄️ Snowball</span>
                <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                  Best if you're new to debt payoff — quick wins build confidence
                </p>
              </button>
              <button
                onClick={() => handleFinalChoice("avalanche")}
                className={cn(
                  "flex-1 group p-5 rounded-xl border-2 border-emerald-500/30 bg-gradient-to-br from-emerald-500/5 to-teal-500/10",
                  "hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/10 hover:scale-[1.03]",
                  "transition-all duration-200 text-left"
                )}
              >
                <span className="text-lg font-bold text-foreground">🏔️ Avalanche</span>
                <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                  Best if you're disciplined — save the most in interest
                </p>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
