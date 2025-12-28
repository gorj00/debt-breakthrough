import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import { Snowflake, TrendingDown, Check } from "lucide-react";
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
                    <div className="grid grid-cols-1 gap-4">
                      {methods.map((method) => {
                        const isSelected = field.value === method.value;
                        const Icon = method.icon;
                        
                        return (
                          <button
                            key={method.value}
                            type="button"
                            onClick={() => field.onChange(method.value)}
                            className={cn(
                              "relative flex items-start gap-4 p-4 rounded-xl border-2 transition-all duration-200 text-left",
                              "hover:shadow-md hover:scale-[1.01]",
                              `bg-gradient-to-br ${method.gradient}`,
                              isSelected 
                                ? `${method.borderActive} shadow-md` 
                                : "border-border/50 hover:border-border"
                            )}
                          >
                            {/* Selection indicator */}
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
                            
                            {/* Icon */}
                            <div className={cn(
                              "flex-shrink-0 p-2.5 rounded-lg bg-background/80 backdrop-blur-sm",
                              isSelected && "ring-2 ring-offset-2 ring-offset-transparent",
                              isSelected && method.borderActive.replace("border-", "ring-")
                            )}>
                              <Icon className={cn("h-6 w-6", method.iconColor)} />
                            </div>
                            
                            {/* Content */}
                            <div className="flex-1 pr-6">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-foreground">{method.label}</span>
                                <span className={cn(
                                  "text-xs px-2 py-0.5 rounded-full font-medium",
                                  method.value === "snowball" 
                                    ? "bg-blue-500/20 text-blue-600" 
                                    : "bg-emerald-500/20 text-emerald-600"
                                )}>
                                  {method.highlight}
                                </span>
                              </div>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {method.description}
                              </p>
                            </div>
                          </button>
                        );
                      })}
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
