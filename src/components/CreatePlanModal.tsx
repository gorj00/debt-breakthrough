import React, { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import { Snowflake, TrendingDown, Check, Sparkles, Lock, HelpCircle, ArrowRight, CheckCircle2, PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";
import { StrategyQuiz } from "@/components/StrategyQuiz";
import { StrategyConfirmation } from "@/components/StrategyConfirmation";
import { ApiHttpError, apiService, EPlanType } from "@/lib/api";

type CreatePlanFormData = {
  name: string;
  method: "snowball" | "avalanche";
};

interface CreatePlanModalProps {
  children: React.ReactNode;
  onPlanCreated?: () => void;
}

type ModalPhase = "form" | "quiz" | "confirmation";

export const CreatePlanModal: React.FC<CreatePlanModalProps> = ({ children, onPlanCreated }) => {
  const { t } = useTranslation(["modals", "common"]);
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<ModalPhase>("form");
  const [quizResult, setQuizResult] = useState<{ strategy: "snowball" | "avalanche"; reason: string } | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [createdPlanName, setCreatedPlanName] = useState("");
  const closeTimerRef = useRef<number | null>(null);

  const createPlanSchema = useMemo(
    () =>
      z.object({
        name: z
          .string()
          .min(1, t("modals:createPlan.validation.nameRequired"))
          .max(50, t("modals:createPlan.validation.nameMax")),
        method: z.enum(["snowball", "avalanche"]),
      }),
    [t],
  );

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const form = useForm<CreatePlanFormData>({
    resolver: zodResolver(createPlanSchema),
    defaultValues: {
      name: "",
      method: undefined as unknown as "snowball" | "avalanche",
    },
  });

  const selectedMethod = form.watch("method");

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setPhase("form");
      setQuizResult(null);
      setShowSuccess(false);
      setCreatedPlanName("");
      form.reset({ name: "", method: undefined as unknown as "snowball" | "avalanche" });
    }
  };

  const onSubmit = async (data: CreatePlanFormData) => {
    const typeByMethod = {
      snowball: EPlanType.SNOWBALL,
      avalanche: EPlanType.AVALANCHE,
      "ai-dynamic": EPlanType.AI_DYNAMIC,
    } as const;
    const type = typeByMethod[data.method];
    try {
      await apiService.createPlan({ name: data.name, type });
      setCreatedPlanName(data.name);
      setShowSuccess(true);
      onPlanCreated?.();
      closeTimerRef.current = window.setTimeout(() => {
        handleOpenChange(false);
      }, 1800);
    } catch (error) {
      if (error instanceof ApiHttpError) {
        if (error.errorCode === "E014") {
          toast({
            title: t("modals:createPlan.toast.title"),
            description: t("modals:createPlan.toast.duplicateName"),
            variant: "destructive",
          });
          return;
        }
        if (error.errorCode === "E001") {
          toast({
            title: t("modals:createPlan.toast.title"),
            description: t("modals:createPlan.toast.lifetimeLimit"),
            variant: "destructive",
          });
          return;
        }
        if (error.errorCode === "E002") {
          toast({
            title: t("modals:createPlan.toast.title"),
            description: t("modals:createPlan.toast.monthlyLimit"),
            variant: "destructive",
          });
          return;
        }
      }
      toast({
        title: t("modals:createPlan.toast.title"),
        description: t("common:errors.requestNotSuccessful"),
        variant: "destructive",
      });
    }
  };

  const handleQuizResult = (strategy: "snowball" | "avalanche", reason: string) => {
    setQuizResult({ strategy, reason });
    setPhase("confirmation");
  };

  const handleConfirmationContinue = () => {
    if (quizResult) {
      form.setValue("method", quizResult.strategy);
    }
    setPhase("form");
  };

  const methods = useMemo(
    () => [
      {
        value: "snowball" as const,
        labelKey: "common:strategy.snowball",
        icon: Snowflake,
        descriptionKey: "modals:changeStrategy.snowballDescription",
        gradient: "from-blue-500/10 to-cyan-500/10",
        borderActive: "border-blue-500",
        iconColor: "text-blue-500",
        pros: [
          t("modals:changeStrategy.pros.quickWins"),
          t("modals:changeStrategy.pros.simple"),
        ],
        cons: [t("modals:createPlan.strategyPros.snowballMoreInterest")],
        disabled: false,
      },
      {
        value: "avalanche" as const,
        labelKey: "common:strategy.avalanche",
        icon: TrendingDown,
        descriptionKey: "modals:changeStrategy.avalancheDescription",
        gradient: "from-emerald-500/10 to-teal-500/10",
        borderActive: "border-emerald-500",
        iconColor: "text-emerald-500",
        pros: [
          t("modals:changeStrategy.pros.savesInterest"),
          t("modals:changeStrategy.pros.mathematicallyOptimal"),
        ],
        cons: [t("modals:createPlan.strategyPros.avalancheSlower")],
        disabled: false,
      },
      {
        value: "ai-dynamic" as const,
        labelKey: "common:strategy.aiDynamic",
        icon: Sparkles,
        descriptionKey: "modals:changeStrategy.aiDynamicDescription",
        gradient: "",
        borderActive: "border-muted-foreground/50",
        iconColor: "text-muted-foreground",
        pros: [
          t("modals:createPlan.strategyPros.aiOutperforms"),
          t("modals:createPlan.strategyPros.aiMaxSavings"),
          t("modals:createPlan.strategyPros.aiAdjusts"),
        ],
        cons: [] as string[],
        disabled: true,
      },
    ],
    [t],
  );

  if (showSuccess) {
    return (
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>{children}</DialogTrigger>
        <DialogContent className="sm:max-w-[420px] p-0 overflow-hidden bg-background border-border">
          <div className="relative py-12 px-6">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "0.5s" }} />
            </div>

            <div className="relative z-10 flex flex-col items-center text-center space-y-6">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" style={{ animationDuration: "1.5s" }} />
                <div className="absolute -inset-3 rounded-full border-4 border-primary/30 animate-[spin_3s_linear_infinite]" />
                <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary to-emerald-500 flex items-center justify-center shadow-lg shadow-primary/30 animate-scale-in">
                  <CheckCircle2 className="h-10 w-10 text-white animate-fade-in" style={{ animationDelay: "0.2s" }} />
                </div>
                <Sparkles className="absolute -top-2 -right-2 h-5 w-5 text-amber-400 animate-bounce" style={{ animationDelay: "0.3s" }} />
                <PartyPopper className="absolute -bottom-1 -left-3 h-4 w-4 text-primary animate-bounce" style={{ animationDelay: "0.5s" }} />
              </div>

              <div className="animate-fade-in space-y-2" style={{ animationDelay: "0.3s" }}>
                <h3 className="text-xl font-bold text-foreground">{t("modals:createPlan.successTitle")}</h3>
                <p className="text-muted-foreground max-w-xs">{t("modals:createPlan.successDescription")}</p>
              </div>

              <div className="animate-fade-in px-4 py-2 rounded-full bg-muted/50 border border-border" style={{ animationDelay: "0.5s" }}>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{createdPlanName}</span>
                </p>
              </div>

              <div className="w-full max-w-[200px] animate-fade-in" style={{ animationDelay: "0.7s" }}>
                <div className="h-1 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-emerald-500 rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: "100%",
                      animation: "slideIn 1.3s ease-out forwards",
                    }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">{t("common:closingAutomatically")}</p>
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
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[580px]">
        {phase === "quiz" && <StrategyQuiz onResult={handleQuizResult} onBack={() => setPhase("form")} />}

        {phase === "confirmation" && quizResult && (
          <StrategyConfirmation
            strategy={quizResult.strategy}
            reason={quizResult.reason}
            onContinue={handleConfirmationContinue}
          />
        )}

        {phase === "form" && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">{t("modals:createPlan.title")}</DialogTitle>
              <DialogDescription>{t("modals:createPlan.description")}</DialogDescription>
            </DialogHeader>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base">{t("modals:createPlan.planName")}</FormLabel>
                      <FormControl>
                        <Input placeholder={t("modals:createPlan.planNamePlaceholder")} className="h-12 text-base" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="method"
                  render={({ field }) => (
                    <FormItem className="space-y-4">
                      <FormLabel className="text-base">{t("modals:createPlan.payoffMethod")}</FormLabel>
                      <FormControl>
                        <div className="grid grid-cols-1 gap-3">
                          <button
                            type="button"
                            onClick={() => setPhase("quiz")}
                            className={cn(
                              "group flex items-center gap-3 p-4 rounded-xl border-2 border-dashed border-primary/30",
                              "bg-gradient-to-r from-primary/5 via-transparent to-primary/5",
                              "hover:border-primary/60 hover:shadow-md hover:shadow-primary/5",
                              "transition-all duration-300 text-left",
                            )}
                          >
                            <div className="flex-shrink-0 p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                              <HelpCircle className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <span className="font-semibold text-foreground text-sm">
                                {t("modals:createPlan.helpChooseTitle")}
                              </span>
                              <p className="text-xs text-muted-foreground">{t("modals:createPlan.helpChooseDescription")}</p>
                            </div>
                            <ArrowRight className="h-4 w-4 text-primary/50 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                          </button>

                          <TooltipProvider delayDuration={0}>
                            {methods.map((method) => {
                              const isSelected = field.value === method.value;
                              const Icon = method.icon;

                              const cardContent = (
                                <div
                                  className={cn(
                                    "relative flex items-start gap-4 p-4 rounded-xl border-2 transition-all duration-200 text-left",
                                    method.disabled
                                      ? "opacity-70 cursor-not-allowed bg-muted/50 border-muted-foreground/20"
                                      : "hover:shadow-md hover:scale-[1.01] cursor-pointer",
                                    !method.disabled && `bg-gradient-to-br ${method.gradient}`,
                                    !method.disabled && isSelected
                                      ? `${method.borderActive} shadow-md`
                                      : !method.disabled && "border-border/50 hover:border-border",
                                  )}
                                >
                                  {method.disabled && (
                                    <Badge className="absolute top-3 right-3 bg-muted-foreground/80 text-background border-0 gap-1">
                                      <Lock className="h-3 w-3" />
                                      {t("common:actions.pro")}
                                    </Badge>
                                  )}

                                  {!method.disabled && (
                                    <div
                                      className={cn(
                                        "absolute top-3 right-3 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all",
                                        isSelected ? `${method.borderActive} bg-background` : "border-muted-foreground/30",
                                      )}
                                    >
                                      {isSelected && <Check className={cn("h-3 w-3", method.iconColor)} />}
                                    </div>
                                  )}

                                  <div
                                    className={cn(
                                      "flex-shrink-0 p-2.5 rounded-lg bg-background/80 backdrop-blur-sm",
                                      !method.disabled && isSelected && "ring-2 ring-offset-2 ring-offset-transparent",
                                      !method.disabled && isSelected && method.borderActive.replace("border-", "ring-"),
                                    )}
                                  >
                                    <Icon className={cn("h-5 w-5", method.iconColor)} />
                                  </div>

                                  <div className="flex-1 pr-8">
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className="font-semibold text-foreground">{t(method.labelKey)}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                                      {t(method.descriptionKey)}
                                    </p>

                                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                                      {method.pros.map((pro, i) => (
                                        <span key={i} className={method.disabled ? "text-muted-foreground" : "text-emerald-600"}>
                                          + {pro}
                                        </span>
                                      ))}
                                      {method.cons.map((con, i) => (
                                        <span key={i} className="text-amber-600">
                                          − {con}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              );

                              if (method.disabled) {
                                return (
                                  <Tooltip key={method.value}>
                                    <TooltipTrigger asChild>
                                      <div>{cardContent}</div>
                                    </TooltipTrigger>
                                    <TooltipContent side="top" className="max-w-[200px]">
                                      <p>{t("modals:changeStrategy.proTooltip")}</p>
                                    </TooltipContent>
                                  </Tooltip>
                                );
                              }

                              return (
                                <button key={method.value} type="button" onClick={() => field.onChange(method.value)}>
                                  {cardContent}
                                </button>
                              );
                            })}
                          </TooltipProvider>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <DialogFooter className="gap-2 sm:gap-0">
                  <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
                    {t("common:actions.cancel")}
                  </Button>
                  <Button type="submit" variant="hero" disabled={!selectedMethod}>
                    {t("modals:createPlan.submit")}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
