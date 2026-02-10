import React, { useState } from "react";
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
import { Snowflake, TrendingDown, Check, Sparkles, Lock, HelpCircle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { StrategyQuiz } from "@/components/StrategyQuiz";
import { StrategyConfirmation } from "@/components/StrategyConfirmation";

const createPlanSchema = z.object({
  name: z.string().min(1, "Plan name is required").max(50, "Plan name must be less than 50 characters"),
  method: z.enum(["snowball", "avalanche"]),
});

type CreatePlanFormData = z.infer<typeof createPlanSchema>;

interface CreatePlanModalProps {
  children: React.ReactNode;
  onPlanCreated?: (data: CreatePlanFormData) => void;
}

type ModalPhase = "form" | "quiz" | "confirmation";

export const CreatePlanModal: React.FC<CreatePlanModalProps> = ({ children, onPlanCreated }) => {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<ModalPhase>("form");
  const [quizResult, setQuizResult] = useState<{ strategy: "snowball" | "avalanche"; reason: string } | null>(null);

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
      setPhase("form");
      setQuizResult(null);
      form.reset({ name: "", method: undefined as unknown as "snowball" | "avalanche" });
    }
  };

  const onSubmit = (data: CreatePlanFormData) => {
    toast({
      title: "Plan Created Successfully",
      description: `"${data.name}" has been created using the ${data.method} method.`,
    });
    onPlanCreated?.(data);
    handleOpenChange(false);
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

  const methods = [
    {
      value: "snowball" as const,
      label: "Snowball",
      icon: Snowflake,
      description: "Pay off smallest debts first for quick wins and motivation.",
      gradient: "from-blue-500/10 to-cyan-500/10",
      borderActive: "border-blue-500",
      iconColor: "text-blue-500",
      pros: ["Quick wins boost motivation", "Simple to follow"],
      cons: ["May pay more interest than Avalanche"],
      disabled: false,
    },
    {
      value: "avalanche" as const,
      label: "Avalanche",
      icon: TrendingDown,
      description: "Pay off highest interest debts first to save the most money.",
      gradient: "from-emerald-500/10 to-teal-500/10",
      borderActive: "border-emerald-500",
      iconColor: "text-emerald-500",
      pros: ["Saves more in interest", "Mathematically optimal"],
      cons: ["Results take longer to see than Snowball"],
      disabled: false,
    },
    {
      value: "ai-dynamic" as const,
      label: "AI Dynamic",
      icon: Sparkles,
      description: "AI analyzes your situation and dynamically adjusts strategy.",
      gradient: "",
      borderActive: "border-muted-foreground/50",
      iconColor: "text-muted-foreground",
      pros: ["Outperforms Snowball & Avalanche", "Maximizes overall savings", "Adjusts monthly for best results"],
      cons: [],
      disabled: true,
    },
  ];

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[580px]">
        {phase === "quiz" && (
          <StrategyQuiz
            onResult={handleQuizResult}
            onBack={() => setPhase("form")}
          />
        )}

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
              <DialogTitle className="text-2xl">Create New Plan</DialogTitle>
              <DialogDescription>
                Name your plan and choose a payoff strategy to get started.
              </DialogDescription>
            </DialogHeader>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base">Plan Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Debt Freedom Journey"
                          className="h-12 text-base"
                          {...field}
                        />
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
                      <FormLabel className="text-base">Payoff Method</FormLabel>
                      <FormControl>
                        <div className="grid grid-cols-1 gap-3">
                          {/* Help me choose box */}
                          <button
                            type="button"
                            onClick={() => setPhase("quiz")}
                            className={cn(
                              "group flex items-center gap-3 p-4 rounded-xl border-2 border-dashed border-primary/30",
                              "bg-gradient-to-r from-primary/5 via-transparent to-primary/5",
                              "hover:border-primary/60 hover:shadow-md hover:shadow-primary/5",
                              "transition-all duration-300 text-left"
                            )}
                          >
                            <div className="flex-shrink-0 p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                              <HelpCircle className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <span className="font-semibold text-foreground text-sm">
                                Not sure which to pick?
                              </span>
                              <p className="text-xs text-muted-foreground">
                                Answer a few quick questions and we'll find your best fit
                              </p>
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
                                      : !method.disabled && "border-border/50 hover:border-border"
                                  )}
                                >
                                  {method.disabled && (
                                    <Badge className="absolute top-3 right-3 bg-muted-foreground/80 text-background border-0 gap-1">
                                      <Lock className="h-3 w-3" />
                                      PRO
                                    </Badge>
                                  )}

                                  {!method.disabled && (
                                    <div className={cn(
                                      "absolute top-3 right-3 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all",
                                      isSelected
                                        ? `${method.borderActive} bg-background`
                                        : "border-muted-foreground/30"
                                    )}>
                                      {isSelected && (
                                        <Check className={cn("h-3 w-3", method.iconColor)} />
                                      )}
                                    </div>
                                  )}

                                  <div className={cn(
                                    "flex-shrink-0 p-2.5 rounded-lg bg-background/80 backdrop-blur-sm",
                                    !method.disabled && isSelected && "ring-2 ring-offset-2 ring-offset-transparent",
                                    !method.disabled && isSelected && method.borderActive.replace("border-", "ring-")
                                  )}>
                                    <Icon className={cn("h-5 w-5", method.iconColor)} />
                                  </div>

                                  <div className="flex-1 pr-8">
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className="font-semibold text-foreground">{method.label}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                                      {method.description}
                                    </p>

                                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                                      {method.pros.map((pro, i) => (
                                        <span key={i} className={method.disabled ? "text-muted-foreground" : "text-emerald-600"}>+ {pro}</span>
                                      ))}
                                      {method.cons.map((con, i) => (
                                        <span key={i} className="text-amber-600">− {con}</span>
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
                                      <p>Upgrade to Pro to unlock AI-powered dynamic debt optimization</p>
                                    </TooltipContent>
                                  </Tooltip>
                                );
                              }

                              return (
                                <button
                                  key={method.value}
                                  type="button"
                                  onClick={() => field.onChange(method.value)}
                                >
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
                    Cancel
                  </Button>
                  <Button type="submit" variant="hero" disabled={!selectedMethod}>
                    Create Plan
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
