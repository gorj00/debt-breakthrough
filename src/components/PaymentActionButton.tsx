 import React, { useState } from "react";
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
   const [isHovered, setIsHovered] = useState(false);
 
   const getDueDateSuffix = (day: number) => {
     if (day === 1) return "st";
     if (day === 2) return "nd";
     if (day === 3) return "rd";
     return "th";
   };
 
   // Secondary action button styles
   const secondaryButtonClasses =
    "h-8 px-3 text-xs font-medium rounded-md transition-all duration-200 shadow-sm w-full justify-start";
 
  // Action buttons container that appears on hover
  const ActionPanel = ({ children }: { children: React.ReactNode }) => (
    <div
      className={cn(
        "absolute right-0 top-full mt-1 z-50 transition-all duration-300 ease-out",
        "bg-background/95 backdrop-blur-sm border border-border rounded-lg shadow-lg p-1.5",
        "min-w-[120px]",
        isHovered
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-2 pointer-events-none"
      )}
    >
      <div className="flex flex-col gap-1">
        {children}
      </div>
    </div>
  );

  // Withdraw button
   const WithdrawButton = () => (
     <Button
       size="sm"
       variant="outline"
       className={cn(
         secondaryButtonClasses,
         "border-muted-foreground/30 text-muted-foreground hover:border-destructive/50 hover:text-destructive hover:bg-destructive/5"
       )}
       onClick={(e) => {
         e.stopPropagation();
         onWithdraw?.();
       }}
     >
       <Undo2 className="h-3 w-3 mr-1" />
       Withdraw
     </Button>
   );
 
   // Pay Extra button
   const PayExtraButton = () => (
     <Button
       size="sm"
       variant="outline"
       className={cn(
         secondaryButtonClasses,
         "border-purple-300 dark:border-purple-700 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/30"
       )}
       onClick={(e) => {
         e.stopPropagation();
         onPayExtra?.();
       }}
     >
       <Sparkles className="h-3 w-3 mr-1" />
       Pay Extra
     </Button>
   );
 
   // Pay Now button (for autopay-scheduled)
   const PayNowButton = () => (
     <Button
       size="sm"
       variant="outline"
       className={cn(
         secondaryButtonClasses,
         "border-primary/30 text-primary hover:bg-primary/10"
       )}
       onClick={(e) => {
         e.stopPropagation();
         onPayNow?.();
       }}
     >
       <DollarSign className="h-3 w-3 mr-1" />
       Pay Now
     </Button>
   );
 
   // Pending - Add Payment
   if (paymentState === "pending") {
     return (
       <div
        className="relative"
         onMouseEnter={() => setIsHovered(true)}
         onMouseLeave={() => setIsHovered(false)}
       >
         {/* Primary button */}
         <Button
           size="sm"
           variant="hero"
           className="w-auto shrink-0"
           onClick={onAddPayment}
         >
           <Plus className="h-3.5 w-3.5 mr-1.5" />
           Add Payment
         </Button>

        {/* Action panel */}
        <ActionPanel>
          <WithdrawButton />
        </ActionPanel>
       </div>
     );
   }
 
   // Overdue - Pay Now
   if (paymentState === "overdue") {
     return (
       <div
        className="relative"
         onMouseEnter={() => setIsHovered(true)}
         onMouseLeave={() => setIsHovered(false)}
       >
         {/* Primary button */}
         <Button
           size="sm"
           className="w-auto shrink-0 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-md hover:shadow-lg transition-all duration-300"
           onClick={onAddPayment}
         >
           <AlertTriangle className="h-3.5 w-3.5 mr-1.5" />
           Overdue - Pay Now
         </Button>

        {/* Action panel */}
        <ActionPanel>
          <WithdrawButton />
        </ActionPanel>
       </div>
     );
   }
 
   // Paid
   if (paymentState === "paid") {
     return (
       <div
        className="relative"
         onMouseEnter={() => setIsHovered(true)}
         onMouseLeave={() => setIsHovered(false)}
       >
         {/* Primary status display */}
         <div className="min-w-[150px] flex items-center gap-2.5 px-4 py-2 rounded-md bg-primary/10 border border-primary/20 shrink-0">
           <CheckCircle className="h-5 w-5 text-primary" />
           <div className="flex flex-col">
             <span className="text-sm font-semibold text-primary">Paid</span>
             <span className="text-xs text-primary/80">{paidDate}</span>
           </div>
         </div>
 
        {/* Action panel */}
        <ActionPanel>
          <WithdrawButton />
          <PayExtraButton />
        </ActionPanel>
       </div>
     );
   }
 
   // Autopay Scheduled
   if (paymentState === "autopay-scheduled") {
     return (
       <div
        className="relative"
         onMouseEnter={() => setIsHovered(true)}
         onMouseLeave={() => setIsHovered(false)}
       >
         {/* Primary status display */}
         <div className="min-w-[180px] flex items-center gap-3 px-4 py-2 rounded-md bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/50 shrink-0">
           <Zap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
           <div className="flex flex-col">
             <div className="flex items-center gap-2">
               <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">Auto-pay</span>
               <span className="text-sm font-bold text-blue-800 dark:text-blue-200">${minimumPayment}</span>
             </div>
             <span className="text-xs text-blue-600 dark:text-blue-400">
               Due {dueDate}{getDueDateSuffix(dueDate)}
             </span>
           </div>
         </div>
 
        {/* Action panel */}
        <ActionPanel>
          <WithdrawButton />
          <PayNowButton />
        </ActionPanel>
       </div>
     );
   }
 
   // Autopay Paid
   if (paymentState === "autopay-paid") {
     return (
       <div
        className="relative"
         onMouseEnter={() => setIsHovered(true)}
         onMouseLeave={() => setIsHovered(false)}
       >
         {/* Primary status display */}
         <div className="min-w-[180px] flex items-center gap-3 px-4 py-2 rounded-md bg-gradient-to-r from-blue-50 to-primary/10 dark:from-blue-950/30 dark:to-primary/20 border border-blue-200 dark:border-blue-800/50 shrink-0">
           <div className="relative">
             <Zap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
             <CheckCircle className="h-3 w-3 text-primary absolute -bottom-0.5 -right-0.5" />
           </div>
           <div className="flex flex-col">
             <div className="flex items-center gap-2">
               <span className="text-sm font-semibold bg-gradient-to-r from-blue-700 to-primary dark:from-blue-300 dark:to-primary bg-clip-text text-transparent">
                 Auto-paid
               </span>
               <span className="text-sm font-bold text-primary">${minimumPayment}</span>
             </div>
             <span className="text-xs text-blue-600 dark:text-blue-400">{paidDate}</span>
           </div>
         </div>
 
        {/* Action panel */}
        <ActionPanel>
          <WithdrawButton />
          <PayExtraButton />
        </ActionPanel>
       </div>
     );
   }
 
   // Completed - No hover actions
   if (paymentState === "completed") {
     return (
       <div className="min-w-[150px] flex items-center gap-2.5 px-4 py-2 rounded-md bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30">
         <div className="p-1 rounded-full bg-primary">
           <CheckCircle className="h-4 w-4 text-white" />
         </div>
         <div className="flex flex-col">
           <span className="text-sm font-bold text-primary">Completed</span>
           <span className="text-xs text-primary/80">Debt paid off! 🎉</span>
         </div>
       </div>
     );
   }
 
   // Fallback
   return (
     <Button size="sm" variant="hero" className="w-full sm:w-auto" onClick={onAddPayment}>
       <Plus className="h-3.5 w-3.5 mr-1.5" />
       Add Payment
     </Button>
   );
 };