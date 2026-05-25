import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import {
  ApiHttpError,
  apiService,
  type CreateDebtIn,
  ECompoundingFrequency,
  EDebtType,
  EPayoffFrequency,
} from "@/lib/api";

const DEBT_TYPE_LABELS: Record<EDebtType, string> = {
  [EDebtType.CREDIT_CARD]: "Credit card",
  [EDebtType.STUDENT_LOAN]: "Student loan",
  [EDebtType.AUTO_LOAN]: "Auto loan",
  [EDebtType.FAMILY_LOAN]: "Family loan",
  [EDebtType.FRIENDS_LOAN]: "Friends loan",
  [EDebtType.EMPLOYEE_LOAN]: "Employee loan",
  [EDebtType.LOAN]: "Other Loan",
  [EDebtType.MORTGAGE]: "Mortgage",
  [EDebtType.MEDICAL_LOAN]: "Medical loan",
  [EDebtType.OTHER]: "Other",
};

function percentInputToRatio(percent: number): number {
  return Math.round((percent / 100) * 10000) / 10000;
}

const addDebtSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  debtType: z.nativeEnum(EDebtType),
  originalBalance: z.string().min(1, "Original balance is required"),
  currentBalance: z.string().min(1, "Current balance is required"),
  minimumPayment: z.string().min(1, "Minimum payment is required"),
  interestRate: z.string().min(1, "Interest rate is required"),
  dueDate: z.string().min(1, "Due date is required"),
  lumpSumFee: z.string().optional(),
  autopay: z.boolean(),
});

type AddDebtFormData = z.infer<typeof addDebtSchema>;

interface AddNewDebtModalProps {
  children: React.ReactNode;
  planId: number;
  onDebtCreated?: () => void;
}

export const AddNewDebtModal: React.FC<AddNewDebtModalProps> = ({ children, planId, onDebtCreated }) => {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<AddDebtFormData>({
    resolver: zodResolver(addDebtSchema),
    defaultValues: {
      name: "",
      debtType: EDebtType.CREDIT_CARD,
      originalBalance: "",
      currentBalance: "",
      minimumPayment: "",
      interestRate: "",
      dueDate: "15",
      lumpSumFee: "",
      autopay: false,
    },
  });

  const onSubmit = async (data: AddDebtFormData) => {
    if (!Number.isFinite(planId)) {
      toast({
        title: "Could not add debt",
        description: "Invalid plan.",
        variant: "destructive",
      });
      return;
    }

    const originalBalance = parseFloat(data.originalBalance);
    const currentBalance = parseFloat(data.currentBalance);
    const minimumPayment = parseFloat(data.minimumPayment);
    const interestPercent = parseFloat(data.interestRate);
    const monthlyDueDate = parseInt(data.dueDate, 10);

    if (
      [originalBalance, currentBalance, minimumPayment, interestPercent, monthlyDueDate].some(
        (n) => Number.isNaN(n),
      )
    ) {
      toast({
        title: "Could not add debt",
        description: "Please enter valid numbers.",
        variant: "destructive",
      });
      return;
    }

    const payload: CreateDebtIn = {
      name: data.name.trim(),
      originalBalance,
      currentBalance,
      interestRate: percentInputToRatio(interestPercent),
      debtType: data.debtType,
      compoundingFrequency: ECompoundingFrequency.ANNUALLY,
      payoffFrequency: EPayoffFrequency.MONTHLY,
      minimumPayment,
      monthlyDueDate,
      autoPayoff: data.autopay,
    };

    const lumpStr =
      data.lumpSumFee === undefined || data.lumpSumFee === null ? "" : String(data.lumpSumFee).trim();
    if (lumpStr.length > 0) {
      const lumpPercent = parseFloat(lumpStr);
      if (Number.isNaN(lumpPercent)) {
        toast({
          title: "Could not add debt",
          description: "Please enter a valid lump-sum fee.",
          variant: "destructive",
        });
        return;
      }
      payload.lumpSumFeeRate = percentInputToRatio(lumpPercent);
    }

    setSubmitting(true);
    try {
      await apiService.createDebt(planId, payload);
      setOpen(false);
      form.reset();
      onDebtCreated?.();
    } catch (error) {
      if (error instanceof ApiHttpError) {
        const code = error.errorCode;
        if (code === "E006") {
          toast({
            title: "Could not add debt",
            description: "Invalid monthly due date.",
            variant: "destructive",
          });
          return;
        }
        if (code === "E010") {
          toast({
            title: "Could not add debt",
            description: "Plan not found.",
            variant: "destructive",
          });
          return;
        }
        if (code === "E003") {
          toast({
            title: "Could not add debt",
            description: "You have reached the maximum number of debts for this plan.",
            variant: "destructive",
          });
          return;
        }
        if (code === "E009") {
          toast({
            title: "Could not add debt",
            description: "This plan does not belong to your account.",
            variant: "destructive",
          });
          return;
        }
        if (code === "E016") {
          toast({
            title: "Could not add debt",
            description:
              "Auto-payoff is not included in your current subscription. Upgrade to Plus or Pro to use autopay for debts.",
            variant: "destructive",
          });
          return;
        }
        if (code === "E015") {
          toast({
            title: "Could not add debt",
            description: "Periodic payment must be greater than the first payment's interest portion.",
            variant: "destructive",
          });
          return;
        }
      }
      toast({
        title: "Could not add debt",
        description: "Request was not successful.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const dueDateOptions = Array.from({ length: 28 }, (_, i) => ({
    value: (i + 1).toString(),
    label: (i + 1).toString(),
  }));

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Debt</DialogTitle>
          <DialogDescription>
            Enter the details of your new debt to add it to your payment plan.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Chase Freedom Card" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="debtType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select debt type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {(Object.values(EDebtType) as EDebtType[]).map((value) => (
                          <SelectItem key={value} value={value}>
                            {DEBT_TYPE_LABELS[value]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="originalBalance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Original Balance</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" placeholder="0.00" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="currentBalance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Balance</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" placeholder="0.00" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="minimumPayment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Minimum Payment</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" placeholder="0.00" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="interestRate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Interest Rate (%)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" placeholder="0.00" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="dueDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Monthly Due Date</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select day (1-28)" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {dueDateOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lumpSumFee"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Lump-sum Fee (%)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" placeholder="0.00 (optional)" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="autopay"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Autopay</FormLabel>
                    <div className="text-sm text-muted-foreground">Enable automatic payments for this debt</div>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={submitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Adding…
                  </>
                ) : (
                  "Add Debt"
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
