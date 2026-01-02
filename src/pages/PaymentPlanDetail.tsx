import React from "react";
import Header from "@/components/Landing/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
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
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import {
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  DollarSign,
  Calendar,
  Percent,
  CreditCard,
  GraduationCap,
  Home,
  Car,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ChevronDown,
  ChevronUp,
  FileText,
  Banknote,
  Share2,
  Mail,
  Zap,
  Clock,
  CircleCheck,
  CircleMinus,
  CircleDot,
  RotateCcw,
  Loader2,
  X,
  Printer,
  FileDown,
  TrendingUp,
  Target,
  ExternalLink,
  Info,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import { AddNewDebtModal } from "@/components/AddDebtModal";

type PaymentState = 
  | "pending" // Add Payment (to be paid on due date)
  | "overdue" // Add Payment (past due date)
  | "paid" // Paid on date
  | "autopay-scheduled" // Auto pay on due date
  | "autopay-paid" // Auto paid on due date
  | "completed"; // Debt paid off

interface Debt {
  id: string;
  name: string;
  type: "loan" | "student-loan" | "credit-card" | "mortgage" | "auto-loan";
  balance: number;
  originalBalance: number;
  interestRate: number;
  minimumPayment: number;
  dueDate: number; // Day of month (1-31)
  principalPaid: number;
  interestPaid: number;
  lumpSumFee?: number; // Percentage
  autopay?: boolean;
  status?: "behind" | "paid" | "current";
  chartType?: "donut" | "linear" | "circular" | "cards" | "vertical" | "gauge";
  paymentState?: PaymentState;
  paidDate?: string; // For paid state - the actual date paid
}

interface PaymentPlan {
  id: string;
  name: string;
  method: "snowball" | "avalanche";
  status: "active" | "initiated" | "completed" | "paused";
  debts: Debt[];
  totalDebt: number;
  totalPaid: number;
  monthlyBudget: number;
  createdAt: string;
}

// Mock data for different plan states
const mockPaymentPlans: Record<string, PaymentPlan> = {
  "1": {
    id: "1",
    name: "Debt Freedom Journey",
    method: "snowball",
    status: "active",
    debts: [
      {
        id: "1",
        name: "Chase Freedom Card",
        type: "credit-card",
        balance: 3200,
        originalBalance: 5000,
        interestRate: 18.5,
        minimumPayment: 85,
        dueDate: 15,
        principalPaid: 1500,
        interestPaid: 300,
        lumpSumFee: 0,
        autopay: false,
        chartType: "donut",
        paymentState: "pending", // Add Payment (to be paid on due date)
      },
      {
        id: "2",
        name: "Federal Student Loan",
        type: "student-loan",
        balance: 12500,
        originalBalance: 15000,
        interestRate: 4.2,
        minimumPayment: 180,
        dueDate: 20,
        principalPaid: 2200,
        interestPaid: 300,
        lumpSumFee: 0,
        autopay: false,
        chartType: "linear",
        paymentState: "overdue", // Add Payment (past due date)
      },
      {
        id: "3",
        name: "Home Mortgage",
        type: "mortgage",
        balance: 185000,
        originalBalance: 200000,
        interestRate: 3.5,
        minimumPayment: 1200,
        dueDate: 1,
        principalPaid: 12000,
        interestPaid: 3000,
        lumpSumFee: 0,
        autopay: false,
        chartType: "circular",
        paymentState: "paid", // Paid (paid on date)
        paidDate: "Dec 28, 2024",
      },
      {
        id: "4",
        name: "Auto Loan - Honda",
        type: "auto-loan",
        balance: 15500,
        originalBalance: 22000,
        interestRate: 5.8,
        minimumPayment: 340,
        dueDate: 12,
        principalPaid: 5800,
        interestPaid: 700,
        lumpSumFee: 0,
        autopay: true,
        chartType: "cards",
        paymentState: "autopay-scheduled", // Auto pay on due date
      },
      {
        id: "5",
        name: "Personal Loan",
        type: "loan",
        balance: 2800,
        originalBalance: 4000,
        interestRate: 15.2,
        minimumPayment: 120,
        dueDate: 25,
        principalPaid: 1000,
        interestPaid: 200,
        lumpSumFee: 3.5,
        autopay: true,
        chartType: "vertical",
        paymentState: "autopay-paid", // Auto paid on due date
        paidDate: "Dec 25, 2024",
      },
      {
        id: "6",
        name: "Car Loan - Paid Off",
        type: "auto-loan",
        balance: 0,
        originalBalance: 18000,
        interestRate: 4.5,
        minimumPayment: 0,
        dueDate: 15,
        principalPaid: 16500,
        interestPaid: 1500,
        lumpSumFee: 0,
        autopay: true,
        status: "paid",
        chartType: "gauge",
        paymentState: "completed", // Debt paid off
      },
    ],
    totalDebt: 216200,
    totalPaid: 22800,
    monthlyBudget: 1200,
    createdAt: "2024-01-01",
  },
  "4": {
    id: "4",
    name: "Emergency Fund First",
    method: "avalanche",
    status: "initiated",
    debts: [
      {
        id: "1",
        name: "Visa Platinum Card",
        type: "credit-card",
        balance: 4500,
        originalBalance: 4500,
        interestRate: 22.9,
        minimumPayment: 135,
        dueDate: 10,
        principalPaid: 0,
        interestPaid: 0,
        lumpSumFee: 0,
        autopay: false,
      },
      {
        id: "2",
        name: "Personal Line of Credit",
        type: "loan",
        balance: 4000,
        originalBalance: 4000,
        interestRate: 12.5,
        minimumPayment: 100,
        dueDate: 25,
        principalPaid: 0,
        interestPaid: 0,
        lumpSumFee: 0,
        autopay: false,
      },
    ],
    totalDebt: 8500,
    totalPaid: 0,
    monthlyBudget: 0,
    createdAt: "2024-02-20",
  },
  "5": {
    id: "5",
    name: "Fresh Start Plan",
    method: "snowball",
    status: "initiated",
    debts: [],
    totalDebt: 0,
    totalPaid: 0,
    monthlyBudget: 0,
    createdAt: "2024-12-28",
  },
};

type PlanTrackingStatus = "paid-auto" | "paid" | "extra" | "missed" | "unpaid" | "paid-extra";
type PlanTrackingRowType = "normal" | "filler-extra" | "filler-missed" | "filler-plan-change" | "parent" | "subrow";

interface PlanTrackingRow {
  id: string;
  month: string;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
  status: PlanTrackingStatus;
  rowType: PlanTrackingRowType;
  subRows?: PlanTrackingRow[];
}

const getStatusIcon = (status: PlanTrackingStatus) => {
  switch (status) {
    case "paid-auto":
      return <Zap className="h-4 w-4" />;
    case "paid":
      return <CircleCheck className="h-4 w-4" />;
    case "extra":
      return <Plus className="h-4 w-4" />;
    case "paid-extra":
      return <Plus className="h-4 w-4" />;
    case "missed":
      return <XCircle className="h-4 w-4" />;
    case "unpaid":
      return <Clock className="h-4 w-4" />;
  }
};

const getStatusStyles = (status: PlanTrackingStatus) => {
  switch (status) {
    case "paid-auto":
      return "bg-blue-100 text-blue-700 border-blue-200";
    case "paid":
      return "bg-green-100 text-green-700 border-green-200";
    case "extra":
      return "bg-purple-100 text-purple-700 border-purple-200";
    case "paid-extra":
      return "bg-purple-100 text-purple-700 border-purple-200";
    case "missed":
      return "bg-red-100 text-red-700 border-red-200";
    case "unpaid":
      return "bg-muted text-muted-foreground border-border";
  }
};

const getStatusLabel = (status: PlanTrackingStatus) => {
  switch (status) {
    case "paid-auto":
      return "Paid auto";
    case "paid":
      return "Paid";
    case "extra":
      return "Extra";
    case "paid-extra":
      return "Paid + Extra";
    case "missed":
      return "Missed";
    case "unpaid":
      return "Unpaid";
  }
};

// Generate sample data with specific sequence: Paid auto, paid auto, paid + Extra (same month), filler-extra, Paid auto, paid auto, Missed, filler-missed, Paid, filler-plan-change, Paid auto, Unpaid, Unpaid, Unpaid
const generatePlanTrackingData = (): PlanTrackingRow[] => {
  const rows: PlanTrackingRow[] = [];
  const baseDate = new Date("2024-01-15");
  let balance = 5000;

  // Row 1: Jan 2024 - Paid auto
  let date = new Date(baseDate);
  let payment = 250,
    interest = 35,
    principal = payment - interest;
  balance -= principal;
  rows.push({
    id: "row-1",
    month: "Jan 2024",
    payment,
    principal,
    interest,
    balance,
    status: "paid-auto",
    rowType: "normal",
  });

  // Row 2: Feb 2024 - Paid auto
  date.setMonth(date.getMonth() + 1);
  payment = 250;
  interest = 35;
  principal = payment - interest;
  balance -= principal;
  rows.push({
    id: "row-2",
    month: "Feb 2024",
    payment,
    principal,
    interest,
    balance,
    status: "paid-auto",
    rowType: "normal",
  });

  // Row 3: Mar 2024 - Parent row with subrows for Paid and Extra
  date.setMonth(date.getMonth() + 1);
  const paidPayment = 250;
  const paidInterest = 35;
  const paidPrincipal = paidPayment - paidInterest;
  const extraPayment = 500;
  const extraInterest = 0;
  const extraPrincipal = extraPayment;
  balance -= paidPrincipal + extraPrincipal;
  rows.push({
    id: "row-3",
    month: "Mar 2024",
    payment: paidPayment + extraPayment,
    principal: paidPrincipal + extraPrincipal,
    interest: paidInterest,
    balance,
    status: "paid-extra",
    rowType: "parent",
    subRows: [
      {
        id: "row-3-sub-1",
        month: "",
        payment: paidPayment,
        principal: paidPrincipal,
        interest: paidInterest,
        balance: 0,
        status: "paid",
        rowType: "subrow",
      },
      {
        id: "row-3-sub-2",
        month: "",
        payment: extraPayment,
        principal: extraPrincipal,
        interest: extraInterest,
        balance: 0,
        status: "extra",
        rowType: "subrow",
      },
    ],
  });

  // Row 4: Filler - Extra payment recalculation
  rows.push({
    id: "row-4",
    month: "",
    payment: 0,
    principal: 0,
    interest: 0,
    balance: 0,
    status: "extra",
    rowType: "filler-extra",
  });

  // Row 5: Apr 2024 - Paid auto
  date.setMonth(date.getMonth() + 1);
  payment = 250;
  interest = 30;
  principal = payment - interest;
  balance -= principal;
  rows.push({
    id: "row-5",
    month: "Apr 2024",
    payment,
    principal,
    interest,
    balance,
    status: "paid-auto",
    rowType: "normal",
  });

  // Row 6: May 2024 - Paid auto
  date.setMonth(date.getMonth() + 1);
  payment = 250;
  interest = 28;
  principal = payment - interest;
  balance -= principal;
  rows.push({
    id: "row-6",
    month: "May 2024",
    payment,
    principal,
    interest,
    balance,
    status: "paid-auto",
    rowType: "normal",
  });

  // Row 7: Jun 2024 - Missed
  date.setMonth(date.getMonth() + 1);
  payment = 0;
  interest = 40;
  principal = 0;
  balance += interest; // Interest accrues
  rows.push({
    id: "row-7",
    month: "Jun 2024",
    payment,
    principal,
    interest,
    balance,
    status: "missed",
    rowType: "normal",
  });

  // Row 8: Filler - Missed payment recalculation
  rows.push({
    id: "row-8",
    month: "",
    payment: 0,
    principal: 0,
    interest: 0,
    balance: 0,
    status: "missed",
    rowType: "filler-missed",
  });

  // Row 9: Jul 2024 - Paid
  date.setMonth(date.getMonth() + 1);
  payment = 250;
  interest = 35;
  principal = payment - interest;
  balance -= principal;
  rows.push({
    id: "row-9",
    month: "Jul 2024",
    payment,
    principal,
    interest,
    balance,
    status: "paid",
    rowType: "normal",
  });

  // Row 10: Filler - Plan change recalculation
  rows.push({
    id: "row-10",
    month: "",
    payment: 0,
    principal: 0,
    interest: 0,
    balance: 0,
    status: "paid",
    rowType: "filler-plan-change",
  });

  // Row 11: Aug 2024 - Paid auto
  date.setMonth(date.getMonth() + 1);
  payment = 250;
  interest = 32;
  principal = payment - interest;
  balance -= principal;
  rows.push({
    id: "row-11",
    month: "Aug 2024",
    payment,
    principal,
    interest,
    balance,
    status: "paid-auto",
    rowType: "normal",
  });

  // Row 12-14: Sep, Oct, Nov 2024 - Unpaid
  const unpaidMonths = ["Sep 2024", "Oct 2024", "Nov 2024"];
  unpaidMonths.forEach((month, i) => {
    rows.push({
      id: `row-${12 + i}`,
      month,
      payment: 250,
      principal: 215,
      interest: 35,
      balance,
      status: "unpaid",
      rowType: "normal",
    });
  });

  return rows;
};

const PlanTrackingTable = ({ debtId }: { debtId: string }) => {
  const [visibleRows, setVisibleRows] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const allRows = generatePlanTrackingData();
  const displayedRows = allRows.slice(0, visibleRows);
  const hasMore = visibleRows < allRows.length;

  const loadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      setVisibleRows((prev) => Math.min(prev + 10, allRows.length));
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold">Month</TableHead>
              <TableHead className="font-semibold text-right">Payment</TableHead>
              <TableHead className="font-semibold text-right">Principal</TableHead>
              <TableHead className="font-semibold text-right">Interest</TableHead>
              <TableHead className="font-semibold text-right">Balance</TableHead>
              <TableHead className="font-semibold text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {(() => {
              const firstUnpaidIndex = displayedRows.findIndex((r) => r.status === "unpaid");
              return displayedRows.map((row, index) => {
                if (row.rowType === "filler-extra") {
                  return (
                    <TableRow key={row.id} className="bg-purple-50/50 border-purple-100">
                      <TableCell colSpan={6} className="text-center py-2">
                        <div className="flex items-center justify-center gap-4 text-sm text-purple-600">
                          <div className="flex items-center gap-2">
                            <RotateCcw className="h-4 w-4" />
                            <span className="font-medium">Debt recalculated due to an extra payment</span>
                          </div>
                          <a href="#" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-purple-600/80 hover:text-purple-700 transition-colors">
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span className="underline underline-offset-2 hover:no-underline">View snapshot</span>
                          </a>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                }

                if (row.rowType === "filler-missed") {
                  return (
                    <TableRow key={row.id} className="bg-red-50/50 border-red-100">
                      <TableCell colSpan={6} className="text-center py-2">
                        <div className="flex items-center justify-center gap-4 text-sm text-red-600">
                          <div className="flex items-center gap-2">
                            <RotateCcw className="h-4 w-4" />
                            <span className="font-medium">Debt recalculated due to a missed payment</span>
                          </div>
                          <a href="#" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-red-600/80 hover:text-red-700 transition-colors">
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span className="underline underline-offset-2 hover:no-underline">View snapshot</span>
                          </a>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                }

                if (row.rowType === "filler-plan-change") {
                  return (
                    <TableRow key={row.id} className="bg-muted/50 border-border">
                      <TableCell colSpan={6} className="text-center py-2">
                        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <RotateCcw className="h-4 w-4" />
                            <span className="font-medium">Debt recalculated due to a plan change</span>
                          </div>
                          <a href="#" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span className="underline underline-offset-2 hover:no-underline">View snapshot</span>
                          </a>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                }

                const isUnpaid = row.status === "unpaid";
                const isFirstUnpaid = index === firstUnpaidIndex;
                const isParent = row.rowType === "parent";

                // Render parent row with merged month cell spanning subrows
                if (isParent && row.subRows && row.subRows.length > 0) {
                  // Calculate running balance for subrows
                  let runningBalance = row.balance + row.subRows.reduce((sum, sr) => sum + sr.principal, 0);

                  return (
                    <React.Fragment key={row.id}>
                      {row.subRows.map((subRow, index) => {
                        runningBalance -= subRow.principal;
                        return (
                          <TableRow key={subRow.id} className="hover:bg-muted/30 transition-colors">
                            {index === 0 && (
                              <TableCell rowSpan={row.subRows!.length} className="font-medium align-middle">
                                {row.month}
                              </TableCell>
                            )}
                            <TableCell className="text-right">${subRow.payment.toLocaleString()}</TableCell>
                            <TableCell className="text-right text-green-600">
                              ${subRow.principal.toLocaleString()}
                            </TableCell>
                            <TableCell className="text-right text-orange-500">
                              ${subRow.interest.toLocaleString()}
                            </TableCell>
                            <TableCell className="text-right font-medium">${runningBalance.toLocaleString()}</TableCell>
                            <TableCell className="text-center">
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyles(subRow.status)}`}
                              >
                                {getStatusIcon(subRow.status)}
                                {getStatusLabel(subRow.status)}
                              </span>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </React.Fragment>
                  );
                }

                const unpaidTextClass = isUnpaid ? "text-muted-foreground/70" : "";

                return (
                  <TableRow
                    key={row.id}
                    className={`transition-colors ${isUnpaid ? "bg-muted/40" : "hover:bg-muted/30"} ${isFirstUnpaid ? "border-t-2 border-t-border" : ""}`}
                  >
                    <TableCell className={`font-medium ${unpaidTextClass}`}>{row.month}</TableCell>
                    <TableCell className={`text-right ${unpaidTextClass || ""}`}>
                      ${row.payment.toLocaleString()}
                    </TableCell>
                    <TableCell className={`text-right ${isUnpaid ? "text-muted-foreground/70" : "text-green-600"}`}>
                      ${row.principal.toLocaleString()}
                    </TableCell>
                    <TableCell className={`text-right ${isUnpaid ? "text-muted-foreground/70" : "text-orange-500"}`}>
                      ${row.interest.toLocaleString()}
                    </TableCell>
                    <TableCell className={`text-right ${isUnpaid ? "text-muted-foreground/70" : "font-medium"}`}>
                      ${row.balance.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-center">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyles(row.status)}`}
                      >
                        {getStatusIcon(row.status)}
                        {getStatusLabel(row.status)}
                      </span>
                    </TableCell>
                  </TableRow>
                );
              });
            })()}
          </TableBody>
        </Table>
      </div>

      {hasMore && (
        <div className="flex justify-center">
          <Button variant="outline" onClick={loadMore} disabled={isLoading} className="min-w-[200px]">
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Loading...
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 mr-2" />
                Load More
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
};

const DebtTile = ({ debt }: { debt: Debt }) => {
  const [paymentsSheetOpen, setPaymentsSheetOpen] = useState(false);
  const [planTrackingSheetOpen, setPlanTrackingSheetOpen] = useState(false);
  const [newPaymentDate, setNewPaymentDate] = useState(new Date().toISOString().split("T")[0]);
  const [newPaymentAmount, setNewPaymentAmount] = useState("");
  const [isAutopayEnabled, setIsAutopayEnabled] = useState(debt.autopay ?? false);

  const handleAutopayToggle = () => {
    setIsAutopayEnabled(!isAutopayEnabled);
    toast({
      title: isAutopayEnabled ? "Autopay disabled" : "Autopay enabled",
      description: isAutopayEnabled 
        ? `Autopay has been turned off for ${debt.name}` 
        : `Autopay has been turned on for ${debt.name}`,
    });
  };

  const remaining = debt.balance;
  const paid = debt.principalPaid + debt.interestPaid;
  const total = debt.originalBalance;

  const progressPercentage = (paid / total) * 100;
  const progressPercentageString = progressPercentage.toFixed(1);
  const principalPercent = (debt.principalPaid / total) * 100;
  const interestPercent = (debt.interestPaid / total) * 100;

  // Icon mapping for debt types
  const getDebtIcon = () => {
    switch (debt.type) {
      case "credit-card":
        return CreditCard;
      case "student-loan":
        return GraduationCap;
      case "mortgage":
        return Home;
      case "auto-loan":
        return Car;
      case "loan":
        return Banknote;
      default:
        return DollarSign;
    }
  };

  const getDebtTypeLabel = () => {
    switch (debt.type) {
      case "credit-card":
        return "Credit Card";
      case "student-loan":
        return "Student Loan";
      case "mortgage":
        return "Mortgage";
      case "auto-loan":
        return "Auto Loan";
      case "loan":
        return "Loan";
      default:
        return "Debt";
    }
  };

  const DebtIcon = getDebtIcon();

  return (
    <Card className="hover:shadow-elegant transition-all duration-300 overflow-hidden">
      {/* Header Row */}
      <div className="p-4 pb-3">
        <div className="flex items-start justify-between gap-3">
          {/* Left: Icon, Name, Type Badge */}
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <HoverCard openDelay={200} closeDelay={100}>
              <HoverCardTrigger asChild>
                <div className="p-2 rounded-lg bg-primary/10 shrink-0 cursor-pointer hover:bg-primary/20 transition-colors">
                  <DebtIcon className="h-5 w-5 text-primary" />
                </div>
              </HoverCardTrigger>
              <HoverCardContent side="right" align="start" className="w-72 p-0 overflow-hidden">
                <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-3 border-b border-border">
                  <div className="flex items-center gap-2">
                    <DebtIcon className="h-4 w-4 text-primary" />
                    <span className="font-semibold text-sm">{debt.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{getDebtTypeLabel()}</span>
                </div>
                <div className="p-3 space-y-2.5">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-0.5">
                      <span className="text-xs text-muted-foreground">Current Balance</span>
                      <p className="text-sm font-bold text-foreground">${remaining.toLocaleString()}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-xs text-muted-foreground">Original</span>
                      <p className="text-sm font-medium text-foreground">${total.toLocaleString()}</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-xs text-muted-foreground">Interest Rate</span>
                      <p className="text-sm font-medium text-foreground">{debt.interestRate}% APR</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-xs text-muted-foreground">Min. Payment</span>
                      <p className="text-sm font-medium text-foreground">${debt.minimumPayment}</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-border">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-muted-foreground">Progress</span>
                      <span className="text-xs font-medium text-primary">{progressPercentageString}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-500"
                        style={{ width: `${progressPercentage}%` }}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
                    <div className="flex items-center gap-1.5 text-xs">
                      <TrendingUp className="h-3 w-3 text-primary" />
                      <span className="text-muted-foreground">Principal:</span>
                      <span className="font-medium">${debt.principalPaid.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                      <Target className="h-3 w-3 text-orange-500" />
                      <span className="text-muted-foreground">Interest:</span>
                      <span className="font-medium">${debt.interestPaid.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </HoverCardContent>
            </HoverCard>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-foreground truncate">{debt.name}</h3>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-secondary/50 text-secondary-foreground shrink-0">
                  {getDebtTypeLabel()}
                </span>
                {debt.status === "behind" && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border border-destructive/50 text-destructive bg-destructive/10 shrink-0">
                    <AlertTriangle className="h-3 w-3" />
                    Behind
                  </span>
                )}
                {debt.status === "paid" && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border border-green-500/50 text-green-600 bg-green-500/10 shrink-0">
                    <CheckCircle className="h-3 w-3" />
                    Paid
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Percent className="h-3 w-3" />
                  {debt.interestRate}% APR
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Due {debt.dueDate}
                  {debt.dueDate === 1 ? "st" : debt.dueDate === 2 ? "nd" : debt.dueDate === 3 ? "rd" : "th"}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-1 shrink-0">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Edit className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Balance & Progress */}
        <div className="mt-4">
          <div className="flex items-baseline justify-between mb-2">
            <div>
              <span className="text-2xl font-bold text-foreground">${remaining.toLocaleString()}</span>
              <span className="text-sm text-muted-foreground ml-2">remaining</span>
            </div>
            <span className="text-sm font-medium text-primary">{progressPercentageString}% paid</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full flex">
              <div className="bg-primary transition-all duration-500" style={{ width: `${principalPercent}%` }} />
              <div className="bg-orange-500 transition-all duration-500" style={{ width: `${interestPercent}%` }} />
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-primary" />
              Principal: ${debt.principalPaid.toLocaleString()}
            </span>
            <span className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              Interest: ${debt.interestPaid.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="px-4 py-3 bg-muted/30 border-t border-border">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-4 gap-y-2 text-sm">
          <div>
            <span className="text-muted-foreground text-xs">Min. Payment</span>
            <p className="font-medium">${debt.minimumPayment}</p>
          </div>
          <div>
            <span className="text-muted-foreground text-xs">Original</span>
            <p className="font-medium">${debt.originalBalance.toLocaleString()}</p>
          </div>
          <div>
            <span className="text-muted-foreground text-xs">Lump-sum Fee</span>
            <p className="font-medium">{debt.lumpSumFee || 0}%</p>
          </div>
          <div 
            onClick={handleAutopayToggle}
            className={`group cursor-pointer rounded-lg px-2 py-1.5 -mx-1 transition-all duration-200 ${
              isAutopayEnabled 
                ? "hover:bg-emerald-50 border border-transparent hover:border-emerald-200" 
                : "hover:bg-muted/50 border border-transparent hover:border-border"
            }`}
          >
            <span className="text-muted-foreground text-xs flex items-center gap-1">
              Autopay
              <Zap className={`h-3 w-3 transition-colors ${isAutopayEnabled ? "text-emerald-500" : "text-muted-foreground/50"}`} />
            </span>
            <div className="font-medium flex items-center gap-1.5 mt-0.5">
              <Switch 
                checked={isAutopayEnabled} 
                onCheckedChange={handleAutopayToggle}
                onClick={(e) => e.stopPropagation()}
                className={`data-[state=checked]:bg-emerald-500 h-4 w-7 ${isAutopayEnabled ? "" : "bg-muted-foreground/30"}`}
              />
              <span className={`text-sm transition-colors ${isAutopayEnabled ? "text-emerald-600 font-semibold" : "text-muted-foreground"}`}>
                {isAutopayEnabled ? "On" : "Off"}
              </span>
            </div>
          </div>
          
          {/* Payment State Actions */}
          <div className="col-span-2 sm:col-span-1 flex items-end">
            {/* Pending - Add Payment (due date upcoming) */}
            {debt.paymentState === "pending" && (
              <Button size="sm" variant="hero" className="w-full sm:w-auto">
                <Plus className="h-3.5 w-3.5 mr-1.5" />
                Add Payment
              </Button>
            )}
            
            {/* Overdue - Add Payment (past due date) */}
            {debt.paymentState === "overdue" && (
              <Button size="sm" className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-md hover:shadow-lg transition-all duration-300">
                <AlertTriangle className="h-3.5 w-3.5 mr-1.5" />
                Overdue - Pay Now
              </Button>
            )}
            
            {/* Paid - Paid on date */}
            {debt.paymentState === "paid" && (
              <div className="min-w-[150px] flex items-center gap-2.5 px-4 py-2 rounded-md bg-emerald-50 border border-emerald-200">
                <CheckCircle className="h-5 w-5 text-emerald-600" />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-emerald-700">Paid</span>
                  <span className="text-xs text-emerald-600">{debt.paidDate}</span>
                </div>
              </div>
            )}
            
            {/* Autopay Scheduled - Auto pay on due date */}
            {debt.paymentState === "autopay-scheduled" && (
              <div className="min-w-[150px] flex items-center gap-2.5 px-4 py-2 rounded-md bg-blue-50 border border-blue-200">
                <Zap className="h-5 w-5 text-blue-600" />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-blue-700">Auto-pay</span>
                  <span className="text-xs text-blue-600">
                    Due {debt.dueDate}{debt.dueDate === 1 ? "st" : debt.dueDate === 2 ? "nd" : debt.dueDate === 3 ? "rd" : "th"}
                  </span>
                </div>
              </div>
            )}
            
            {/* Autopay Paid - Auto paid on due date */}
            {debt.paymentState === "autopay-paid" && (
              <div className="min-w-[150px] flex items-center gap-2.5 px-4 py-2 rounded-md bg-gradient-to-r from-blue-50 to-emerald-50 border border-blue-200">
                <div className="relative">
                  <Zap className="h-5 w-5 text-blue-600" />
                  <CheckCircle className="h-3 w-3 text-emerald-600 absolute -bottom-0.5 -right-0.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold bg-gradient-to-r from-blue-700 to-emerald-700 bg-clip-text text-transparent">Auto-paid</span>
                  <span className="text-xs text-blue-600">{debt.paidDate}</span>
                </div>
              </div>
            )}
            
            {/* Completed - Debt paid off */}
            {debt.paymentState === "completed" && (
              <div className="min-w-[150px] flex items-center gap-2.5 px-4 py-2 rounded-md bg-gradient-to-r from-emerald-100 to-teal-100 border border-emerald-300">
                <div className="p-1 rounded-full bg-emerald-500">
                  <CheckCircle className="h-4 w-4 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-emerald-800">Completed</span>
                  <span className="text-xs text-emerald-600">Debt paid off! 🎉</span>
                </div>
              </div>
            )}
            
            {/* Fallback for no payment state */}
            {!debt.paymentState && (
              <Button size="sm" variant="hero" className="w-full sm:w-auto">
                <Plus className="h-3.5 w-3.5 mr-1.5" />
                Add Payment
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="grid grid-cols-2 border-t border-border">
        <Button
          variant="ghost"
          onClick={() => setPaymentsSheetOpen(true)}
          className="flex items-center justify-center gap-2 rounded-none py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 border-r border-border"
        >
          <Banknote className="h-4 w-4" />
          Payments
        </Button>
        <Button
          variant="ghost"
          onClick={() => setPlanTrackingSheetOpen(true)}
          className="flex items-center justify-center gap-2 rounded-none py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50"
        >
          <FileText className="h-4 w-4" />
          Plan Tracking
        </Button>
      </div>

      {/* Payments Sheet */}
      <Sheet open={paymentsSheetOpen} onOpenChange={setPaymentsSheetOpen}>
        <SheetContent
          side="right"
          className="!w-[90vw] !max-w-[90vw] p-0 overflow-hidden [&>button]:hidden sheet-ultra-wide"
        >
          <div className="h-full flex flex-col">
            {/* Header */}
            <div className="px-6 py-5 border-b border-border bg-gradient-to-r from-muted/50 to-background">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Banknote className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">{debt.name}</h2>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-secondary/50 text-secondary-foreground mt-1">
                      {getDebtTypeLabel()}
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setPaymentsSheetOpen(false)}
                  className="rounded-full"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-6 animate-slide-down">
              <div className="space-y-6">
                {/* Add Payment Form */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Add New Payment</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="paymentDate">Payment Date</Label>
                        <Input
                          id="paymentDate"
                          type="date"
                          value={newPaymentDate}
                          onChange={(e) => setNewPaymentDate(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="paymentAmount">Amount</Label>
                        <Input
                          id="paymentAmount"
                          type="number"
                          placeholder="0.00"
                          value={newPaymentAmount}
                          onChange={(e) => setNewPaymentAmount(e.target.value)}
                        />
                      </div>
                    </div>
                    <Button className="w-full" variant="hero">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Payment
                    </Button>
                  </CardContent>
                </Card>

                {/* Payment History */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Payment History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>Dec 15, 2024</TableCell>
                          <TableCell>$85.00</TableCell>
                          <TableCell>Minimum</TableCell>
                          <TableCell>
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                              <CheckCircle className="h-3 w-3" />
                              Paid
                            </span>
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Nov 15, 2024</TableCell>
                          <TableCell>$150.00</TableCell>
                          <TableCell>Extra</TableCell>
                          <TableCell>
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                              <CheckCircle className="h-3 w-3" />
                              Paid
                            </span>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Plan Tracking Sheet */}
      <Sheet open={planTrackingSheetOpen} onOpenChange={setPlanTrackingSheetOpen}>
        <SheetContent
          side="right"
          className="!w-[90vw] !max-w-[90vw] p-0 overflow-hidden [&>button]:hidden sheet-ultra-wide"
        >
          <div className="h-full flex flex-col">
            {/* Header */}
            <div className="px-6 py-5 border-b border-border bg-gradient-to-r from-muted/50 to-background">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">{debt.name}</h2>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-secondary/50 text-secondary-foreground mt-1">
                      {getDebtTypeLabel()}
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setPlanTrackingSheetOpen(false)}
                  className="rounded-full"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="px-6 py-3 bg-background flex items-center justify-between">
              <div className="flex items-center gap-1">
                {["1 year", "3 years", "5 years", "All"].map((period) => (
                  <Button
                    key={period}
                    variant="ghost"
                    size="sm"
                    className={`text-sm ${period === "1 year" ? "bg-accent text-accent-foreground" : "text-muted-foreground"}`}
                  >
                    {period}
                  </Button>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Switch id="unpaid-only" />
                  <Label htmlFor="unpaid-only" className="text-sm text-muted-foreground cursor-pointer">
                    Unpaid only
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    <Printer className="h-4 w-4" />
                    Print
                  </Button>
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    <FileDown className="h-4 w-4" />
                    PDF
                  </Button>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-6 animate-slide-down">
              <PlanTrackingTable debtId={debt.id} />
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </Card>
  );
};

const PaymentPlanDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Get the plan based on ID, default to plan "1" if not found
  const currentPlan = mockPaymentPlans[id || "1"] || mockPaymentPlans["1"];
  const [paymentPlan] = useState<PaymentPlan>(currentPlan);
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [monthlyBudget, setMonthlyBudget] = useState(
    paymentPlan.monthlyBudget > 0 ? paymentPlan.monthlyBudget.toLocaleString() : ""
  );
  const [tempBudget, setTempBudget] = useState(monthlyBudget);

  // Determine plan state
  const isInitiated = paymentPlan.status === "initiated";
  const hasNoDebts = paymentPlan.debts.length === 0;
  const needsBudget = isInitiated && paymentPlan.debts.length > 0 && paymentPlan.monthlyBudget === 0;
  const isActivePlan = !isInitiated;

  // Calculate minimum required budget
  const minimumBudget = paymentPlan.debts.reduce((sum, debt) => sum + debt.minimumPayment, 0);

  const totalRemaining = paymentPlan.debts.reduce((acc, debt) => acc + debt.balance, 0);
  const totalPaid = paymentPlan.debts.reduce((acc, debt) => acc + debt.principalPaid + debt.interestPaid, 0);
  const overallProgress = totalRemaining + totalPaid > 0 ? Math.round((totalPaid / (totalRemaining + totalPaid)) * 100) : 0;

  const handleBudgetSave = () => {
    const budgetValue = parseInt(tempBudget.replace(/,/g, "")) || 0;
    if (budgetValue < minimumBudget) {
      toast({
        title: "Budget Too Low",
        description: `Your budget must be at least $${minimumBudget.toLocaleString()} to cover minimum payments.`,
        variant: "destructive",
      });
      return;
    }
    setMonthlyBudget(tempBudget);
    setIsEditingBudget(false);
    toast({
      title: "Budget Updated",
      description: `Monthly budget set to $${tempBudget}`,
    });
  };

  const handleActivatePlan = () => {
    const budgetValue = parseInt(monthlyBudget.replace(/,/g, "")) || 0;
    if (budgetValue < minimumBudget) {
      toast({
        title: "Budget Required",
        description: `Please set a budget of at least $${minimumBudget.toLocaleString()} to activate the plan.`,
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Plan Activated!",
      description: "Your debt payoff plan is now active. Start tracking your progress!",
    });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <Header />
      <div className="container max-w-7xl mx-auto px-4 py-8 pt-24">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{paymentPlan.name}</h1>
              <div className="flex items-center gap-4 mt-1">
                <p className="text-muted-foreground">
                  {paymentPlan.method === "snowball" ? "Snowball" : "Avalanche"} Strategy
                </p>
                {isActivePlan && (
                  <div className="flex items-center gap-2">
                    {isEditingBudget ? (
                      <>
                        <span className="text-sm text-muted-foreground">Monthly budget:</span>
                        <Input
                          className="w-24 h-7 text-sm"
                          value={tempBudget}
                          onChange={(e) => setTempBudget(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleBudgetSave()}
                          autoFocus
                        />
                        <Button size="sm" variant="ghost" className="h-7 px-2" onClick={handleBudgetSave}>
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 px-2"
                          onClick={() => {
                            setIsEditingBudget(false);
                            setTempBudget(monthlyBudget);
                          }}
                        >
                          <XCircle className="h-4 w-4 text-muted-foreground" />
                        </Button>
                      </>
                    ) : (
                      <>
                        <span className="text-sm text-muted-foreground">Monthly budget:</span>
                        <span className="text-sm font-medium">${monthlyBudget}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 w-7 p-0"
                          onClick={() => setIsEditingBudget(true)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* STATE 1: No Debts - Prompt to add debts */}
        {hasNoDebts && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="max-w-md text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-violet-500/20 to-violet-500/10 flex items-center justify-center">
                <CreditCard className="h-10 w-10 text-violet-500" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-3">Add Your First Debt</h2>
              <p className="text-muted-foreground mb-8">
                Start your debt-free journey by adding the debts you want to pay off. We'll help you create a personalized payoff strategy.
              </p>
              <AddNewDebtModal>
                <Button variant="hero" size="lg" className="gap-2">
                  <Plus className="h-5 w-5" />
                  Add Your First Debt
                </Button>
              </AddNewDebtModal>
            </div>
          </div>
        )}

        {/* STATE 2: Has Debts, Needs Budget */}
        {needsBudget && (
          <>
            {/* Budget Setup Banner */}
            <Card className="mb-8 border-2 border-amber-500/30 bg-gradient-to-r from-amber-500/5 via-amber-500/10 to-amber-500/5 overflow-hidden">
              <CardContent className="p-0">
                <div className="flex flex-col lg:flex-row items-stretch">
                  {/* Left: Info */}
                  <div className="flex-1 p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-amber-500/20">
                        <DollarSign className="h-6 w-6 text-amber-600" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-foreground">Set Your Monthly Budget</h2>
                        <p className="text-sm text-muted-foreground">One step away from activating your plan</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4 mb-6">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-amber-600">1</span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Minimum required: ${minimumBudget.toLocaleString()}/month</p>
                          <p className="text-sm text-muted-foreground">This covers all your minimum payments</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-primary">2</span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Add extra to power your strategy</p>
                          <p className="text-sm text-muted-foreground">
                            Every dollar above minimum activates your payoff strategy — the more you add, 
                            the faster you become debt-free
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Budget Input */}
                    <div className="flex items-center gap-4">
                      <div className="relative flex-1 max-w-xs">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          type="text"
                          placeholder={minimumBudget.toLocaleString()}
                          value={monthlyBudget}
                          onChange={(e) => setMonthlyBudget(e.target.value)}
                          className="pl-10 h-12 text-lg font-semibold"
                        />
                      </div>
                      <Button 
                        variant="hero" 
                        size="lg" 
                        className="gap-2 h-12"
                        onClick={handleActivatePlan}
                      >
                        <Zap className="h-5 w-5" />
                        Activate Plan
                      </Button>
                    </div>
                  </div>

                  {/* Right: Debt Summary */}
                  <div className="lg:w-80 bg-background/50 border-t lg:border-t-0 lg:border-l border-border p-6">
                    <h3 className="font-semibold text-foreground mb-4">Your Debts</h3>
                    <div className="space-y-3">
                      {paymentPlan.debts.map((debt) => (
                        <div key={debt.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                          <div className="flex items-center gap-3">
                            <div className="p-1.5 rounded-md bg-primary/10">
                              <CreditCard className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground line-clamp-1">{debt.name}</p>
                              <p className="text-xs text-muted-foreground">{debt.interestRate}% APR</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-foreground">${debt.balance.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">${debt.minimumPayment}/mo min</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-border">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Total Debt</span>
                        <span className="text-lg font-bold text-foreground">${totalRemaining.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-sm text-muted-foreground">Min. Payment</span>
                        <span className="text-sm font-medium text-foreground">${minimumBudget.toLocaleString()}/mo</span>
                      </div>
                    </div>
                    <AddNewDebtModal>
                      <Button variant="outline" size="sm" className="w-full mt-4 gap-2">
                        <Plus className="h-4 w-4" />
                        Add Another Debt
                      </Button>
                    </AddNewDebtModal>
                  </div>
                </div>
            </CardContent>
            </Card>

            {/* Info Boxes */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border">
                <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                  <Info className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Flexible Budget</p>
                  <p className="text-sm text-muted-foreground">
                    You can adjust your monthly budget anytime. Life changes, and your plan can adapt with you.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border">
                <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                  <Info className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Dynamic Plan Updates</p>
                  <p className="text-sm text-muted-foreground">
                    Add new debts or update existing ones anytime. Your payoff strategy will automatically recalculate.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* STATE 3: Active Plan - Full Dashboard */}
        {isActivePlan && (
          <>
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <DollarSign className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">${totalRemaining.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Total Remaining</div>
                </div>
              </div>
              <div className="border-t pt-3 space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Principal</span>
                  <span className="font-medium">
                    ${(totalRemaining * 0.85).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Interest</span>
                  <span className="font-medium">
                    ${(totalRemaining * 0.15).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <DollarSign className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">${totalPaid.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Total Paid</div>
                </div>
              </div>
              <div className="border-t pt-3 space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Principal</span>
                  <span className="font-medium">
                    ${(totalPaid * 0.75).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Interest</span>
                  <span className="font-medium">
                    ${(totalPaid * 0.25).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-blue-100 rounded-md">
                      <CreditCard className="h-3.5 w-3.5 text-blue-600" />
                    </div>
                    <span className="text-sm text-muted-foreground">Active Debts</span>
                  </div>
                  <span className="text-lg font-bold text-foreground">{paymentPlan.debts.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-green-100 rounded-md">
                      <CheckCircle className="h-3.5 w-3.5 text-green-600" />
                    </div>
                    <span className="text-sm text-muted-foreground">Paid-off Debts</span>
                  </div>
                  <span className="text-lg font-bold text-green-600">0</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-gray-100 rounded-md">
                      <XCircle className="h-3.5 w-3.5 text-gray-500" />
                    </div>
                    <span className="text-sm text-muted-foreground">Closed Debts</span>
                  </div>
                  <span className="text-lg font-bold text-foreground">0</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Percent className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{overallProgress}%</div>
                  <div className="text-sm text-muted-foreground">Progress</div>
                </div>
              </div>
              <div className="border-t pt-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Strategy Effect</span>
                  <div className="text-right">
                    <span className="text-sm font-bold text-primary">
                      $
                      {(Number(monthlyBudget.replace(",", "")) * 0.32).toLocaleString(undefined, {
                        maximumFractionDigits: 0,
                      })}
                    </span>
                    <span className="text-xs text-muted-foreground ml-1">(32%)</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Saved Interest</span>
                  <div className="text-right">
                    <span className="text-sm font-bold text-green-600">$4,280</span>
                    <span className="text-xs text-muted-foreground ml-1">(18%)</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="debts" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="debts">Your Debts</TabsTrigger>
            <TabsTrigger value="calculate">Calculate Plan</TabsTrigger>
          </TabsList>

          <TabsContent value="debts" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">Your Debts</h2>
              <AddNewDebtModal>
                <Button variant="hero">
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Debt
                </Button>
              </AddNewDebtModal>
            </div>

            <div className="grid gap-6">
              {paymentPlan.debts.map((debt) => (
                <DebtTile key={debt.id} debt={debt} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="calculate" className="space-y-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Debt Payoff Calculator</h2>
                <p className="text-muted-foreground">
                  Month-by-month breakdown of your {paymentPlan.method === "snowball" ? "Snowball" : "Avalanche"}{" "}
                  strategy vs minimum payments
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button variant="secondary">
                  <Mail className="h-4 w-4 mr-2" />
                  Send in email
                </Button>
                <Button variant="secondary">
                  <FileText className="h-4 w-4 mr-2" />
                  Export to CSV
                </Button>
              </div>
            </div>

            {/* Calculation Table */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Payment Schedule & Projections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b">
                      <tr className="text-left">
                        <th className="p-3 font-medium">#</th>
                        <th className="p-3 font-medium">Month</th>
                        <th className="p-3 font-medium">Credit Cards</th>
                        <th className="p-3 font-medium">Student Loan</th>
                        <th className="p-3 font-medium">Auto Loan</th>
                        <th className="p-3 font-medium">Extra Payment</th>
                        <th className="p-3 font-medium">Total Interest</th>
                        <th className="p-3 font-medium">Remaining Balance</th>
                        <th className="p-3 font-medium">Total Payments</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* Sample calculation rows - first few months */}
                      <tr className="border-b hover:bg-muted/50">
                        <td className="p-3">1</td>
                        <td className="p-3">Jan 2025</td>
                        <td className="p-3">$485.00</td>
                        <td className="p-3">$180.00</td>
                        <td className="p-3">$340.00</td>
                        <td className="p-3 text-primary font-medium">$200.00</td>
                        <td className="p-3">$89.23</td>
                        <td className="p-3">$30,910.77</td>
                        <td className="p-3">$1,205.00</td>
                      </tr>
                      <tr className="border-b hover:bg-muted/50">
                        <td className="p-3">2</td>
                        <td className="p-3">Feb 2025</td>
                        <td className="p-3">$485.00</td>
                        <td className="p-3">$180.00</td>
                        <td className="p-3">$340.00</td>
                        <td className="p-3 text-primary font-medium">$200.00</td>
                        <td className="p-3">$86.45</td>
                        <td className="p-3">$30,392.22</td>
                        <td className="p-3">$1,205.00</td>
                      </tr>
                      <tr className="border-b hover:bg-muted/50">
                        <td className="p-3">3</td>
                        <td className="p-3">Mar 2025</td>
                        <td className="p-3">$485.00</td>
                        <td className="p-3">$180.00</td>
                        <td className="p-3">$340.00</td>
                        <td className="p-3 text-primary font-medium">$200.00</td>
                        <td className="p-3">$83.62</td>
                        <td className="p-3">$29,870.84</td>
                        <td className="p-3">$1,205.00</td>
                      </tr>
                      <tr className="border-b hover:bg-muted/50">
                        <td className="p-3">4</td>
                        <td className="p-3">Apr 2025</td>
                        <td className="p-3">$485.00</td>
                        <td className="p-3">$180.00</td>
                        <td className="p-3">$340.00</td>
                        <td className="p-3 text-primary font-medium">$200.00</td>
                        <td className="p-3">$80.74</td>
                        <td className="p-3">$29,346.58</td>
                        <td className="p-3">$1,205.00</td>
                      </tr>
                      <tr className="border-b hover:bg-muted/50">
                        <td className="p-3">5</td>
                        <td className="p-3">May 2025</td>
                        <td className="p-3">$285.00</td>
                        <td className="p-3">$180.00</td>
                        <td className="p-3">$340.00</td>
                        <td className="p-3 text-primary font-medium">$400.00</td>
                        <td className="p-3">$77.81</td>
                        <td className="p-3">$28,619.39</td>
                        <td className="p-3">$1,205.00</td>
                      </tr>
                      <tr className="border-b hover:bg-muted/50 bg-green-50">
                        <td className="p-3">6</td>
                        <td className="p-3">Jun 2025</td>
                        <td className="p-3 text-green-600 font-medium">Paid Off!</td>
                        <td className="p-3">$180.00</td>
                        <td className="p-3">$340.00</td>
                        <td className="p-3 text-primary font-medium">$685.00</td>
                        <td className="p-3">$74.83</td>
                        <td className="p-3">$28,089.22</td>
                        <td className="p-3">$1,205.00</td>
                      </tr>
                      <tr className="text-center text-muted-foreground">
                        <td colSpan={9} className="p-4">
                          ... continuing monthly payments until debt free ...
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Comparison Results */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Minimum Payment Approach */}
              <Card className="border-destructive/30">
                <CardHeader className="bg-destructive/5">
                  <CardTitle className="flex items-center gap-2 text-destructive">
                    <AlertTriangle className="h-5 w-5" />
                    Paying Only Minimum Amounts
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total principal & interest:</span>
                    <span className="font-bold text-destructive">$34,250</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Interest:</span>
                    <span className="font-bold text-destructive">$3,250</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Percentage paid in interest:</span>
                    <span className="font-bold text-destructive">9.48%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Years until debt free:</span>
                    <span className="font-bold text-destructive">
                      4.2 <span className="text-sm">(50 Months)</span>
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-muted-foreground">Debt free date:</span>
                    <div className="text-center">
                      <span className="inline-block bg-destructive text-white px-3 py-1 rounded text-sm font-medium">
                        Feb 2029
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Strategic Approach */}
              <Card className="border-primary/30">
                <CardHeader className="bg-primary/5">
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <CheckCircle className="h-5 w-5" />
                    Your {paymentPlan.method === "snowball" ? "Snowball" : "Avalanche"} Strategy
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total principal & interest:</span>
                    <span className="font-bold text-primary">$32,890</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Interest:</span>
                    <span className="font-bold text-primary">$1,890</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Percentage paid in interest:</span>
                    <span className="font-bold text-primary">5.75%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Years until debt free:</span>
                    <span className="font-bold text-primary">
                      2.3 <span className="text-sm">(28 Months)</span>
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-muted-foreground">Debt free date:</span>
                    <div className="text-center">
                      <span className="inline-block bg-primary text-white px-3 py-1 rounded text-sm font-medium">
                        Jun 2027
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Savings Summary */}
            <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-primary mb-4 text-center">Your Potential Savings</h3>
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">$1,360</div>
                    <div className="text-sm text-muted-foreground">Interest Saved</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">22 months</div>
                    <div className="text-sm text-muted-foreground">Time Saved</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">3.73%</div>
                    <div className="text-sm text-muted-foreground">Less Interest %</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        </>
        )}
      </div>
    </div>
  );
};

export default PaymentPlanDetail;
