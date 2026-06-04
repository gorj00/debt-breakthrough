import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { ArrowRight, ArrowLeft, CreditCard, Target, TrendingUp, Sparkles } from "lucide-react";

interface QuizQuestion {
  id: number;
  questionKey: string;
  subtitleKey: string;
  icon: React.ElementType;
  iconGradient: string;
  iconBg: string;
  iconBorder: string;
  iconShadow: string;
  sparkleColor: string;
  sparkle2Color: string;
  yesLabelKey: string;
  noLabelKey: string;
  yesResult: "avalanche" | "snowball" | null;
  noResult: "avalanche" | "snowball" | null;
  yesReasonKey?: string;
  noReasonKey?: string;
}

const QUESTION_CONFIG: Omit<QuizQuestion, "questionKey" | "subtitleKey" | "yesLabelKey" | "noLabelKey" | "yesReasonKey" | "noReasonKey">[] = [
  {
    id: 1,
    icon: CreditCard,
    iconGradient: "from-rose-500 to-orange-500",
    iconBg: "bg-rose-500/10",
    iconBorder: "border-rose-500/30",
    iconShadow: "shadow-rose-500/30",
    sparkleColor: "text-amber-400",
    sparkle2Color: "text-rose-400",
    yesResult: "avalanche",
    noResult: null,
  },
  {
    id: 2,
    icon: Target,
    iconGradient: "from-blue-500 to-cyan-500",
    iconBg: "bg-blue-500/10",
    iconBorder: "border-blue-500/30",
    iconShadow: "shadow-blue-500/30",
    sparkleColor: "text-cyan-400",
    sparkle2Color: "text-blue-400",
    yesResult: "snowball",
    noResult: null,
  },
  {
    id: 3,
    icon: TrendingUp,
    iconGradient: "from-emerald-500 to-teal-500",
    iconBg: "bg-emerald-500/10",
    iconBorder: "border-emerald-500/30",
    iconShadow: "shadow-emerald-500/30",
    sparkleColor: "text-amber-400",
    sparkle2Color: "text-emerald-400",
    yesResult: "avalanche",
    noResult: "snowball",
  },
];

interface StrategyQuizProps {
  onResult: (strategy: "snowball" | "avalanche", reason: string) => void;
  onBack: () => void;
}

export const StrategyQuiz: React.FC<StrategyQuizProps> = ({ onResult, onBack }) => {
  const { t } = useTranslation("modals");
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showFinal, setShowFinal] = useState(false);

  const questions: QuizQuestion[] = useMemo(
    () => [
      {
        ...QUESTION_CONFIG[0],
        questionKey: "modals:strategyQuiz.q1",
        subtitleKey: "modals:strategyQuiz.q1Subtitle",
        yesLabelKey: "modals:strategyQuiz.q1Yes",
        noLabelKey: "modals:strategyQuiz.q1No",
        yesReasonKey: "modals:strategyQuiz.reasons.highApr",
      },
      {
        ...QUESTION_CONFIG[1],
        questionKey: "modals:strategyQuiz.q2",
        subtitleKey: "modals:strategyQuiz.q2Subtitle",
        yesLabelKey: "modals:strategyQuiz.q2Yes",
        noLabelKey: "modals:strategyQuiz.q2No",
        yesReasonKey: "modals:strategyQuiz.reasons.motivation",
      },
      {
        ...QUESTION_CONFIG[2],
        questionKey: "modals:strategyQuiz.q3",
        subtitleKey: "modals:strategyQuiz.q3Subtitle",
        yesLabelKey: "modals:strategyQuiz.q3Yes",
        noLabelKey: "modals:strategyQuiz.q3No",
        yesReasonKey: "modals:strategyQuiz.reasons.rateGapAvalanche",
        noReasonKey: "modals:strategyQuiz.reasons.rateGapSnowball",
      },
    ],
    [],
  );

  const handleAnswer = (answer: "yes" | "no") => {
    const q = questions[currentStep];
    setIsAnimating(true);

    setTimeout(() => {
      if (answer === "yes" && q.yesResult) {
        const reason = q.yesReasonKey ? t(q.yesReasonKey) : "";
        onResult(q.yesResult, reason);
      } else if (answer === "no" && q.noResult) {
        const reason = q.noReasonKey ? t(q.noReasonKey) : "";
        onResult(q.noResult, reason);
      } else if (currentStep < questions.length - 1) {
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
        ? t("modals:strategyQuiz.reasons.snowballDefault")
        : t("modals:strategyQuiz.reasons.avalancheDefault");
    onResult(strategy, reason);
  };

  const progressPercent = showFinal ? 100 : ((currentStep + 1) / (questions.length + 1)) * 100;

  const currentQ = questions[currentStep];
  const Icon = currentQ?.icon;

  return (
    <div className="flex flex-col items-center text-center px-2 py-4 min-h-[380px]">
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
            <ArrowLeft className="h-3 w-3" /> {t("modals:strategyQuiz.back")}
          </button>
          <span className="text-xs text-muted-foreground">
            {showFinal
              ? t("modals:strategyQuiz.finalStep")
              : t("modals:strategyQuiz.questionProgress", {
                  current: currentStep + 1,
                  total: questions.length,
                })}
          </span>
        </div>
      </div>

      <div
        className={cn(
          "flex-1 flex flex-col items-center justify-center w-full transition-all duration-300",
          isAnimating ? "opacity-0 translate-x-8" : "opacity-100 translate-x-0",
        )}
      >
        {!showFinal ? (
          <>
            <div className="relative mb-2">
              <div className={cn("absolute inset-0 rounded-full animate-ping opacity-20", currentQ.iconBg)} style={{ animationDuration: "2s" }} />
              <div className={cn("absolute -inset-3 rounded-full border-4 opacity-30 animate-[spin_6s_linear_infinite]", currentQ.iconBorder)} />
              <div
                className={cn(
                  "relative w-20 h-20 rounded-full bg-gradient-to-br flex items-center justify-center shadow-lg animate-scale-in",
                  currentQ.iconGradient,
                  currentQ.iconShadow,
                )}
              >
                <Icon className="h-9 w-9 text-white" />
              </div>
              <Sparkles className={cn("absolute -top-2 -right-2 h-5 w-5 animate-bounce", currentQ.sparkleColor)} style={{ animationDelay: "0.3s" }} />
              <Sparkles className={cn("absolute -bottom-1 -left-3 h-4 w-4 animate-bounce", currentQ.sparkle2Color)} style={{ animationDelay: "0.6s" }} />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground leading-tight mb-2 max-w-md">
              {t(currentQ.questionKey)}
            </h3>
            <p className="text-sm text-muted-foreground mb-8 max-w-sm">{t(currentQ.subtitleKey)}</p>

            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
              <button
                onClick={() => handleAnswer("yes")}
                className={cn(
                  "flex-1 group relative p-5 rounded-xl border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10",
                  "hover:border-primary hover:shadow-lg hover:shadow-primary/10 hover:scale-[1.03]",
                  "transition-all duration-200 text-center",
                )}
              >
                <span className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {t(currentQ.yesLabelKey)}
                </span>
                <ArrowRight className="h-4 w-4 text-primary/50 group-hover:text-primary mx-auto mt-2 transition-all group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => handleAnswer("no")}
                className={cn(
                  "flex-1 group relative p-5 rounded-xl border-2 border-border bg-gradient-to-br from-muted/30 to-muted/50",
                  "hover:border-muted-foreground/50 hover:shadow-lg hover:scale-[1.03]",
                  "transition-all duration-200 text-center",
                )}
              >
                <span className="text-lg font-semibold text-foreground group-hover:text-muted-foreground transition-colors">
                  {t(currentQ.noLabelKey)}
                </span>
                <ArrowRight className="h-4 w-4 text-muted-foreground/50 group-hover:text-muted-foreground mx-auto mt-2 transition-all group-hover:translate-x-1" />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="p-4 rounded-2xl bg-primary/10 mb-5">
              <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-emerald-500">
                <Target className="h-7 w-7 text-white" />
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-2 uppercase tracking-wider font-medium">
              {t("modals:strategyQuiz.stillUnsure")}
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-foreground leading-tight mb-8 max-w-md">
              {t("modals:strategyQuiz.pickApproach")}
            </h3>
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
              <button
                onClick={() => handleFinalChoice("snowball")}
                className={cn(
                  "flex-1 group p-5 rounded-xl border-2 border-blue-500/30 bg-gradient-to-br from-blue-500/5 to-cyan-500/10",
                  "hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10 hover:scale-[1.03]",
                  "transition-all duration-200 text-left",
                )}
              >
                <span className="text-lg font-bold text-foreground">{t("modals:strategyQuiz.snowballPick")}</span>
                <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                  {t("modals:strategyQuiz.snowballPickDescription")}
                </p>
              </button>
              <button
                onClick={() => handleFinalChoice("avalanche")}
                className={cn(
                  "flex-1 group p-5 rounded-xl border-2 border-emerald-500/30 bg-gradient-to-br from-emerald-500/5 to-teal-500/10",
                  "hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/10 hover:scale-[1.03]",
                  "transition-all duration-200 text-left",
                )}
              >
                <span className="text-lg font-bold text-foreground">{t("modals:strategyQuiz.avalanchePick")}</span>
                <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                  {t("modals:strategyQuiz.avalanchePickDescription")}
                </p>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
