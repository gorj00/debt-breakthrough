import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";

// Form validation schema
const addDebtSchema = z.object({
  name: z.string().min(1, "Name is required"),
  type: z.enum(["loan", "student-loan", "credit-card", "mortgage", "auto-loan"]),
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
}

export const AddNewDebtModal: React.FC<AddNewDebtModalProps> = ({ children }) => {
  const [open, setOpen] = useState(false);
  
  const form = useForm<AddDebtFormData>({
    resolver: zodResolver(addDebtSchema),
    defaultValues: {
      name: "",
      type: "credit-card",
      originalBalance: "",
      currentBalance: "",
      minimumPayment: "",
      interestRate: "",
      dueDate: "15",
      lumpSumFee: "",
      autopay: false,
    },
  });

  const onSubmit = (data: AddDebtFormData) => {
    // Convert string values to numbers
    const processedData = {
      ...data,
      originalBalance: parseFloat(data.originalBalance),
      currentBalance: parseFloat(data.currentBalance),
      minimumPayment: parseFloat(data.minimumPayment),
      interestRate: parseFloat(data.interestRate),
      dueDate: parseInt(data.dueDate),
      lumpSumFee: data.lumpSumFee ? parseFloat(data.lumpSumFee) : 0,
    };
    
    console.log("New debt data:", processedData);
    toast({
      title: "Debt Added Successfully",
      description: `${data.name} has been added to your payment plan.`,
    });
    setOpen(false);
    form.reset();
  };

  const debtTypeOptions = [
    { value: "loan", label: "Loan" },
    { value: "student-loan", label: "Student Loan" },
    { value: "credit-card", label: "Credit Card" },
    { value: "mortgage", label: "Mortgage" },
    { value: "auto-loan", label: "Auto Loan" },
  ];

  const dueDateOptions = Array.from({ length: 31 }, (_, i) => ({
    value: (i + 1).toString(),
    label: (i + 1).toString(),
  }));

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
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
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select debt type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {debtTypeOptions.map((option) => (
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
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select day (1-31)" />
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
                    <div className="text-sm text-muted-foreground">
                      Enable automatic payments for this debt
                    </div>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add Debt</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};