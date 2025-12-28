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
import { Snowflake, TrendingDown, Check, Sparkles, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

// Form validation schema
const createPlanSchema = z.object({
  name: z.string().min(1, "Plan name is required").max(50, "Plan name must be less than 50 characters"),
  method: z.enum(["snowball", "avalanche"]),
});

type CreatePlanFormData = z.infer<typeof createPlanSchema>;

interface CreatePlanModalProps {
  children: React.ReactNode;
  onPlanCreated?: (data: CreatePlanFormData) => void;
}

export const CreatePlanModal: React.FC<CreatePlanModalProps> = ({ children, onPlanCreated }) => {
  const [open, setOpen] = useState(false);
  
  const form = useForm<CreatePlanFormData>({
    resolver: zodResolver(createPlanSchema),
    defaultValues: {
      name: "",
      method: "snowball",
    },
  });

  const selectedMethod = form.watch("method");

  const onSubmit = (data: CreatePlanFormData) => {
    console.log("New plan data:", data);
    toast({
      title: "Plan Created Successfully",
      description: `"${data.name}" has been created using the ${data.method} method.`,
    });
    onPlanCreated?.(data);
    setOpen(false);
    form.reset();
  };

  const methods = [
    {
      value: "snowball" as const,
      label: "Snowball",
      icon: Snowflake,
      description: "Pay off smallest debts first for quick wins and motivation.",
      highlight: "Best for staying motivated",
      gradient: "from-blue-500/10 to-cyan-500/10",
      borderActive: "border-blue-500",
      iconColor: "text-blue-500",
      pros: ["Quick wins boost motivation", "Simple to follow"],
      cons: ["May pay more interest overall"],
      disabled: false,
    },
    {
      value: "avalanche" as const,
      label: "Avalanche",
      icon: TrendingDown,
      description: "Pay off highest interest debts first to save the most money.",
      highlight: "Best for saving money",
      gradient: "from-emerald-500/10 to-teal-500/10",
      borderActive: "border-emerald-500",
      iconColor: "text-emerald-500",
      pros: ["Saves most on interest", "Mathematically optimal"],
      cons: ["Results take longer to see"],
      disabled: false,
    },
    {
      value: "ai-dynamic" as const,
      label: "AI Dynamic",
      icon: Sparkles,
      description: "AI analyzes your situation and dynamically adjusts strategy.",
      highlight: "Best for optimization",
      gradient: "from-violet-500/5 to-purple-500/5",
      borderActive: "border-violet-500",
      iconColor: "text-violet-400",
      pros: ["Adapts to your behavior", "Personalized approach"],
      cons: ["Requires Pro subscription"],
      disabled: true,
    },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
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
                      <TooltipProvider delayDuration={0}>
                        {methods.map((method) => {
                          const isSelected = field.value === method.value;
                          const Icon = method.icon;
                          
                          const cardContent = (
                            <div
                              className={cn(
                                "relative flex items-start gap-4 p-4 rounded-xl border-2 transition-all duration-200 text-left",
                                method.disabled 
                                  ? "opacity-50 cursor-not-allowed bg-muted/30 border-border/30" 
                                  : "hover:shadow-md hover:scale-[1.01] cursor-pointer",
                                !method.disabled && `bg-gradient-to-br ${method.gradient}`,
                                !method.disabled && isSelected 
                                  ? `${method.borderActive} shadow-md` 
                                  : !method.disabled && "border-border/50 hover:border-border"
                              )}
                            >
                              {/* PRO badge for disabled */}
                              {method.disabled && (
                                <Badge className="absolute top-3 right-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white border-0 gap-1">
                                  <Lock className="h-3 w-3" />
                                  PRO
                                </Badge>
                              )}
                              
                              {/* Selection indicator for enabled options */}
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
                              
                              {/* Icon */}
                              <div className={cn(
                                "flex-shrink-0 p-2.5 rounded-lg bg-background/80 backdrop-blur-sm",
                                !method.disabled && isSelected && "ring-2 ring-offset-2 ring-offset-transparent",
                                !method.disabled && isSelected && method.borderActive.replace("border-", "ring-")
                              )}>
                                <Icon className={cn("h-5 w-5", method.iconColor)} />
                              </div>
                              
                              {/* Content */}
                              <div className="flex-1 pr-8">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-semibold text-foreground">{method.label}</span>
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                                  {method.description}
                                </p>
                                
                                {/* Pros & Cons */}
                                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                                  {method.pros.map((pro, i) => (
                                    <span key={i} className="text-emerald-600">+ {pro}</span>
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
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="hero">
                Create Plan
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
