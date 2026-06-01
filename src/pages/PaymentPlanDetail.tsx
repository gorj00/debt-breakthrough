import React from "react";
import Header from "@/components/Landing/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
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
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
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
  ChevronRight,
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
  RefreshCw,
  Loader2,
  X,
  Printer,
  FileDown,
  TrendingUp,
  TrendingDown,
  Target,
  Brain,
  ExternalLink,
  Info,
  HelpCircle,
  Bell,
  MessageSquare,
  CheckCircle2,
  Calculator,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { format, addMonths, parse, isValid } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import { AddNewDebtModal } from "@/components/AddDebtModal";
import StrategyVisualization from "@/components/StrategyVisualization";
import { PaymentModal } from "@/components/PaymentModal";
import { ChangeStrategyModal } from "@/components/ChangeStrategyModal";
import PaymentCalendar from "@/components/PaymentCalendar";
import { PaymentActionButton } from "@/components/PaymentActionButton";
import type { LucideIcon } from "lucide-react";
import {
  ApiHttpError,
  apiService,
  EDebtType,
  EPlanStatus,
  EPlanType,
  type DebtListInitiatedPlanOut,
  type PlanDetailSummaryOut,
} from "@/lib/api";
import { formatCurrencyAmount } from "@/lib/formatCurrency";

/** Backend rate is a fraction; show as % with at most 2 decimal places (integer rounding avoids float noise). */
function formatInitiatedDebtAprPercent(backendRate: number): string {
  const percent = backendRate * 100;
  const roundedPercent = Math.round(percent * 100) / 100;
  return roundedPercent.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

type PlanUiMethod = "snowball" | "avalanche" | "ai-dynamic";

function planTypeToUiMethod(type: EPlanType): PlanUiMethod {
  switch (type) {
    case EPlanType.SNOWBALL:
      return "snowball";
    case EPlanType.AVALANCHE:
      return "avalanche";
    case EPlanType.AI_DYNAMIC:
      return "ai-dynamic";
  }
}

function planMethodDisplayName(method: PlanUiMethod, variant: "short" | "long" = "long"): string {
  switch (method) {
    case "snowball":
      return variant === "short" ? "Snowball" : "Snowball Strategy";
    case "avalanche":
      return variant === "short" ? "Avalanche" : "Avalanche Strategy";
    case "ai-dynamic":
      return variant === "short" ? "AI Dynamic" : "AI Dynamic Strategy";
  }
}

function initiatedPlanDebtTypeIcon(debtType: EDebtType): LucideIcon {
  switch (debtType) {
    case EDebtType.CREDIT_CARD:
      return CreditCard;
    case EDebtType.STUDENT_LOAN:
      return GraduationCap;
    case EDebtType.MORTGAGE:
      return Home;
    case EDebtType.AUTO_LOAN:
      return Car;
    case EDebtType.LOAN:
    case EDebtType.FAMILY_LOAN:
    case EDebtType.FRIENDS_LOAN:
    case EDebtType.EMPLOYEE_LOAN:
    case EDebtType.MEDICAL_LOAN:
      return Banknote;
    case EDebtType.OTHER:
    default:
      return DollarSign;
  }
}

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
  method: "snowball" | "avalanche" | "ai-dynamic";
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
  "6": {
    id: "6",
    name: "Avalanche Debt Freedom Journey",
    method: "avalanche",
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
  "7": {
    id: "7",
    name: "Quick Payoff Plan",
    method: "avalanche",
    status: "initiated",
    debts: [
      {
        id: "1",
        name: "Chase Sapphire Card",
        type: "credit-card",
        balance: 5200,
        originalBalance: 5200,
        interestRate: 19.99,
        minimumPayment: 150,
        dueDate: 20,
        principalPaid: 0,
        interestPaid: 0,
        lumpSumFee: 0,
        autopay: false,
      },
    ],
    totalDebt: 5200,
    totalPaid: 0,
    monthlyBudget: 0,
    createdAt: "2024-12-30",
  },
};

type PlanTrackingStatus = "paid-auto" | "paid" | "extra" | "missed" | "unpaid" | "paid-extra" | "completed";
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

interface MergedPlanDebtData {
  debtId: string;
  debtName: string;
  payment: number;
  principal: number;
  interest: number;
  status: PlanTrackingStatus;
}

interface MergedPlanRow {
  id: string;
  month: string;
  debts: MergedPlanDebtData[];
  strategyEffect: number;
  totalPayment: number;
  totalPrincipal: number;
  totalInterest: number;
  totalSaved: number;
  totalRemainingBalance: number;
  overallStatus: PlanTrackingStatus;
  rowType: PlanTrackingRowType;
  subRows?: MergedPlanRow[];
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
    case "completed":
      return <CheckCircle2 className="h-4 w-4" />;
  }
};

const getStatusStyles = (status: PlanTrackingStatus) => {
  switch (status) {
    case "paid-auto":
      return "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800/50";
    case "paid":
      return "bg-primary/10 text-primary border-primary/20 dark:bg-primary/20 dark:text-primary dark:border-primary/30";
    case "extra":
      return "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-300 dark:border-purple-800/50";
    case "paid-extra":
      return "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-300 dark:border-purple-800/50";
    case "missed":
      return "bg-red-100 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-300 dark:border-red-800/50";
    case "unpaid":
      return "bg-muted text-muted-foreground border-border";
    case "completed":
      return "bg-green-100 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-300 dark:border-green-800/50";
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
    case "completed":
      return "Paid off";
  }
};

// Helper to format number: max 2 decimal places, but only if there are decimals
const formatNumber = (num: number): string => {
  if (num % 1 === 0) {
    return num.toString();
  }
  return num.toFixed(2);
};

// Generate merged plan tracking data showing all debts side-by-side (all mocked)
const generateMergedPlanTrackingData = (debts: Debt[]): MergedPlanRow[] => {
  const rows: MergedPlanRow[] = [];

  // Track which debts are paid off (index 0 = first debt, index 1 = second debt, index 2 = third debt)
  // First debt (index 0) paid off after row 5 (May 2024)
  // Second debt (index 1) paid off after row 7 (Jul 2024)
  // Third debt (index 2) paid off after row 10 (Aug 2024)
  const getDebtStatus = (debtIdx: number, rowNum: number): PlanTrackingStatus => {
    if (debtIdx === 0 && rowNum > 5) return "completed";
    if (debtIdx === 1 && rowNum > 7) return "completed";
    if (debtIdx === 2 && rowNum > 10) return "completed";
    return "paid-auto" as PlanTrackingStatus;
  };

  const getDebtData = (debtIdx: number, rowNum: number, basePayment: number[], basePrincipal: number[], baseInterest: number[], statusOverride?: PlanTrackingStatus) => {
    // Check if debt is completed first - if so, always return completed status
    const completedStatus = getDebtStatus(debtIdx, rowNum);
    if (completedStatus === "completed") {
      return {
        debtId: debts[debtIdx].id,
        debtName: debts[debtIdx].name,
        payment: 0,
        principal: 0,
        interest: 0,
        status: "completed" as PlanTrackingStatus,
      };
    }
    // If not completed, use the override or default status
    const status = statusOverride || completedStatus;
    return {
      debtId: debts[debtIdx].id,
      debtName: debts[debtIdx].name,
      payment: basePayment[debtIdx] || 250.00,
      principal: basePrincipal[debtIdx] || 220.00,
      interest: baseInterest[debtIdx] || 30.00,
      status: status,
    };
  };

  // Row 1: Jan 2024 - Paid auto (all debts)
  rows.push({
    id: "merged-row-1",
    month: "Jan 2024",
    debts: debts.map((debt, idx) => getDebtData(idx, 1, [485.00, 180.00, 1200.00, 340.00, 120.00], [450.00, 175.00, 1180.00, 330.00, 115.00], [35.00, 5.00, 20.00, 10.00, 5.00])),
    strategyEffect: 1250.50,
    totalPayment: 2325.00,
    totalPrincipal: 2250.00,
    totalInterest: 75.00,
    totalSaved: 1250.50,
    totalRemainingBalance: 198750.00,
    overallStatus: "paid-auto",
    rowType: "normal",
  });

  // Row 2: Feb 2024 - Paid auto
  rows.push({
    id: "merged-row-2",
    month: "Feb 2024",
    debts: debts.map((debt, idx) => getDebtData(idx, 2, [485.00, 180.00, 1200.00, 340.00, 120.00], [452.00, 176.00, 1182.00, 331.00, 116.00], [33.00, 4.00, 18.00, 9.00, 4.00])),
    strategyEffect: 1318.50,
    totalPayment: 2325.00,
    totalPrincipal: 2257.00,
    totalInterest: 68.00,
    totalSaved: 1318.50,
    totalRemainingBalance: 196493.00,
    overallStatus: "paid-auto",
    rowType: "normal",
  });

  // Row 3: Mar 2024 - Parent row with Paid + Extra
  const regularDebtData: MergedPlanDebtData[] = debts.map((debt, idx) => getDebtData(idx, 3, [485.00, 180.00, 1200.00, 340.00, 120.00], [454.00, 177.00, 1184.00, 332.00, 117.00], [31.00, 3.00, 16.00, 8.00, 3.00], "paid"));

  const extraDebtData: MergedPlanDebtData[] = debts.map((debt, idx) => {
    if (getDebtStatus(idx, 3) === "completed") {
      return {
        debtId: debt.id,
        debtName: debt.name,
        payment: 0,
        principal: 0,
        interest: 0,
        status: "completed" as PlanTrackingStatus,
      };
    }
    return {
      debtId: debt.id,
      debtName: debt.name,
      payment: [200.00, 50.00, 150.00, 75.00, 25.00][idx] || 100.00,
      principal: [200.00, 50.00, 150.00, 75.00, 25.00][idx] || 100.00,
      interest: 0,
      status: "extra" as PlanTrackingStatus,
    };
  });

  rows.push({
    id: "merged-row-3",
    month: "Mar 2024",
    debts: regularDebtData.map((d, idx) => {
      // If debt is completed, don't add extra payment
      if (d.status === "completed") {
        return d;
      }
      return {
        ...d,
        payment: d.payment + extraDebtData[idx].payment,
        principal: d.principal + extraDebtData[idx].principal,
      };
    }),
    strategyEffect: 1393.50,
    totalPayment: 2825.00,
    totalPrincipal: 2750.00,
    totalInterest: 75.00,
    totalSaved: 1393.50,
    totalRemainingBalance: 193743.00,
    overallStatus: "paid-extra",
    rowType: "parent",
    subRows: [
      {
        id: "merged-row-3-sub-1",
        month: "",
        debts: regularDebtData,
        strategyEffect: 0,
        totalPayment: 2325.00,
        totalPrincipal: 2264.00,
        totalInterest: 75.00,
        totalSaved: 0,
        totalRemainingBalance: 0,
        overallStatus: "paid",
        rowType: "subrow",
      },
      {
        id: "merged-row-3-sub-2",
        month: "",
        debts: extraDebtData,
        strategyEffect: 0,
        totalPayment: 500.00,
        totalPrincipal: 500.00,
        totalInterest: 0,
        totalSaved: 0,
        totalRemainingBalance: 0,
        overallStatus: "extra",
        rowType: "subrow",
      },
    ],
  });

  // Row 4: Filler - Extra payment recalculation
  rows.push({
    id: "merged-row-4",
    month: "",
    debts: [],
    strategyEffect: 0,
    totalPayment: 0,
    totalPrincipal: 0,
    totalInterest: 0,
    totalSaved: 0,
    totalRemainingBalance: 0,
    overallStatus: "extra",
    rowType: "filler-extra",
  });

  // Row 5: Apr 2024 - Paid auto
  rows.push({
    id: "merged-row-5",
    month: "Apr 2024",
    debts: debts.map((debt, idx) => getDebtData(idx, 5, [485.00, 180.00, 1200.00, 340.00, 120.00], [456.00, 178.00, 1186.00, 333.00, 118.00], [29.00, 2.00, 14.00, 7.00, 2.00])),
    strategyEffect: 1447.50,
    totalPayment: 2325.00,
    totalPrincipal: 2271.00,
    totalInterest: 54.00,
    totalSaved: 1447.50,
    totalRemainingBalance: 191472.00,
    overallStatus: "paid-auto",
    rowType: "normal",
  });

  // Row 6: May 2024 - Paid auto (first debt still active, will be paid off after this)
  rows.push({
    id: "merged-row-6",
    month: "May 2024",
    debts: debts.map((debt, idx) => getDebtData(idx, 6, [485.00, 180.00, 1200.00, 340.00, 120.00], [458.00, 179.00, 1188.00, 334.00, 119.00], [27.00, 1.00, 12.00, 6.00, 1.00])),
    strategyEffect: 1494.50,
    totalPayment: 2325.00,
    totalPrincipal: 2278.00,
    totalInterest: 47.00,
    totalSaved: 1494.50,
    totalRemainingBalance: 189194.00,
    overallStatus: "paid-auto",
    rowType: "normal",
  });

  // Row 7: Jun 2024 - Missed (first debt now paid off)
  rows.push({
    id: "merged-row-7",
    month: "Jun 2024",
    debts: debts.map((debt, idx) => {
      // Check if debt is completed first
      if (getDebtStatus(idx, 7) === "completed") {
        return {
          debtId: debt.id,
          debtName: debt.name,
          payment: 0,
          principal: 0,
          interest: 0,
          status: "completed" as PlanTrackingStatus,
        };
      }
      // For non-completed debts, show missed payment
      return {
        debtId: debt.id,
        debtName: debt.name,
        payment: 0,
        principal: 0,
        interest: [40.00, 8.00, 25.00, 12.00, 5.00][idx] || 30.00,
        status: "missed" as PlanTrackingStatus,
      };
    }),
    strategyEffect: 1494.50,
    totalPayment: 0,
    totalPrincipal: 0,
    totalInterest: 90.00,
    totalSaved: 1494.50,
    totalRemainingBalance: 189284.00,
    overallStatus: "missed",
    rowType: "normal",
  });

  // Row 8: Filler - Missed payment recalculation
  rows.push({
    id: "merged-row-8",
    month: "",
    debts: [],
    strategyEffect: 0,
    totalPayment: 0,
    totalPrincipal: 0,
    totalInterest: 0,
    totalSaved: 0,
    totalRemainingBalance: 0,
    overallStatus: "missed",
    rowType: "filler-missed",
  });

  // Row 9: Jul 2024 - Paid (first debt paid off, second debt still active, will be paid off after this)
  rows.push({
    id: "merged-row-9",
    month: "Jul 2024",
    debts: debts.map((debt, idx) => getDebtData(idx, 9, [485.00, 180.00, 1200.00, 340.00, 120.00], [460.00, 180.00, 1190.00, 335.00, 120.00], [25.00, 0.00, 10.00, 5.00, 0.00], "paid")),
    strategyEffect: 1534.50,
    totalPayment: 2325.00,
    totalPrincipal: 2285.00,
    totalInterest: 40.00,
    totalSaved: 1534.50,
    totalRemainingBalance: 186999.00,
    overallStatus: "paid",
    rowType: "normal",
  });

  // Row 10: Filler - Plan change recalculation
  rows.push({
    id: "merged-row-10",
    month: "",
    debts: [],
    strategyEffect: 0,
    totalPayment: 0,
    totalPrincipal: 0,
    totalInterest: 0,
    totalSaved: 0,
    totalRemainingBalance: 0,
    overallStatus: "paid",
    rowType: "filler-plan-change",
  });

  // Row 11: Aug 2024 - Paid auto (first and second debts paid off, third debt still active, will be paid off after this)
  rows.push({
    id: "merged-row-11",
    month: "Aug 2024",
    debts: debts.map((debt, idx) => getDebtData(idx, 11, [485.00, 180.00, 1200.00, 340.00, 120.00], [462.00, 181.00, 1192.00, 336.00, 121.00], [23.00, 0.00, 8.00, 4.00, 0.00])),
    strategyEffect: 1567.50,
    totalPayment: 2325.00,
    totalPrincipal: 2292.00,
    totalInterest: 33.00,
    totalSaved: 1567.50,
    totalRemainingBalance: 184707.00,
    overallStatus: "paid-auto",
    rowType: "normal",
  });

  // Row 12-14: Sep, Oct, Nov 2024 - Unpaid (first, second, and third debts now paid off)
  const unpaidMonths = ["Sep 2024", "Oct 2024", "Nov 2024"];
  unpaidMonths.forEach((month, i) => {
    rows.push({
      id: `merged-row-${12 + i}`,
      month,
      debts: debts.map((debt, idx) => getDebtData(idx, 12 + i, [485.00, 180.00, 1200.00, 340.00, 120.00], [464.00, 182.00, 1194.00, 337.00, 122.00], [21.00, 0.00, 6.00, 3.00, 0.00], "unpaid")),
      strategyEffect: 1593.50 + (i * 31.00),
      totalPayment: 2325.00,
      totalPrincipal: 2299.00,
      totalInterest: 26.00,
      totalSaved: 1593.50 + (i * 31.00),
      totalRemainingBalance: 182408.00 - (i * 2299.00),
      overallStatus: "unpaid",
      rowType: "normal",
    });
  });

  return rows;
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

const MergedPlanTrackingTable = ({
  debts,
  timeFilter,
}: {
  debts: Debt[];
  timeFilter?: "1 year" | "3 years" | "5 years" | "All";
}) => {
  const [visibleRows, setVisibleRows] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [showDebtDetails, setShowDebtDetails] = useState(false);
  const allRows = generateMergedPlanTrackingData(debts);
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
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Switch
            id="show-debt-details"
            checked={showDebtDetails}
            onCheckedChange={setShowDebtDetails}
          />
          <Label htmlFor="show-debt-details" className="cursor-pointer">
            Show debt principle and interest
          </Label>
        </div>
      </div>
      <div className="rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold sticky left-0 bg-muted/50 z-10 min-w-[120px]">Month</TableHead>
                {debts.map((debt) => (
                  <React.Fragment key={debt.id}>
                    <TableHead className="font-semibold text-right min-w-[120px] border-l-2 border-border">
                      {debt.name}
                    </TableHead>
                    {showDebtDetails && (
                      <>
                        <TableHead className="font-semibold text-right min-w-[100px]">Principal</TableHead>
                        <TableHead className="font-semibold text-right min-w-[100px]">Interest</TableHead>
                      </>
                    )}
                  </React.Fragment>
                ))}
                <TableHead className="font-semibold text-right min-w-[100px] border-l-4 border-border bg-muted/50 dark:bg-muted/30">Strategy Effect</TableHead>
                <TableHead className="font-semibold text-right min-w-[100px] bg-muted/50 dark:bg-muted/30">Total Payment</TableHead>
                <TableHead className="font-semibold text-right min-w-[100px] bg-muted/50 dark:bg-muted/30">Total Principal</TableHead>
                <TableHead className="font-semibold text-right min-w-[100px] bg-muted/50 dark:bg-muted/30">Total Interest</TableHead>
                <TableHead className="font-semibold text-right min-w-[100px] bg-muted/50 dark:bg-muted/30">Total Saved</TableHead>
                <TableHead className="font-semibold text-right min-w-[100px] bg-muted/50 dark:bg-muted/30">Total Remaining Balance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(() => {
                const firstUnpaidIndex = displayedRows.findIndex((r) => r.overallStatus === "unpaid");
                return displayedRows.map((row, index) => {
                if (row.rowType === "filler-extra") {
                  const colSpan = 1 + (debts.length * (showDebtDetails ? 3 : 1)) + 6; // Month + (debts * columns) + totals (6: Strategy Effect, Total Payment, Total Principal, Total Interest, Total Saved, Total Remaining Balance)
                  return (
                    <TableRow key={row.id} className="bg-purple-100/80 dark:bg-purple-900/30 border-purple-200 dark:border-purple-800/50">
                      <TableCell colSpan={colSpan} className="text-center py-2">
                        <div className="flex items-center justify-center gap-4 text-sm text-purple-700 dark:text-purple-300">
                          <div className="flex items-center gap-2">
                            <RotateCcw className="h-4 w-4" />
                            <span className="font-medium">Plan recalculated due to an extra payment</span>
                          </div>
                          <a
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-purple-700/80 dark:text-purple-300/80 hover:text-purple-800 dark:hover:text-purple-200 transition-colors"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span className="underline underline-offset-2 hover:no-underline">View snapshot</span>
                          </a>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                }

                if (row.rowType === "filler-missed") {
                  const colSpan = 1 + (debts.length * (showDebtDetails ? 3 : 1)) + 6; // Month + (debts * columns) + totals (6)
                  return (
                    <TableRow key={row.id} className="bg-red-100/80 dark:bg-red-900/30 border-red-200 dark:border-red-800/50">
                      <TableCell colSpan={colSpan} className="text-center py-2">
                        <div className="flex items-center justify-center gap-4 text-sm text-red-700 dark:text-red-300">
                          <div className="flex items-center gap-2">
                            <RotateCcw className="h-4 w-4" />
                            <span className="font-medium">Plan recalculated due to a missed payment</span>
                          </div>
                          <a
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-red-700/80 dark:text-red-300/80 hover:text-red-800 dark:hover:text-red-200 transition-colors"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span className="underline underline-offset-2 hover:no-underline">View snapshot</span>
                          </a>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                }

                if (row.rowType === "filler-plan-change") {
                  const colSpan = 1 + (debts.length * (showDebtDetails ? 3 : 1)) + 6; // Month + (debts * columns) + totals (6)
                  return (
                    <TableRow key={row.id} className="bg-muted dark:bg-muted/80 border-border">
                      <TableCell colSpan={colSpan} className="text-center py-2">
                        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <RotateCcw className="h-4 w-4" />
                            <span className="font-medium">Plan recalculated due to a plan change</span>
                          </div>
                          <a
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span className="underline underline-offset-2 hover:no-underline">View snapshot</span>
                          </a>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                }

                const isUnpaid = row.overallStatus === "unpaid";
                const isFirstUnpaid = index === firstUnpaidIndex;
                const isParent = row.rowType === "parent";

                // Render parent row with merged month cell spanning subrows
                if (isParent && row.subRows && row.subRows.length > 0) {
                  return (
                    <React.Fragment key={row.id}>
                      {row.subRows.map((subRow, subIndex) => {
                        const unpaidTextClass = subRow.overallStatus === "unpaid" ? "text-muted-foreground/70" : "";
                        return (
                          <TableRow key={subRow.id} className="hover:bg-muted/30 transition-colors">
                            {subIndex === 0 && (
                              <TableCell rowSpan={row.subRows!.length} className="font-medium align-middle sticky left-0 bg-background z-10">
                                {row.month}
                              </TableCell>
                            )}
                            {debts.map((debt) => {
                              const debtData = subRow.debts.find(d => d.debtId === debt.id) || {
                                debtId: debt.id,
                                debtName: debt.name,
                                payment: 0,
                                principal: 0,
                                interest: 0,
                                status: "paid" as PlanTrackingStatus,
                              };
                              return (
                                <React.Fragment key={debt.id}>
                                  <TableCell className={`text-right border-l-2 border-border ${unpaidTextClass}`}>
                                    <div className="flex flex-col items-end gap-1">
                                      <span>{debtData.status === "completed" ? "-" : `$${formatNumber(debtData.payment)}`}</span>
                                      {debtData.status !== "completed" && (
                                        <span
                                          className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-xs font-medium border ${getStatusStyles(debtData.status)}`}
                                        >
                                          {getStatusIcon(debtData.status)}
                                          {getStatusLabel(debtData.status)}
                                        </span>
                                      )}
                                    </div>
                                  </TableCell>
                                  {showDebtDetails && (
                                    <>
                                      <TableCell className={`text-right ${unpaidTextClass || "text-primary"}`}>
                                        {debtData.status === "completed" ? "-" : `$${formatNumber(debtData.principal)}`}
                                      </TableCell>
                                      <TableCell className={`text-right ${unpaidTextClass || "text-orange-500"}`}>
                                        {debtData.status === "completed" ? "-" : `$${formatNumber(debtData.interest)}`}
                                      </TableCell>
                                    </>
                                  )}
                                </React.Fragment>
                              );
                            })}
                            <TableCell className={`text-right border-l-4 border-border bg-muted/50 dark:bg-muted/30 ${unpaidTextClass}`}>
                              ${formatNumber(subRow.strategyEffect)}
                            </TableCell>
                            <TableCell className={`text-right bg-muted/50 dark:bg-muted/30 ${unpaidTextClass}`}>
                              ${formatNumber(subRow.totalPayment)}
                            </TableCell>
                            <TableCell className={`text-right bg-muted/50 dark:bg-muted/30 ${unpaidTextClass || "text-primary"}`}>
                              ${formatNumber(subRow.totalPrincipal)}
                            </TableCell>
                            <TableCell className={`text-right bg-muted/50 dark:bg-muted/30 ${unpaidTextClass || "text-orange-500"}`}>
                              ${formatNumber(subRow.totalInterest)}
                            </TableCell>
                            <TableCell className={`text-right bg-muted/50 dark:bg-muted/30 ${unpaidTextClass || "text-green-600"}`}>
                              ${formatNumber(subRow.totalSaved)}
                            </TableCell>
                            <TableCell className={`text-right bg-muted/50 dark:bg-muted/30 ${unpaidTextClass || "font-medium"}`}>
                              ${formatNumber(subRow.totalRemainingBalance)}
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
                    <TableCell className={`font-medium sticky left-0 bg-background z-10 ${unpaidTextClass}`}>
                      {row.month}
                    </TableCell>
                    {debts.map((debt) => {
                      const debtData = row.debts.find(d => d.debtId === debt.id) || {
                        debtId: debt.id,
                        debtName: debt.name,
                        payment: 0,
                        principal: 0,
                        interest: 0,
                        status: "paid" as PlanTrackingStatus,
                      };
                      return (
                        <React.Fragment key={debt.id}>
                          <TableCell className={`text-right border-l-2 border-border ${unpaidTextClass}`}>
                            <div className="flex flex-col items-end gap-1">
                              <span>{debtData.status === "completed" ? "-" : `$${formatNumber(debtData.payment)}`}</span>
                              {debtData.status !== "completed" && (
                                <span
                                  className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-xs font-medium border ${getStatusStyles(debtData.status)}`}
                                >
                                  {getStatusIcon(debtData.status)}
                                  {getStatusLabel(debtData.status)}
                                </span>
                              )}
                            </div>
                          </TableCell>
                          {showDebtDetails && (
                            <>
                              <TableCell className={`text-right ${unpaidTextClass || "text-primary"}`}>
                                {debtData.status === "completed" ? "-" : `$${formatNumber(debtData.principal)}`}
                              </TableCell>
                              <TableCell className={`text-right ${unpaidTextClass || "text-orange-500"}`}>
                                {debtData.status === "completed" ? "-" : `$${formatNumber(debtData.interest)}`}
                              </TableCell>
                            </>
                          )}
                        </React.Fragment>
                      );
                    })}
                    <TableCell className={`text-right border-l-4 border-border bg-muted/50 dark:bg-muted/30 ${unpaidTextClass}`}>
                      ${formatNumber(row.strategyEffect)}
                    </TableCell>
                    <TableCell className={`text-right bg-muted/50 dark:bg-muted/30 ${unpaidTextClass}`}>
                      ${formatNumber(row.totalPayment)}
                    </TableCell>
                    <TableCell className={`text-right bg-muted/50 dark:bg-muted/30 ${unpaidTextClass || "text-primary"}`}>
                      ${formatNumber(row.totalPrincipal)}
                    </TableCell>
                    <TableCell className={`text-right bg-muted/50 dark:bg-muted/30 ${unpaidTextClass || "text-orange-500"}`}>
                      ${formatNumber(row.totalInterest)}
                    </TableCell>
                    <TableCell className={`text-right bg-muted/50 dark:bg-muted/30 ${unpaidTextClass || "text-green-600"}`}>
                      ${formatNumber(row.totalSaved)}
                    </TableCell>
                    <TableCell className={`text-right bg-muted/50 dark:bg-muted/30 ${unpaidTextClass || "font-medium"}`}>
                      ${formatNumber(row.totalRemainingBalance)}
                    </TableCell>
                  </TableRow>
                );
              });
            })()}
          </TableBody>
        </Table>
        </div>
      </div>

      {hasMore ? (
        <div className="flex flex-col items-center gap-4 mb-12 pb-8">
          <div className="flex flex-col items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60" />
            <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/20" />
          </div>
          <Button 
            variant="default" 
            size="default"
            onClick={loadMore} 
            disabled={isLoading} 
            className="min-w-[180px] shadow-md hover:shadow-lg transition-shadow"
          >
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
      ) : (
        <div className="mb-16 pb-12" />
      )}
    </div>
  );
};

const PlanTrackingTable = ({
  debtId,
  onViewMergedPlan,
}: {
  debtId: string;
  onViewMergedPlan: () => void;
}) => {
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
      <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 flex items-start gap-2 text-xs text-muted-foreground">
        <Info className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
        <p>
          This payoff schedule relates only to this individual debt. To see a plan that combines all of your debts,{" "}
          <button
            type="button"
            onClick={onViewMergedPlan}
            className="relative top-[2px] inline-flex items-center gap-1.5 text-blue-600/80 hover:text-blue-700 dark:text-blue-400/80 dark:hover:text-blue-300 transition-colors bg-transparent border-0 p-0 m-0 align-baseline"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span className="underline underline-offset-2 hover:no-underline">view merged plan</span>
          </button>
          .
        </p>
      </div>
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
                    <TableRow key={row.id} className="bg-purple-100/80 dark:bg-purple-900/30 border-purple-200 dark:border-purple-800/50">
                      <TableCell colSpan={6} className="text-center py-2">
                        <div className="flex items-center justify-center gap-4 text-sm text-purple-700 dark:text-purple-300">
                          <div className="flex items-center gap-2">
                            <RotateCcw className="h-4 w-4" />
                            <span className="font-medium">Debt recalculated due to an extra payment</span>
                          </div>
                          <a
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-purple-700/80 dark:text-purple-300/80 hover:text-purple-800 dark:hover:text-purple-200 transition-colors"
                          >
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
                    <TableRow key={row.id} className="bg-red-100/80 dark:bg-red-900/30 border-red-200 dark:border-red-800/50">
                      <TableCell colSpan={6} className="text-center py-2">
                        <div className="flex items-center justify-center gap-4 text-sm text-red-700 dark:text-red-300">
                          <div className="flex items-center gap-2">
                            <RotateCcw className="h-4 w-4" />
                            <span className="font-medium">Debt recalculated due to a missed payment</span>
                          </div>
                          <a
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-red-700/80 dark:text-red-300/80 hover:text-red-800 dark:hover:text-red-200 transition-colors"
                          >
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
                    <TableRow key={row.id} className="bg-muted dark:bg-muted/80 border-border">
                      <TableCell colSpan={6} className="text-center py-2">
                        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <RotateCcw className="h-4 w-4" />
                            <span className="font-medium">Debt recalculated due to a plan change</span>
                          </div>
                          <a
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity"
                          >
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
                    <TableCell className={`text-right ${isUnpaid ? "text-muted-foreground/70" : "text-primary"}`}>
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

// Card background tint options:
// "blue" = blue tint (student-loan style)
// "green" = green tint (mortgage style)
// "red" = red tint (credit-card style)
// "purple" = purple tint (auto-loan style)
// "orange" = orange tint (loan style)
// "category" = tint matches debt category
// "none" = no tint, default card styling
type CardTintMode = "blue" | "green" | "red" | "purple" | "orange" | "category" | "none";
const CARD_TINT_MODE = "none" as CardTintMode;

// Tab style options:
// "1" = original tabs (TabsList component)
// "2" = new button-style tabs with icons
type TabStyleMode = "1" | "2";
const TAB_STYLE_MODE = "1" as TabStyleMode;

const getCardTintClasses = (tintMode: CardTintMode = CARD_TINT_MODE) => {
  if (tintMode === "none") {
    return "";
  }
  if (tintMode === "blue") {
    return "bg-gradient-to-br from-blue-50/40 via-white to-white border-blue-100/60 dark:from-blue-950/30 dark:via-zinc-900 dark:to-zinc-900 dark:border-blue-800/30";
  }
  if (tintMode === "green") {
    return "bg-gradient-to-br from-green-50/40 via-white to-white border-green-100/60 dark:from-green-950/30 dark:via-zinc-900 dark:to-zinc-900 dark:border-green-800/30";
  }
  if (tintMode === "red") {
    return "bg-gradient-to-br from-red-50/40 via-white to-white border-red-100/60 dark:from-red-950/30 dark:via-zinc-900 dark:to-zinc-900 dark:border-red-800/30";
  }
  if (tintMode === "purple") {
    return "bg-gradient-to-br from-purple-50/40 via-white to-white border-purple-100/60 dark:from-purple-950/30 dark:via-zinc-900 dark:to-zinc-900 dark:border-purple-800/30";
  }
  if (tintMode === "orange") {
    return "bg-gradient-to-br from-orange-50/40 via-white to-white border-orange-100/60 dark:from-orange-950/30 dark:via-zinc-900 dark:to-zinc-900 dark:border-orange-800/30";
  }
  return "";
};

const getTabTintClasses = (tintMode: CardTintMode = CARD_TINT_MODE) => {
  if (tintMode === "none") {
    return "";
  }
  if (tintMode === "blue") {
    return "data-[state=active]:bg-gradient-to-br data-[state=active]:from-blue-50/40 data-[state=active]:via-white data-[state=active]:to-white";
  }
  if (tintMode === "green") {
    return "data-[state=active]:bg-gradient-to-br data-[state=active]:from-green-50/40 data-[state=active]:via-white data-[state=active]:to-white";
  }
  if (tintMode === "red") {
    return "data-[state=active]:bg-gradient-to-br data-[state=active]:from-red-50/40 data-[state=active]:via-white data-[state=active]:to-white";
  }
  if (tintMode === "purple") {
    return "data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-50/40 data-[state=active]:via-white data-[state=active]:to-white";
  }
  if (tintMode === "orange") {
    return "data-[state=active]:bg-gradient-to-br data-[state=active]:from-orange-50/40 data-[state=active]:via-white data-[state=active]:to-white";
  }
  return "";
};

const DebtTile = ({ debt, onShowMergedPlan }: { debt: Debt; onShowMergedPlan: () => void }) => {
  const navigate = useNavigate();
  const [paymentsSheetOpen, setPaymentsSheetOpen] = useState(false);
  const [notificationsSheetOpen, setNotificationsSheetOpen] = useState(false);
  const [planTrackingSheetOpen, setPlanTrackingSheetOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [newPaymentDate, setNewPaymentDate] = useState(new Date().toISOString().split("T")[0]);
  const [newPaymentAmount, setNewPaymentAmount] = useState("");
  const [isAutopayEnabled, setIsAutopayEnabled] = useState(debt.autopay ?? false);

  // Calculate planned amount (in real app this would come from the strategy)
  const plannedAmount = Math.round(debt.minimumPayment * 1.2); // Mock: 20% more than minimum

  const handleConfirmPayment = (amount: number, option: "planned" | "larger" | "minimum") => {
    toast({
      title: "Payment recorded",
      description: `$${amount.toLocaleString()} payment added to ${debt.name}`,
    });
  };

  // Mock notification history
  const notificationHistory = [
    { id: "1", date: "Dec 15, 2024", type: "reminder", channel: "email" },
    { id: "2", date: "Dec 10, 2024", type: "reminder", channel: "sms" },
    { id: "3", date: "Nov 15, 2024", type: "reminder", channel: "email" },
    { id: "4", date: "Nov 1, 2024", type: "dayoff", channel: "email" },
    { id: "5", date: "Oct 20, 2024", type: "overdue", channel: "sms" },
    { id: "6", date: "Oct 15, 2024", type: "reminder", channel: "email" },
  ];

  const handleViewMergedPlan = () => {
    setPlanTrackingSheetOpen(false);
    // Delay opening merged plan sheet slightly so the sheet close animation can play
    setTimeout(() => {
      onShowMergedPlan();
    }, 250);
  };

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
  
  // Remaining interest (hardcoded)
  const remainingInterestEstimate = 500; // Hardcoded value
  const remainingInterestPercent = (remainingInterestEstimate / total) * 100;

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

  const getDebtTypeBadgeColors = () => {
    switch (debt.type) {
      case "credit-card":
        return "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-300 dark:border-red-800/50";
      case "student-loan":
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800/50";
      case "mortgage":
        return "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-300 dark:border-green-800/50";
      case "auto-loan":
        return "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-300 dark:border-purple-800/50";
      case "loan":
        return "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/30 dark:text-orange-300 dark:border-orange-800/50";
      default:
        return "bg-secondary/50 text-secondary-foreground";
    }
  };

  // Accent border color options:
  // "primary" = app green accent for all tiles
  // "category" = accent matches category badge color
  // "soft-green" = light green accent for all tiles (like mortgage badge)
  // "none" = no accent border
  type AccentMode = "primary" | "category" | "soft-green" | "none";
  const ACCENT_MODE = "none" as AccentMode;


  const getAccentBorderColor = () => {
    if (ACCENT_MODE === "none") {
      return null;
    }
    if (ACCENT_MODE === "primary") {
      return "bg-gradient-to-b from-primary via-primary to-primary/70";
    }
    if (ACCENT_MODE === "soft-green") {
      return "bg-gradient-to-b from-green-200 via-green-200 to-green-100";
    }
    switch (debt.type) {
      case "credit-card":
        return "bg-gradient-to-b from-red-200 via-red-200 to-red-100";
      case "student-loan":
        return "bg-gradient-to-b from-blue-200 via-blue-200 to-blue-100";
      case "mortgage":
        return "bg-gradient-to-b from-green-200 via-green-200 to-green-100";
      case "auto-loan":
        return "bg-gradient-to-b from-purple-200 via-purple-200 to-purple-100";
      case "loan":
        return "bg-gradient-to-b from-orange-200 via-orange-200 to-orange-100";
      default:
        return "bg-gradient-to-b from-primary via-primary to-primary/70";
    }
  };

  const getCardBackgroundColor = () => {
    if (CARD_TINT_MODE === "category") {
      switch (debt.type) {
        case "credit-card":
          return getCardTintClasses("red");
        case "student-loan":
          return getCardTintClasses("blue");
        case "mortgage":
          return getCardTintClasses("green");
        case "auto-loan":
          return getCardTintClasses("purple");
        case "loan":
          return getCardTintClasses("orange");
        default:
          return "";
      }
    }
    return getCardTintClasses(CARD_TINT_MODE);
  };

  const DebtIcon = getDebtIcon();

  // Mock payoff date data
  const payoffInfo = {
    date: new Date(2025, 8, 15), // September 2025
    years: 2,
    months: 3,
  };

  return (
    <Card className={`hover:shadow-elegant transition-all duration-300 overflow-hidden relative ${getCardBackgroundColor()} shadow-sm hover:shadow-lg border`}>
      {/* Left Accent Border - color based on ACCENT_MODE */}
      {getAccentBorderColor() && (
        <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${getAccentBorderColor()} rounded-l-lg`} />
      )}
      {/* Header Row */}
      <div className="p-4 pb-3 pl-5">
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
                      <span className="text-xs text-muted-foreground">APR</span>
                      <p className="text-sm font-medium text-foreground">{debt.interestRate}%</p>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-xs text-muted-foreground">Monthly payment</span>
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
                <h3 className="text-lg font-semibold text-foreground truncate">{debt.name}</h3>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getDebtTypeBadgeColors()} shrink-0`}
                >
                  {getDebtTypeLabel()}
                </span>
                {debt.status === "behind" && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border border-destructive/50 text-destructive bg-destructive/10 shrink-0">
                    <AlertTriangle className="h-3 w-3" />
                    Behind
                  </span>
                )}
                {debt.status === "paid" && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border border-primary/50 text-primary bg-primary/10 shrink-0">
                    <CheckCircle className="h-3 w-3" />
                    Paid
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Banknote className="h-3 w-3" />
                  Min. ${debt.minimumPayment}/mo
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign className="h-3 w-3" />
                  Original: ${debt.originalBalance.toLocaleString()}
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
            <span className="text-primary">
              <span className="text-xl font-semibold">{progressPercentageString}%</span>
              <span className="text-sm font-medium ml-1">paid</span>
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full flex">
              <div className="bg-primary transition-all duration-500" style={{ width: `${principalPercent}%` }} />
              <div className="bg-orange-500 transition-all duration-500" style={{ width: `${interestPercent}%` }} />
              <div className="bg-gray-300 dark:bg-gray-700 transition-all duration-500" style={{ width: `${remainingInterestPercent}%` }} />
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground flex-wrap">
            <span className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-primary" />
              Principal: ${debt.principalPaid.toLocaleString()}
            </span>
            <span className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              Interest: ${debt.interestPaid.toLocaleString()}
            </span>
            <span className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-700" />
              Remaining interest: ${remainingInterestEstimate.toFixed(0) === '0' ? '0' : Math.ceil(remainingInterestEstimate).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="px-4 py-3 bg-muted/30 border-t border-border">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-4 gap-y-2 text-sm">
          <div>
            <p className="text-lg font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded inline-block leading-tight">
              <span className="text-sm font-medium text-primary/85">{format(new Date(), "MMM")} </span>${debt.minimumPayment}
            </p>
            <p className="text-xs text-muted-foreground leading-[1] mt-1 block pl-[6px]">
              {format(addMonths(new Date(), 1), "MMM")} ${debt.minimumPayment}
            </p>
          </div>
          <div>
            <span className="text-muted-foreground text-xs">APR</span>
            <p className="font-medium">{debt.interestRate}%</p>
          </div>
          <div>
            <span className="text-muted-foreground text-xs">Payoff date</span>
            <p className="font-medium">
              {format(payoffInfo.date, "MMM yyyy")}{" "}
              <span className="font-normal text-muted-foreground">
                ({payoffInfo.years > 0 && `${payoffInfo.years}y`}
                {payoffInfo.years > 0 && payoffInfo.months > 0 && " "}
                {payoffInfo.months > 0 && `${payoffInfo.months}m`}
                {payoffInfo.years === 0 && payoffInfo.months === 0 && "< 1m"})
              </span>
            </p>
          </div>
          <div
            onClick={handleAutopayToggle}
            className={`group cursor-pointer rounded-lg px-2 py-1.5 -mx-1 transition-all duration-200 ${
              isAutopayEnabled
                ? "hover:bg-emerald-50 dark:hover:bg-emerald-950/30 border border-transparent hover:border-emerald-200 dark:hover:border-emerald-800/50"
                : "hover:bg-muted/50 dark:hover:bg-muted/80 border border-transparent hover:border-border"
            }`}
          >
            <span className="text-muted-foreground text-xs flex items-center gap-1">
              Autopay
              <Zap
                className={`h-3 w-3 transition-colors ${isAutopayEnabled ? "text-emerald-500 dark:text-emerald-400" : "text-muted-foreground/50"}`}
              />
            </span>
            <div className="font-medium flex items-center gap-1.5 mt-0.5">
              <Switch
                checked={isAutopayEnabled}
                onCheckedChange={handleAutopayToggle}
                onClick={(e) => e.stopPropagation()}
                disabled={debt.paymentState === "completed"}
                className={`data-[state=checked]:bg-emerald-500 h-4 w-11 shrink-0 ${isAutopayEnabled ? "" : "bg-muted-foreground/30"}`}
              />
              <span
                className={`text-sm transition-colors min-w-[28px] ${isAutopayEnabled ? "text-emerald-600 dark:text-emerald-400 font-semibold" : "text-muted-foreground"}`}
              >
                {isAutopayEnabled ? "On" : "Off"}
              </span>
            </div>
          </div>

          {/* Payment State Actions */}
          <div className="col-span-2 sm:col-span-1 flex items-center">
            <PaymentActionButton
              paymentState={debt.paymentState || "pending"}
              minimumPayment={debt.minimumPayment}
              dueDate={debt.dueDate}
              paidDate={debt.paidDate}
              onAddPayment={() => setPaymentModalOpen(true)}
              onWithdraw={() => {
                toast({
                  title: "Withdraw Payment",
                  description: `Withdraw action for ${debt.name}`,
                });
              }}
              onPayExtra={() => {
                setPaymentModalOpen(true);
              }}
              onPayNow={() => {
                setPaymentModalOpen(true);
              }}
            />
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="grid grid-cols-3 border-t border-border">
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
          onClick={() => setNotificationsSheetOpen(true)}
          className="flex items-center justify-center gap-2 rounded-none py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 border-r border-border"
        >
          <Bell className="h-4 w-4" />
          Notifications
        </Button>
        <Button
          variant="ghost"
          onClick={() => setPlanTrackingSheetOpen(true)}
          className="flex items-center justify-center gap-2 rounded-none py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50"
        >
          <FileText className="h-4 w-4" />
          Debt Plan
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
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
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
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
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

      {/* Notifications Sheet */}
      <Sheet open={notificationsSheetOpen} onOpenChange={setNotificationsSheetOpen}>
        <SheetContent
          side="right"
          className="!w-[90vw] !max-w-[90vw] p-0 overflow-hidden [&>button]:hidden sheet-ultra-wide"
        >
          <div className="h-full flex flex-col">
            {/* Header */}
            <div className="px-6 py-5 border-b border-border bg-gradient-to-r from-muted/50 to-background">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-900/30">
                    <Bell className="h-5 w-5 text-rose-600 dark:text-rose-400" />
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
                  onClick={() => setNotificationsSheetOpen(false)}
                  className="rounded-full"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-6 animate-slide-down">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Notification History</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Channel</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {notificationHistory.map((notification) => (
                        <TableRow key={notification.id}>
                          <TableCell className="font-medium">{notification.date}</TableCell>
                          <TableCell>
                            <span
                              className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                notification.type === "reminder"
                                  ? "bg-amber-100 text-amber-700 border border-amber-200 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-800/50"
                                  : notification.type === "overdue"
                                    ? "bg-red-100 text-red-700 border border-red-200 dark:bg-red-950/30 dark:text-red-300 dark:border-red-800/50"
                                    : "bg-blue-100 text-blue-700 border border-blue-200 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800/50"
                              }`}
                            >
                              {notification.type === "reminder"
                                ? "Reminder"
                                : notification.type === "overdue"
                                  ? "Overdue"
                                  : "Day Off"}
                            </span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {notification.channel === "email" ? (
                                <>
                                  <Mail className="h-4 w-4 text-rose-600" />
                                  <span className="text-sm text-muted-foreground">Email</span>
                                </>
                              ) : (
                                <>
                                  <MessageSquare className="h-4 w-4 text-rose-600" />
                                  <span className="text-sm text-muted-foreground">SMS</span>
                                </>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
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
              <PlanTrackingTable debtId={debt.id} onViewMergedPlan={handleViewMergedPlan} />
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Payment Modal */}
      <PaymentModal
        open={paymentModalOpen}
        onOpenChange={setPaymentModalOpen}
        debtName={debt.name}
        plannedAmount={plannedAmount}
        minimumAmount={debt.minimumPayment}
        isOverdue={debt.paymentState === "overdue"}
        onConfirmPayment={handleConfirmPayment}
      />
    </Card>
  );
};

const PaymentPlanDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  // Get the plan based on ID, default to plan "1" if not found
  const currentPlan = mockPaymentPlans[id || "1"] || mockPaymentPlans["1"];
  const [paymentPlan] = useState<PaymentPlan>(currentPlan);
  const [planDetailSummary, setPlanDetailSummary] = useState<PlanDetailSummaryOut | null>(null);
  const [initiatedPlanDebts, setInitiatedPlanDebts] = useState<DebtListInitiatedPlanOut | null>(null);
  const [loadingInitiatedPlanDebts, setLoadingInitiatedPlanDebts] = useState(false);
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [monthlyBudget, setMonthlyBudget] = useState(
    paymentPlan.monthlyBudget > 0 ? paymentPlan.monthlyBudget.toLocaleString() : "",
  );
  const [tempBudget, setTempBudget] = useState(monthlyBudget);
  const [budgetEditModalOpen, setBudgetEditModalOpen] = useState(false);
  const [modalBudget, setModalBudget] = useState(monthlyBudget);
  const [modalSelectedMonth, setModalSelectedMonth] = useState<string>("");
  const [modalSelectedYear, setModalSelectedYear] = useState<string>("");
  const [modalCalculatedBudget, setModalCalculatedBudget] = useState<number | null>(null);
  const [selectedBudgetOption, setSelectedBudgetOption] = useState<1 | 2 | null>(null);
  const [selectedModalBudgetOption, setSelectedModalBudgetOption] = useState<1 | 2 | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [calculatedBudget, setCalculatedBudget] = useState<number | null>(null);
  const [isStrategyVisualizationOpen, setIsStrategyVisualizationOpen] = useState(false);
  const [changeStrategyModalOpen, setChangeStrategyModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("debts");
  const [previousActiveTab, setPreviousActiveTab] = useState<string>("debts");
  const [mergedPlanSheetOpen, setMergedPlanSheetOpen] = useState(false);
  const [mergedPlanTimeFilter, setMergedPlanTimeFilter] = useState<"1 year" | "3 years" | "5 years" | "All">("1 year");
  const [planDetailRefreshKey, setPlanDetailRefreshKey] = useState(0);

  /** Seed activate-plan budget field from GET initiated-debts `initiatedDebtsMinPaymentsSum`. */
  const hasSeededBudgetFromBackend = useRef(false);

  useEffect(() => {
    hasSeededBudgetFromBackend.current = false;
  }, [id, planDetailRefreshKey]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tabParam = params.get("tab");
    if (tabParam === "debts" || tabParam === "calendar" || tabParam === "notifications") {
      setActiveTab(tabParam);
    } else if (tabParam === "calculate") {
      // If URL has "calculate" tab, open the merged plan sheet and default to "debts" tab
      setPreviousActiveTab("debts");
      setActiveTab("debts");
      setMergedPlanSheetOpen(true);
    } else {
      setActiveTab("debts");
    }
  }, [location.search]);

  useEffect(() => {
    let cancelled = false;
    const planId = Number(id);

    if (!Number.isFinite(planId)) {
      toast({
        title: "Could not load plan detail",
        description: "Request was not successful.",
        variant: "destructive",
      });
      navigate("/plans");
      return;
    }

    apiService
      .getPlanDetailOverview(planId)
      .then((summary) => {
        if (!cancelled) {
          setPlanDetailSummary(summary);
        }
      })
      .catch((error) => {
        if (cancelled) {
          return;
        }
        if (error instanceof ApiHttpError && error.errorCode === "E010") {
          toast({
            title: "Could not load plan detail",
            description: "Plan not found.",
            variant: "destructive",
          });
          return;
        }
        toast({
          title: "Could not load plan detail",
          description: "Request was not successful.",
          variant: "destructive",
        });
        navigate("/plans");
      });

    return () => {
      cancelled = true;
    };
  }, [id, navigate, planDetailRefreshKey]);

  useEffect(() => {
    let cancelled = false;
    const planId = Number(id);

    if (!Number.isFinite(planId) || planDetailSummary?.status !== EPlanStatus.INITIATED) {
      setInitiatedPlanDebts(null);
      setLoadingInitiatedPlanDebts(false);
      return;
    }

    setLoadingInitiatedPlanDebts(true);
    setInitiatedPlanDebts(null);

    apiService
      .getInitiatedPlanDebts(planId)
      .then((data) => {
        if (!cancelled) {
          setInitiatedPlanDebts(data);
        }
      })
      .catch((error) => {
        if (cancelled) {
          return;
        }
        if (error instanceof ApiHttpError && error.errorCode === "E010") {
          toast({
            title: "Could not load plan debts",
            description: "Plan not found.",
            variant: "destructive",
          });
        } else {
          toast({
            title: "Could not load plan debts",
            description: "Request was not successful.",
            variant: "destructive",
          });
        }
        if (planDetailSummary) {
          setInitiatedPlanDebts({
            planId,
            currency: planDetailSummary.currency,
            initiatedDebts: [],
            initiatedDebtsBalancesSum: 0,
            initiatedDebtsMinPaymentsSum: 0,
          });
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingInitiatedPlanDebts(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id, planDetailSummary?.status, planDetailSummary?.currency, planDetailRefreshKey]);

  // Safety check: ensure activeTab is always a valid tab (not "calculate")
  useEffect(() => {
    if (activeTab !== "debts" && activeTab !== "calendar" && activeTab !== "notifications") {
      setActiveTab("debts");
    }
  }, [activeTab]);

  // Handlers for merged plan sheet to preserve active tab
  const handleOpenMergedPlanSheet = () => {
    // Store current active tab if it's a valid tab (not "calculate")
    if (activeTab === "debts" || activeTab === "calendar" || activeTab === "notifications") {
      setPreviousActiveTab(activeTab);
    }
    setMergedPlanSheetOpen(true);
  };

  const handleCloseMergedPlanSheet = (open: boolean) => {
    setMergedPlanSheetOpen(open);
    if (!open) {
      // Restore previous active tab when sheet closes
      // If previous tab was "calculate" or invalid, default to "debts"
      if (previousActiveTab === "debts" || previousActiveTab === "calendar" || previousActiveTab === "notifications") {
        setActiveTab(previousActiveTab);
      } else {
        setActiveTab("debts");
      }
    }
  };

  // Notification settings state
  const [notificationsPaused, setNotificationsPaused] = useState(false);
  const [emailMonthlySummary, setEmailMonthlySummary] = useState(true);
  const [emailAutopay, setEmailAutopay] = useState(true);
  const [smsMonthlySummary, setSmsMonthlySummary] = useState(false);
  const [smsAutopay, setSmsAutopay] = useState(true);
  const [debtNotifications, setDebtNotifications] = useState<
    Record<
      string,
      {
        email: { reminder: boolean; dayOff: boolean; overdue: boolean };
        sms: { reminder: boolean; dayOff: boolean; overdue: boolean };
      }
    >
  >(() => {
    const initial: Record<
      string,
      {
        email: { reminder: boolean; dayOff: boolean; overdue: boolean };
        sms: { reminder: boolean; dayOff: boolean; overdue: boolean };
      }
    > = {};
    paymentPlan.debts.forEach((debt) => {
      if (debt.balance > 0) {
        initial[debt.id] = {
          email: { reminder: true, dayOff: true, overdue: true },
          sms: { reminder: false, dayOff: true, overdue: true },
        };
      }
    });
    return initial;
  });

  // Generate month options
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // Generate year options (current year to 50 years ahead)
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth();
  const years = Array.from({ length: 51 }, (_, i) => currentYear + i);

  // Update target date when month/year changes
  const targetDate =
    selectedMonth && selectedYear ? new Date(parseInt(selectedYear), months.indexOf(selectedMonth), 1) : undefined;

  // Calculate months until target date
  const getMonthsUntilTarget = () => {
    if (!targetDate) return null;
    const today = new Date();
    const yearsDiff = targetDate.getFullYear() - today.getFullYear();
    const monthsDiff = targetDate.getMonth() - today.getMonth();
    return yearsDiff * 12 + monthsDiff;
  };

  const monthsUntilTarget = getMonthsUntilTarget();

  // Check if selected date is valid (not in the past)
  const isDateValid = targetDate ? targetDate >= new Date(new Date().getFullYear(), new Date().getMonth(), 1) : true;

  // Calculate date when month/year is selected
  React.useEffect(() => {
    if (selectedMonth && selectedYear && isDateValid) {
      // TODO: Calculate budget based on target date
      setCalculatedBudget(null);
    } else {
      setCalculatedBudget(null);
    }
  }, [selectedMonth, selectedYear, isDateValid]);

  // Modal date calculation
  React.useEffect(() => {
    if (modalSelectedMonth && modalSelectedYear) {
      const monthIndex = months.indexOf(modalSelectedMonth);
      if (monthIndex !== -1) {
        const date = new Date(parseInt(modalSelectedYear), monthIndex, 1);
        const today = new Date();
        const firstOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1);

        if (date >= firstOfCurrentMonth) {
          // TODO: Calculate budget based on target date
          setModalCalculatedBudget(null);
        }
      }
    } else {
      setModalCalculatedBudget(null);
    }
  }, [modalSelectedMonth, modalSelectedYear, months]);

  // Determine plan state
  const isInitiated = planDetailSummary?.status === EPlanStatus.INITIATED;
  const hasNoDebts = isInitiated && planDetailSummary.activeDebtsCount === 0;
  const hasOneDebt = isInitiated && planDetailSummary.activeDebtsCount === 1;
  const needsBudget = isInitiated && planDetailSummary.activeDebtsCount >= 2;
  const isActivePlan = planDetailSummary?.status === EPlanStatus.ACTIVE && (planDetailSummary.activeDebtsCount ?? 0) >= 2;

  const planMethod: PlanUiMethod | null = planDetailSummary
    ? planTypeToUiMethod(planDetailSummary.type)
    : null;

  const isInitiatedDebtsUi = isInitiated && (hasOneDebt || needsBudget);

  // Initiated debt UI only: from DebtListInitiatedPlanOut. `?? 0` = response not in state yet (loading).
  // When `isInitiatedDebtsUi` is false, these are not used for mock plan math — see `activePlanDebts*` below.
  const minimumBudget = isInitiatedDebtsUi
    ? (initiatedPlanDebts?.initiatedDebtsMinPaymentsSum ?? 0)
    : 0;

  useEffect(() => {
    if (!needsBudget || loadingInitiatedPlanDebts || !initiatedPlanDebts) {
      return;
    }
    if (hasSeededBudgetFromBackend.current) {
      return;
    }
    const sum = initiatedPlanDebts.initiatedDebtsMinPaymentsSum;
    if (typeof sum !== "number" || !Number.isFinite(sum) || sum <= 0) {
      return;
    }
    const formatted = Math.round(sum).toLocaleString();
    setMonthlyBudget(formatted);
    setTempBudget(formatted);
    setModalBudget(formatted);
    hasSeededBudgetFromBackend.current = true;
  }, [needsBudget, loadingInitiatedPlanDebts, initiatedPlanDebts]);

  const totalRemaining = isInitiatedDebtsUi
    ? (initiatedPlanDebts?.initiatedDebtsBalancesSum ?? 0)
    : 0;

  const activeDebtsMinPaymentsSum = planDetailSummary?.activeDebtsMinPaymentsSum ?? 0;

  const formatBudgetInputAmount = (amount: number) => {
    if (!Number.isFinite(amount) || amount <= 0) {
      return "";
    }
    return Math.round(amount).toLocaleString();
  };

  const openBudgetEditModal = () => {
    setModalBudget(planDetailSummary ? formatBudgetInputAmount(planDetailSummary.budget) : "");
    setBudgetEditModalOpen(true);
  };

  const resetBudgetEditModal = () => {
    setModalBudget(planDetailSummary ? formatBudgetInputAmount(planDetailSummary.budget) : "");
    setModalSelectedMonth("");
    setModalSelectedYear("");
    setModalCalculatedBudget(null);
    setSelectedModalBudgetOption(null);
  };

  const overallProgress = planDetailSummary
    ? Math.round(Number(planDetailSummary.progress) * 100)
    : 0;

  const strategyEffectPercent =
    planDetailSummary && planDetailSummary.maximalStrategyContribution > 0
      ? Math.round(
          (planDetailSummary.currentStrategyContribution / planDetailSummary.maximalStrategyContribution) * 100,
        )
      : 0;

  const savedInterestPercent = (() => {
    if (!planDetailSummary) {
      return 0;
    }
    const { totalInterestToBeSaved, totalInterestAlreadySaved } = planDetailSummary;
    const total = totalInterestToBeSaved + totalInterestAlreadySaved;
    if (total <= 0) {
      return 0;
    }
    return Math.round((totalInterestAlreadySaved / total) * 100);
  })();

  const totalInterestSavingPotential = planDetailSummary
    ? planDetailSummary.totalInterestToBeSaved + planDetailSummary.totalInterestAlreadySaved
    : 0;

  const debtFreeDate = (() => {
    if (!planDetailSummary?.debtFreeDate) {
      return null;
    }
    const parsed = parse(planDetailSummary.debtFreeDate, "yyyy-MM", new Date());
    return isValid(parsed) ? parsed : null;
  })();

  const getTimeUntilDebtFree = () => {
    if (!debtFreeDate) return null;

    const today = new Date();
    const yearsDiff = debtFreeDate.getFullYear() - today.getFullYear();
    const monthsDiff = debtFreeDate.getMonth() - today.getMonth();

    const totalMonths = Math.max(0, yearsDiff * 12 + monthsDiff);
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    return { years, months, totalMonths };
  };

  const timeUntilDebtFree = getTimeUntilDebtFree();

  const handleBudgetSave = () => {
    const budgetValue = parseInt(tempBudget.replace(/,/g, "")) || 0;
    if (budgetValue < activeDebtsMinPaymentsSum) {
      toast({
        title: "Budget Too Low",
        description: planDetailSummary
          ? `Your budget must be at least ${formatCurrencyAmount(activeDebtsMinPaymentsSum, planDetailSummary.currency)} to cover minimum payments.`
          : "Your budget must be at least the sum of minimum payments.",
        variant: "destructive",
      });
      return;
    }
    setMonthlyBudget(tempBudget);
    setIsEditingBudget(false);
    toast({
      title: "Budget Updated",
      description: planDetailSummary
        ? `Monthly budget set to ${formatCurrencyAmount(budgetValue, planDetailSummary.currency)}`
        : `Monthly budget set to $${tempBudget}`,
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
    apiService
      .activatePlan(Number(id), { monthlyBudget: budgetValue })
      .then(() => {
        setPlanDetailRefreshKey((k) => k + 1);
      })
      .catch((error) => {
        if (error instanceof ApiHttpError && error.errorCode === "E003") {
          toast({
            title: "Budget too low",
            description: "Budget must be at least the sum of minimum payments.",
            variant: "destructive",
          });
        } else if (error instanceof ApiHttpError && error.errorCode === "E010") {
          toast({
            title: "Plan not found",
            description: "The plan could not be found.",
            variant: "destructive",
          });
        } else if (error instanceof ApiHttpError && error.errorCode === "E009") {
          toast({
            title: "Access denied",
            description: "This plan does not belong to you.",
            variant: "destructive",
          });
        } else if (error instanceof ApiHttpError && error.errorCode === "E005") {
          toast({
            title: "Cannot activate plan",
            description: "The plan does not meet the minimum debt count requirement.",
            variant: "destructive",
          });
        } else {
          toast({
            title: "Could not activate plan",
            description: "Request was not successful.",
            variant: "destructive",
          });
        }
      });
  };

  const handleModalBudgetSave = () => {
    const budgetValue = parseInt(modalBudget.replace(/,/g, "")) || 0;
    if (budgetValue < activeDebtsMinPaymentsSum) {
      toast({
        title: "Budget Too Low",
        description: planDetailSummary
          ? `Your budget must be at least ${formatCurrencyAmount(activeDebtsMinPaymentsSum, planDetailSummary.currency)} to cover minimum payments.`
          : "Your budget must be at least the sum of minimum payments.",
        variant: "destructive",
      });
      return;
    }
    setMonthlyBudget(modalBudget);
    setBudgetEditModalOpen(false);
    toast({
      title: "Budget Updated",
      description: planDetailSummary
        ? `Monthly budget updated to ${formatCurrencyAmount(budgetValue, planDetailSummary.currency)}`
        : `Monthly budget updated to $${modalBudget}`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <Header />
      <div className="container max-w-7xl mx-auto px-4 py-8 pt-24">
        {/* Header */}
        {isActivePlan && planMethod != null && planMethod !== "ai-dynamic" ? (
          <Collapsible open={isStrategyVisualizationOpen} onOpenChange={setIsStrategyVisualizationOpen}>
            <div className="flex items-start justify-between mb-8 gap-6">
              <div className="flex gap-4 flex-1">
                <div className="flex items-start pt-1.5">
                  <Button variant="ghost" size="icon" onClick={() => navigate("/plans")}>
                    <ArrowLeft className="h-5 w-5" />
                  </Button>
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-foreground">{paymentPlan.name}</h1>
                  <div className="flex items-center gap-2 mt-2">
                    {planMethod && (
                    <CollapsibleTrigger asChild>
                      <button
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full transition-all hover:opacity-80 ${
                          planMethod === "snowball"
                            ? "bg-blue-100 dark:bg-blue-900/30"
                            : planMethod === "avalanche"
                              ? "bg-purple-100 dark:bg-purple-900/30"
                              : "bg-emerald-100 dark:bg-emerald-900/30"
                        }`}
                      >
                        {planMethod === "snowball" ? (
                          <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        ) : planMethod === "avalanche" ? (
                          <TrendingDown className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        ) : (
                          <Brain className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        )}
                        <span
                          className={`text-sm font-medium ${
                            planMethod === "snowball"
                              ? "text-blue-700 dark:text-blue-300"
                              : planMethod === "avalanche"
                                ? "text-purple-700 dark:text-purple-300"
                                : "text-emerald-700 dark:text-emerald-300"
                          }`}
                        >
                          {planMethodDisplayName(planMethod)}
                        </span>
                        <ChevronRight
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isStrategyVisualizationOpen ? "rotate-90" : ""
                          } ${
                            planMethod === "snowball"
                              ? "text-blue-600 dark:text-blue-400"
                              : planMethod === "avalanche"
                                ? "text-purple-600 dark:text-purple-400"
                                : "text-emerald-600 dark:text-emerald-400"
                          }`}
                        />
                      </button>
                    </CollapsibleTrigger>
                    )}

                    {/* Change Strategy Button - only visible when expanded */}
                    {planMethod && (
                    <div
                      className={`transition-all duration-300 ease-out ${
                        isStrategyVisualizationOpen
                          ? "opacity-100 translate-x-0 scale-100"
                          : "opacity-0 -translate-x-2 scale-95 pointer-events-none"
                      }`}
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 gap-1.5 text-muted-foreground hover:text-foreground"
                        onClick={() => setChangeStrategyModalOpen(true)}
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        Change Strategy
                      </Button>
                    </div>
                    )}
                  </div>
                </div>
              </div>
              {isActivePlan && (
                <div className="flex items-start gap-12">
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground mb-1">Monthly Budget</p>
                      <p className="text-2xl font-bold text-foreground">
                        {planDetailSummary
                          ? formatCurrencyAmount(planDetailSummary.budget, planDetailSummary.currency)
                          : "—"}
                      </p>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 shrink-0"
                      onClick={openBudgetEditModal}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                  {debtFreeDate && timeUntilDebtFree && (
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground mb-1">Debt-Free Date</p>
                      <p className="text-2xl font-bold text-foreground mb-0.5">{format(debtFreeDate, "MMM yyyy")}</p>
                      <p className="text-xs text-muted-foreground">
                        {timeUntilDebtFree.years > 0
                          ? `${timeUntilDebtFree.years} ${timeUntilDebtFree.years === 1 ? "year" : "years"}`
                          : ""}
                        {timeUntilDebtFree.years > 0 && timeUntilDebtFree.months > 0 ? ", " : ""}
                        {timeUntilDebtFree.months > 0
                          ? `${timeUntilDebtFree.months} ${timeUntilDebtFree.months === 1 ? "month" : "months"}`
                          : ""}
                        {timeUntilDebtFree.years === 0 && timeUntilDebtFree.months === 0 && "Less than 1 month"}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
            <CollapsibleContent className="w-full -mt-8 mb-8 data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up overflow-visible">
              <StrategyVisualization
                method={planMethod}
                debts={paymentPlan.debts.map((d) => ({
                  id: d.id,
                  name: d.name,
                  balance: d.balance,
                  originalBalance: d.originalBalance,
                  interestRate: d.interestRate,
                  status: d.status,
                }))}
              />
            </CollapsibleContent>
          </Collapsible>
        ) : (
          <div className="flex items-start justify-between mb-8 gap-6">
            <div className="flex gap-4 flex-1">
              <div className="flex items-start pt-1.5">
                <Button variant="ghost" size="icon" onClick={() => navigate("/plans")}>
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-foreground">{paymentPlan.name}</h1>
                <div className="flex items-center gap-4 mt-2">
                  {planMethod && (
                  <div
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${
                      planMethod === "snowball"
                        ? "bg-blue-100 dark:bg-blue-900/30"
                        : planMethod === "avalanche"
                          ? "bg-purple-100 dark:bg-purple-900/30"
                          : "bg-emerald-100 dark:bg-emerald-900/30"
                    }`}
                  >
                    {planMethod === "snowball" ? (
                      <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    ) : planMethod === "avalanche" ? (
                      <TrendingDown className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    ) : (
                      <Brain className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        planMethod === "snowball"
                          ? "text-blue-700 dark:text-blue-300"
                          : planMethod === "avalanche"
                            ? "text-purple-700 dark:text-purple-300"
                            : "text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      {planMethodDisplayName(planMethod)}
                    </span>
                  </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STATE 1: No Debts - Prompt to add debts */}
        {hasNoDebts && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="max-w-md text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-violet-500/20 to-violet-500/10 flex items-center justify-center">
                <CreditCard className="h-10 w-10 text-violet-500" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-3">Add Your First Debt</h2>
              <p className="text-muted-foreground mb-8">
                Start your debt-free journey by adding the debts you want to pay off. We'll help you create a
                personalized payoff strategy.
              </p>
              <AddNewDebtModal planId={Number(id)} onDebtCreated={() => setPlanDetailRefreshKey((k) => k + 1)}>
                <Button variant="hero" size="lg" className="gap-2">
                  <Plus className="h-5 w-5" />
                  Add Your First Debt
                </Button>
              </AddNewDebtModal>
            </div>
          </div>
        )}

        {/* STATE 1.5: One Debt - Prompt to add one more */}
        {isInitiated && hasOneDebt && (
          <div className="flex flex-col items-center py-16">
            <div className="max-w-md w-full space-y-8">
              {/* Prompt to add another debt */}
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-violet-500/20 to-violet-500/10 flex items-center justify-center">
                  <Plus className="h-10 w-10 text-violet-500" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Add Another Debt</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  <span className="font-medium text-foreground">1 debt</span> added •{" "}
                  {loadingInitiatedPlanDebts ? (
                    <span className="text-muted-foreground">…</span>
                  ) : initiatedPlanDebts ? (
                    <>
                      {formatCurrencyAmount(totalRemaining, initiatedPlanDebts.currency)}{" "}
                      total
                    </>
                  ) : (
                    <span className="text-muted-foreground">…</span>
                  )}
                </p>

                {/* Already Added Debt Info Box - Same as needsBudget state */}
                <div className="space-y-3 mb-8">
                  {loadingInitiatedPlanDebts ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                  ) : initiatedPlanDebts ? (
                    initiatedPlanDebts.initiatedDebts.map((debt) => {
                      const DebtIcon = initiatedPlanDebtTypeIcon(debt.debtType);
                      return (
                        <div key={debt.debtId} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                          <div className="flex items-center gap-3">
                            <div className="p-1.5 rounded-md bg-primary/10">
                              <DebtIcon className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground line-clamp-1">{debt.name}</p>
                              <p className="text-xs text-muted-foreground">{formatInitiatedDebtAprPercent(debt.interestRate)}% APR</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-foreground">
                              {formatCurrencyAmount(debt.currentBalance, initiatedPlanDebts.currency)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {formatCurrencyAmount(debt.minimumPayment, initiatedPlanDebts.currency)}/mo min
                            </p>
                          </div>
                        </div>
                      );
                    })
                  ) : null}
                </div>

                <p className="text-muted-foreground mb-8">
                  Add at least one more debt to start your payoff strategy. We'll optimize your payments to help you become debt-free faster.
                </p>
                <AddNewDebtModal planId={Number(id)} onDebtCreated={() => setPlanDetailRefreshKey((k) => k + 1)}>
                  <Button variant="hero" size="lg" className="gap-2">
                    <Plus className="h-5 w-5" />
                    Add Another Debt
                  </Button>
                </AddNewDebtModal>
              </div>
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
                        <div>
                          <p className="font-medium text-foreground">
                            Minimum required:{" "}
                            {loadingInitiatedPlanDebts || !initiatedPlanDebts ? (
                              <span className="text-muted-foreground">…</span>
                            ) : (
                              <>{formatCurrencyAmount(minimumBudget, initiatedPlanDebts.currency)}/month</>
                            )}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            This covers all your minimum payments. Every dollar above minimum activates your payoff
                            strategy.
                          </p>
                        </div>
                      </div>

                      {/* Option #1 */}
                      <button
                        type="button"
                        onClick={() => setSelectedBudgetOption(selectedBudgetOption === 1 ? null : 1)}
                        className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                          selectedBudgetOption === 1
                            ? "bg-amber-500/15 border-amber-500/60 shadow-sm"
                            : "bg-amber-500/10 border-dashed border-amber-500/30 hover:bg-amber-500/15 hover:border-amber-500/50 hover:shadow-sm"
                        }`}
                      >
                        <div className="p-2 rounded-lg bg-amber-500/20 shrink-0">
                          <Info className="h-5 w-5 text-amber-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold text-amber-600 bg-amber-500/20 px-2 py-0.5 rounded">
                              Option #1
                            </span>
                            <p className="font-semibold text-foreground">I know I can afford this certain budget</p>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            Set your budget based on how much extra you know you can provide monthly.
                          </p>
                        </div>
                      </button>

                      {selectedBudgetOption === 1 && (
                        <div className="flex items-center gap-4 pt-1">
                          <div className="relative flex-1 max-w-xs">
                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                              type="text"
                              placeholder={
                                loadingInitiatedPlanDebts || !initiatedPlanDebts
                                  ? "…"
                                  : minimumBudget > 0
                                    ? minimumBudget.toLocaleString()
                                    : "0"
                              }
                              value={monthlyBudget}
                              onChange={(e) => setMonthlyBudget(e.target.value)}
                              className="pl-10 h-12 text-lg font-semibold"
                            />
                          </div>
                          <Button variant="hero" size="lg" className="gap-2 h-12" onClick={handleActivatePlan}>
                            <Zap className="h-5 w-5" />
                            Activate Plan
                          </Button>
                        </div>
                      )}

                      {/* Option #2 */}
                      <button
                        type="button"
                        onClick={() => setSelectedBudgetOption(selectedBudgetOption === 2 ? null : 2)}
                        className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                          selectedBudgetOption === 2
                            ? "bg-amber-500/15 border-amber-500/60 shadow-sm"
                            : "bg-amber-500/10 border-dashed border-amber-500/30 hover:bg-amber-500/15 hover:border-amber-500/50 hover:shadow-sm"
                        }`}
                      >
                        <div className="p-2 rounded-lg bg-amber-500/20 shrink-0">
                          <Calendar className="h-5 w-5 text-amber-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold text-amber-600 bg-amber-500/20 px-2 py-0.5 rounded">
                              Option #2
                            </span>
                            <p className="font-semibold text-foreground">I know exactly when I want to be debt-free</p>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            Pick a target date and we'll calculate the monthly budget needed.
                          </p>
                        </div>
                      </button>

                      {selectedBudgetOption === 2 && (
                        <div className="space-y-3 pt-1">
                          <div className="flex items-end gap-3">
                            <div className="flex flex-1 max-w-xs gap-2">
                            <div className="flex flex-col gap-1.5 flex-1">
                              <Label
                                htmlFor="month-select"
                                className="text-xs font-medium text-foreground"
                              >
                                Month
                              </Label>
                              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                                <SelectTrigger
                                  id="month-select"
                                  className="h-9 w-full !border-amber-500/30 focus:!ring-amber-500 focus:!ring-2"
                                >
                                  <SelectValue placeholder="Select month">
                                    {selectedMonth && (
                                      <span className="font-medium">{selectedMonth.slice(0, 3)}</span>
                                    )}
                                  </SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                  {months.map((month, index) => {
                                    const today = new Date();
                                    const firstOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
                                    const monthDate = new Date(
                                      selectedYear ? parseInt(selectedYear) : today.getFullYear(),
                                      index,
                                      1,
                                    );
                                    const isDisabled = !selectedYear ? false : monthDate < firstOfCurrentMonth;

                                    return (
                                      <SelectItem
                                        key={month}
                                        value={month}
                                        disabled={isDisabled}
                                        className={isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                                      >
                                        <div className="flex items-center justify-between w-full">
                                          <span>{month}</span>
                                          {isDisabled && (
                                            <span className="text-xs text-muted-foreground ml-2">(Past)</span>
                                          )}
                                        </div>
                                      </SelectItem>
                                    );
                                  })}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="flex flex-col gap-1.5 flex-1">
                              <Label
                                htmlFor="year-select"
                                className="text-xs font-medium text-foreground"
                              >
                                Year
                              </Label>
                              <Select value={selectedYear} onValueChange={setSelectedYear}>
                                <SelectTrigger
                                  id="year-select"
                                  className="h-9 w-full !border-amber-500/30 focus:!ring-amber-500 focus:!ring-2"
                                >
                                  <SelectValue placeholder="Select year" />
                                </SelectTrigger>
                                <SelectContent className="max-h-[300px]">
                                  {years.map((year) => {
                                    const isCurrentYear = year === currentYear;
                                    return (
                                      <SelectItem key={year} value={year.toString()} className="cursor-pointer">
                                        <div className="flex items-center gap-2">
                                          <span>{year}</span>
                                          {isCurrentYear && (
                                            <span className="text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-700 font-medium">
                                              This year
                                            </span>
                                          )}
                                        </div>
                                      </SelectItem>
                                    );
                                  })}
                                </SelectContent>
                              </Select>
                            </div>
                            </div>
                            <Button
                              type="button"
                              variant="outline"
                              className="h-9 gap-2"
                              onClick={() => {
                                if (selectedMonth && selectedYear) {
                                  const simulatedBudget = 425;
                                  setCalculatedBudget(simulatedBudget);
                                  setMonthlyBudget(simulatedBudget.toLocaleString());
                                  toast({
                                    title: "Budget Calculated",
                                    description: `Based on your debts and target date, we recommend $${simulatedBudget}/month.`,
                                  });
                                } else {
                                  toast({
                                    title: "Select Date",
                                    description: "Please select both month and year to calculate budget.",
                                    variant: "destructive",
                                  });
                                }
                              }}
                            >
                              <Calculator className="h-4 w-4" />
                              Calculate Budget
                            </Button>
                          </div>

                          {targetDate && isDateValid && (
                            <div className="p-3 rounded-lg bg-gradient-to-r from-amber-500/10 to-amber-500/5 border border-amber-500/20">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="text-xs text-muted-foreground mb-0.5">Target date</p>
                                  <p className="text-sm font-semibold text-foreground">
                                    {selectedMonth} {selectedYear}
                                  </p>
                                </div>
                                {monthsUntilTarget !== null && monthsUntilTarget > 0 && (
                                  <div className="text-right">
                                    <p className="text-xs text-muted-foreground mb-0.5">Timeframe</p>
                                    <p className="text-sm font-semibold text-amber-700">
                                      {monthsUntilTarget === 1 ? "1 month" : `${monthsUntilTarget} months`}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}

                          {targetDate && !isDateValid && (
                            <div className="p-2.5 rounded-lg bg-red-50 border border-red-200">
                              <p className="text-xs text-red-700">
                                Please select a date in the future. The selected date has already passed.
                              </p>
                            </div>
                          )}

                          {calculatedBudget !== null && (
                            <div className="p-3 rounded-lg bg-amber-500/20 border border-amber-500/30">
                              <p className="text-sm font-medium text-foreground">
                                Required monthly budget:{" "}
                                <span className="text-amber-700 font-bold">
                                  ${calculatedBudget.toLocaleString()}/month
                                </span>
                              </p>
                            </div>
                          )}

                          <div className="flex items-center gap-4 pt-1">
                            <div className="relative flex-1 max-w-xs">
                              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                              <Input
                                type="text"
                                placeholder={
                                  loadingInitiatedPlanDebts || !initiatedPlanDebts
                                    ? "…"
                                    : minimumBudget > 0
                                      ? minimumBudget.toLocaleString()
                                      : "0"
                                }
                                value={monthlyBudget}
                                onChange={(e) => setMonthlyBudget(e.target.value)}
                                className="pl-10 h-12 text-lg font-semibold"
                              />
                            </div>
                            <Button variant="hero" size="lg" className="gap-2 h-12" onClick={handleActivatePlan}>
                              <Zap className="h-5 w-5" />
                              Activate Plan
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Debt Summary */}
                  <div className="lg:w-80 bg-background/50 border-t lg:border-t-0 lg:border-l border-border p-6">
                    <h3 className="font-semibold text-foreground mb-4">Debts</h3>
                    <div className="space-y-3">
                      {loadingInitiatedPlanDebts ? (
                        <div className="flex justify-center py-8">
                          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        </div>
                      ) : initiatedPlanDebts ? (
                        initiatedPlanDebts.initiatedDebts.map((debt) => {
                          const DebtIcon = initiatedPlanDebtTypeIcon(debt.debtType);
                          return (
                            <div key={debt.debtId} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                              <div className="flex items-center gap-3">
                                <div className="p-1.5 rounded-md bg-primary/10">
                                  <DebtIcon className="h-4 w-4 text-primary" />
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-foreground line-clamp-1">{debt.name}</p>
                                  <p className="text-xs text-muted-foreground">{formatInitiatedDebtAprPercent(debt.interestRate)}% APR</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-semibold text-foreground">
                                  {formatCurrencyAmount(debt.currentBalance, initiatedPlanDebts.currency)}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {formatCurrencyAmount(debt.minimumPayment, initiatedPlanDebts.currency)}/mo min
                                </p>
                              </div>
                            </div>
                          );
                        })
                      ) : null}
                    </div>
                    <div className="mt-4 pt-4 border-t border-border">
                      {loadingInitiatedPlanDebts || !initiatedPlanDebts ? (
                        <div className="flex justify-center py-4">
                          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                      ) : (
                        <>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Total Debt</span>
                            <span className="text-lg font-bold text-foreground">
                              {formatCurrencyAmount(totalRemaining, initiatedPlanDebts.currency)}
                            </span>
                          </div>
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-sm text-muted-foreground">Min. Payment</span>
                            <span className="text-sm font-medium text-foreground">
                              {formatCurrencyAmount(minimumBudget, initiatedPlanDebts.currency)}/mo
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                    <AddNewDebtModal planId={Number(id)} onDebtCreated={() => setPlanDetailRefreshKey((k) => k + 1)}>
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
              <Card className={`${getCardTintClasses()} shadow-sm hover:shadow-lg`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-red-100 dark:bg-red-950/30 rounded-lg">
                      <DollarSign className="h-5 w-5 text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">
                        {planDetailSummary
                          ? formatCurrencyAmount(planDetailSummary.totalRemaining, planDetailSummary.currency)
                          : "—"}
                      </div>
                      <div className="text-sm text-muted-foreground">Total Remaining</div>
                    </div>
                  </div>
                  <div className="border-t pt-3 space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Principal</span>
                      <span className="font-medium">
                        {planDetailSummary
                          ? formatCurrencyAmount(
                              planDetailSummary.totalRemainingPrincipal,
                              planDetailSummary.currency,
                            )
                          : "—"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Interest</span>
                      <span className="font-medium">
                        {planDetailSummary
                          ? formatCurrencyAmount(
                              planDetailSummary.totalRemainingInterest,
                              planDetailSummary.currency,
                            )
                          : "—"}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={`${getCardTintClasses()} shadow-sm hover:shadow-lg`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <DollarSign className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">
                        {planDetailSummary
                          ? formatCurrencyAmount(planDetailSummary.totalPaid, planDetailSummary.currency)
                          : "—"}
                      </div>
                      <div className="text-sm text-muted-foreground">Total Paid</div>
                    </div>
                  </div>
                  <div className="border-t pt-3 space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Principal</span>
                      <span className="font-medium">
                        {planDetailSummary
                          ? formatCurrencyAmount(planDetailSummary.totalPaidPrincipal, planDetailSummary.currency)
                          : "—"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Interest</span>
                      <span className="font-medium">
                        {planDetailSummary
                          ? formatCurrencyAmount(planDetailSummary.totalPaidInterest, planDetailSummary.currency)
                          : "—"}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={`${getCardTintClasses()} shadow-sm hover:shadow-lg`}>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-blue-100 dark:bg-blue-950/30 rounded-md">
                          <CreditCard className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <span className="text-sm text-muted-foreground">Active Debts</span>
                      </div>
                      <span className="text-lg font-bold text-foreground">
                        {planDetailSummary?.activeDebtsCount ?? 0}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-primary/10 rounded-md">
                          <CheckCircle className="h-3.5 w-3.5 text-primary" />
                        </div>
                        <span className="text-sm text-muted-foreground">Paid-off Debts</span>
                      </div>
                      <span className="text-lg font-bold text-primary">{planDetailSummary?.paidOffDebts ?? 0}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-gray-100 dark:bg-gray-800/50 rounded-md">
                          <XCircle className="h-3.5 w-3.5 text-gray-500 dark:text-gray-400" />
                        </div>
                        <span className="text-sm text-muted-foreground">Closed Debts</span>
                      </div>
                      <span className="text-lg font-bold text-foreground">{planDetailSummary?.closedDebts ?? 0}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={`${getCardTintClasses()} shadow-sm hover:shadow-lg`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-purple-100 dark:bg-purple-950/30 rounded-lg">
                      <Percent className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">{overallProgress}%</div>
                      <div className="text-sm text-muted-foreground">Progress</div>
                    </div>
                  </div>
                  <TooltipProvider delayDuration={100}>
                    <div className="border-t pt-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm text-muted-foreground">Strategy Effect</span>
                        <div className="text-right">
                          <span className="text-sm font-bold text-primary">
                            {planDetailSummary
                              ? formatCurrencyAmount(
                                  planDetailSummary.currentStrategyContribution,
                                  planDetailSummary.currency,
                                )
                              : "—"}
                          </span>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button
                                type="button"
                                className="inline-flex items-center gap-0.5 text-xs text-muted-foreground ml-1 rounded-sm hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                aria-label="Strategy effect progress explained"
                              >
                                <span>({strategyEffectPercent}%)</span>
                                <HelpCircle className="h-3 w-3 shrink-0 opacity-70" />
                              </button>
                            </TooltipTrigger>
                            <TooltipContent side="top" align="end" className="max-w-xs text-left">
                              <p className="text-xs leading-relaxed text-left">
                                {planDetailSummary ? (
                                  <>
                                    Keep paying off debts with Owino — at the end, your strategy effect can reach{" "}
                                    <span className="font-semibold">
                                      {formatCurrencyAmount(
                                        planDetailSummary.maximalStrategyContribution,
                                        planDetailSummary.currency,
                                      )}
                                    </span>
                                    . You&apos;re currently at{" "}
                                    <span className="font-semibold">{strategyEffectPercent}%</span> of that potential.
                                  </>
                                ) : (
                                  "Strategy effect progress will appear once plan data is loaded."
                                )}
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm text-muted-foreground">Saved Interest</span>
                        <div className="text-right">
                          <span className="text-sm font-bold text-primary">
                            {planDetailSummary
                              ? formatCurrencyAmount(
                                  planDetailSummary.totalInterestAlreadySaved,
                                  planDetailSummary.currency,
                                )
                              : "—"}
                          </span>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button
                                type="button"
                                className="inline-flex items-center gap-0.5 text-xs text-muted-foreground ml-1 rounded-sm hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                aria-label="Interest savings progress explained"
                              >
                                <span>({savedInterestPercent}%)</span>
                                <HelpCircle className="h-3 w-3 shrink-0 opacity-70" />
                              </button>
                            </TooltipTrigger>
                            <TooltipContent side="top" align="end" className="max-w-xs text-left">
                              <p className="text-xs leading-relaxed text-left">
                                {planDetailSummary ? (
                                  <>
                                    Keep paying off debts with Owino — in total, you could save{" "}
                                    <span className="font-semibold">
                                      {formatCurrencyAmount(
                                        totalInterestSavingPotential,
                                        planDetailSummary.currency,
                                      )}
                                    </span>{" "}
                                    in interest. You&apos;ve already reached{" "}
                                    <span className="font-semibold">{savedInterestPercent}%</span> of that saving
                                    potential.
                                  </>
                                ) : (
                                  "Interest savings progress will appear once plan data is loaded."
                                )}
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      </div>
                    </div>
                  </TooltipProvider>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Tabs */}
            <Tabs 
              value={activeTab} 
              onValueChange={(value) => {
                // Prevent setting activeTab to "calculate" since it opens a sheet instead
                if (value !== "calculate") {
                  setActiveTab(value);
                }
              }} 
              className="w-full"
            >
              {TAB_STYLE_MODE === "1" ? (
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="debts" className={getTabTintClasses()}>Debts</TabsTrigger>
                  <TabsTrigger value="calendar" className={getTabTintClasses()}>Calendar</TabsTrigger>
                  <TabsTrigger value="notifications" className={getTabTintClasses()}>Notification Settings</TabsTrigger>
                  <TabsTrigger value="calculate" className={getTabTintClasses()} onClick={(e) => { e.preventDefault(); handleOpenMergedPlanSheet(); }}>Merged Plan</TabsTrigger>
                </TabsList>
              ) : (
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border/50">
                  <button
                    onClick={() => setActiveTab("debts")}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
                      activeTab === "debts"
                        ? "bg-primary/10 text-primary shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <CreditCard className="h-4 w-4" />
                    Debts
                  </button>
                  <button
                    onClick={() => setActiveTab("calendar")}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
                      activeTab === "calendar"
                        ? "bg-primary/10 text-primary shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <Calendar className="h-4 w-4" />
                    Calendar
                  </button>
                  <button
                    onClick={() => setActiveTab("notifications")}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
                      activeTab === "notifications"
                        ? "bg-primary/10 text-primary shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <Bell className="h-4 w-4" />
                    Notifications
                  </button>
                  <button
                    onClick={handleOpenMergedPlanSheet}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
                      activeTab === "calculate"
                        ? "bg-primary/10 text-primary shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <Calculator className="h-4 w-4" />
                    Merged Plan
                  </button>
                </div>
              )}

              <TabsContent value="debts" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-foreground">Debts</h2>
                  <AddNewDebtModal planId={Number(id)} onDebtCreated={() => setPlanDetailRefreshKey((k) => k + 1)}>
                    <Button variant="hero">
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Debt
                    </Button>
                  </AddNewDebtModal>
                </div>

                <div className="grid gap-6">
                  {paymentPlan.debts.map((debt) => (
                    <DebtTile key={debt.id} debt={debt} onShowMergedPlan={handleOpenMergedPlanSheet} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="calendar" className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-foreground">Payment Calendar</h2>
                  </div>
                  <PaymentCalendar displayMode="mini-cards" />
                </div>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-6">
                <div className="space-y-6">
                  {/* Pause Notifications */}
                  <Card className="border-rose-200 dark:border-rose-900/50">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-900/30">
                            <Bell className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">Pause Notifications</h3>
                            <p className="text-sm text-muted-foreground">
                              Pause notifications but preserve the current settings for future
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={notificationsPaused}
                          onCheckedChange={setNotificationsPaused}
                          className="data-[state=checked]:bg-rose-600"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {!notificationsPaused && (
                    <>
                      {/* Email Section */}
                      <Card className="border-rose-200 dark:border-rose-900/50">
                        <CardHeader className="bg-gradient-to-r from-rose-50/50 to-red-50/50 dark:from-rose-950/20 dark:to-red-950/10">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-900/30">
                              <Mail className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                            </div>
                            <CardTitle className="text-foreground">Email Notifications</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <CheckCircle2 className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                                <div>
                                  <Label htmlFor="email-monthly" className="font-medium text-foreground cursor-pointer">
                                    Monthly Summary
                                  </Label>
                                  <p className="text-sm text-muted-foreground">Receive monthly payment summaries</p>
                                </div>
                              </div>
                              <Checkbox
                                id="email-monthly"
                                checked={emailMonthlySummary}
                                onCheckedChange={(checked) => setEmailMonthlySummary(checked === true)}
                                className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                              />
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <Zap className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                                <div>
                                  <Label htmlFor="email-autopay" className="font-medium text-foreground cursor-pointer">
                                    Auto-pay
                                  </Label>
                                  <p className="text-sm text-muted-foreground">Notifications for automatic payments</p>
                                </div>
                              </div>
                              <Checkbox
                                id="email-autopay"
                                checked={emailAutopay}
                                onCheckedChange={(checked) => setEmailAutopay(checked === true)}
                                className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                              />
                            </div>
                          </div>

                          {/* Debts Matrix - Email */}
                          <div className="pt-4 border-t border-border">
                            <h4 className="font-semibold text-foreground mb-4">Debt Notifications</h4>
                            <div className="overflow-x-auto">
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead className="min-w-[200px]">Debt</TableHead>
                                    <TableHead className="text-center">Reminder</TableHead>
                                    <TableHead className="text-center">Day Off</TableHead>
                                    <TableHead className="text-center">Overdue</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {paymentPlan.debts
                                    .filter((debt) => debt.balance > 0)
                                    .map((debt) => (
                                      <TableRow key={debt.id}>
                                        <TableCell className="font-medium">{debt.name}</TableCell>
                                        <TableCell className="text-center">
                                          <Checkbox
                                            checked={debtNotifications[debt.id]?.email.reminder ?? false}
                                            onCheckedChange={(checked) => {
                                              setDebtNotifications((prev) => ({
                                                ...prev,
                                                [debt.id]: {
                                                  ...prev[debt.id],
                                                  email: {
                                                    ...prev[debt.id]?.email,
                                                    reminder: checked === true,
                                                  },
                                                },
                                              }));
                                            }}
                                            className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                                          />
                                        </TableCell>
                                        <TableCell className="text-center">
                                          <Checkbox
                                            checked={debtNotifications[debt.id]?.email.dayOff ?? false}
                                            onCheckedChange={(checked) => {
                                              setDebtNotifications((prev) => ({
                                                ...prev,
                                                [debt.id]: {
                                                  ...prev[debt.id],
                                                  email: {
                                                    ...prev[debt.id]?.email,
                                                    dayOff: checked === true,
                                                  },
                                                },
                                              }));
                                            }}
                                            className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                                          />
                                        </TableCell>
                                        <TableCell className="text-center">
                                          <Checkbox
                                            checked={debtNotifications[debt.id]?.email.overdue ?? false}
                                            onCheckedChange={(checked) => {
                                              setDebtNotifications((prev) => ({
                                                ...prev,
                                                [debt.id]: {
                                                  ...prev[debt.id],
                                                  email: {
                                                    ...prev[debt.id]?.email,
                                                    overdue: checked === true,
                                                  },
                                                },
                                              }));
                                            }}
                                            className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                                          />
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                </TableBody>
                              </Table>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* SMS Section */}
                      <Card className="border-rose-200 dark:border-rose-900/50">
                        <CardHeader className="bg-gradient-to-r from-rose-50/50 to-red-50/50 dark:from-rose-950/20 dark:to-red-950/10">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-rose-100 dark:bg-rose-900/30">
                              <MessageSquare className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                            </div>
                            <CardTitle className="text-foreground">SMS Notifications</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <CheckCircle2 className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                                <div>
                                  <Label htmlFor="sms-monthly" className="font-medium text-foreground cursor-pointer">
                                    Monthly Summary
                                  </Label>
                                  <p className="text-sm text-muted-foreground">Receive monthly payment summaries</p>
                                </div>
                              </div>
                              <Checkbox
                                id="sms-monthly"
                                checked={smsMonthlySummary}
                                onCheckedChange={(checked) => setSmsMonthlySummary(checked === true)}
                                className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                              />
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <Zap className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                                <div>
                                  <Label htmlFor="sms-autopay" className="font-medium text-foreground cursor-pointer">
                                    Auto-pay
                                  </Label>
                                  <p className="text-sm text-muted-foreground">Notifications for automatic payments</p>
                                </div>
                              </div>
                              <Checkbox
                                id="sms-autopay"
                                checked={smsAutopay}
                                onCheckedChange={(checked) => setSmsAutopay(checked === true)}
                                className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                              />
                            </div>
                          </div>

                          {/* Debts Matrix - SMS */}
                          <div className="pt-4 border-t border-border">
                            <h4 className="font-semibold text-foreground mb-4">Debt Notifications</h4>
                            <div className="overflow-x-auto">
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead className="min-w-[200px]">Debt</TableHead>
                                    <TableHead className="text-center">Reminder</TableHead>
                                    <TableHead className="text-center">Day Off</TableHead>
                                    <TableHead className="text-center">Overdue</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {paymentPlan.debts
                                    .filter((debt) => debt.balance > 0)
                                    .map((debt) => (
                                      <TableRow key={debt.id}>
                                        <TableCell className="font-medium">{debt.name}</TableCell>
                                        <TableCell className="text-center">
                                          <Checkbox
                                            checked={debtNotifications[debt.id]?.sms.reminder ?? false}
                                            onCheckedChange={(checked) => {
                                              setDebtNotifications((prev) => ({
                                                ...prev,
                                                [debt.id]: {
                                                  ...prev[debt.id],
                                                  sms: {
                                                    ...prev[debt.id]?.sms,
                                                    reminder: checked === true,
                                                  },
                                                },
                                              }));
                                            }}
                                            className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                                          />
                                        </TableCell>
                                        <TableCell className="text-center">
                                          <Checkbox
                                            checked={debtNotifications[debt.id]?.sms.dayOff ?? false}
                                            onCheckedChange={(checked) => {
                                              setDebtNotifications((prev) => ({
                                                ...prev,
                                                [debt.id]: {
                                                  ...prev[debt.id],
                                                  sms: {
                                                    ...prev[debt.id]?.sms,
                                                    dayOff: checked === true,
                                                  },
                                                },
                                              }));
                                            }}
                                            className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                                          />
                                        </TableCell>
                                        <TableCell className="text-center">
                                          <Checkbox
                                            checked={debtNotifications[debt.id]?.sms.overdue ?? false}
                                            onCheckedChange={(checked) => {
                                              setDebtNotifications((prev) => ({
                                                ...prev,
                                                [debt.id]: {
                                                  ...prev[debt.id],
                                                  sms: {
                                                    ...prev[debt.id]?.sms,
                                                    overdue: checked === true,
                                                  },
                                                },
                                              }));
                                            }}
                                            className="border-rose-600 data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                                          />
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                </TableBody>
                              </Table>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Save Button */}
                      <div className="flex justify-end">
                        <Button
                          variant="hero"
                          className="gap-2 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700"
                          onClick={() => {
                            toast({
                              title: "Settings Saved",
                              description: "Your notification preferences have been updated.",
                            });
                          }}
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          Save Settings
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </TabsContent>

            </Tabs>
          </>
        )}

        {/* Budget Edit Modal */}
        <Dialog
          open={budgetEditModalOpen}
          onOpenChange={(open) => {
            setBudgetEditModalOpen(open);
            if (!open) {
              resetBudgetEditModal();
            }
          }}
        >
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Monthly Budget</DialogTitle>
              <DialogDescription>Update your monthly budget to adjust your debt payoff strategy</DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              {/* Minimum Required */}
              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <p className="font-medium text-foreground mb-1">
                  Minimum required:{" "}
                  {planDetailSummary
                    ? `${formatCurrencyAmount(activeDebtsMinPaymentsSum, planDetailSummary.currency)}/month`
                    : "—"}
                </p>
                <p className="text-sm text-muted-foreground">
                  This covers all your minimum payments. Every dollar above minimum activates your payoff strategy.
                </p>
              </div>

              {/* Option #1 */}
              <button
                type="button"
                onClick={() => setSelectedModalBudgetOption(selectedModalBudgetOption === 1 ? null : 1)}
                className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                  selectedModalBudgetOption === 1
                    ? "bg-primary/10 border-primary/60 shadow-sm"
                    : "bg-primary/5 border-dashed border-primary/30 hover:bg-primary/10 hover:border-primary/50 hover:shadow-sm"
                }`}
              >
                <div className="p-2 rounded-lg bg-primary/20 shrink-0">
                  <Info className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-primary bg-primary/20 px-2 py-0.5 rounded">
                      Option #1
                    </span>
                    <p className="font-semibold text-foreground">I know I can afford this certain budget</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Set your budget based on how much extra you know you can provide monthly.
                  </p>
                </div>
              </button>

              {selectedModalBudgetOption === 1 && (
                <div className="flex items-center gap-4 pt-1">
                  <div className="relative flex-1 max-w-xs">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="modal-budget-input"
                      type="text"
                      placeholder={formatBudgetInputAmount(activeDebtsMinPaymentsSum)}
                      value={modalBudget}
                      onChange={(e) => setModalBudget(e.target.value)}
                      className="pl-10 h-12 text-lg font-semibold"
                    />
                  </div>
                  <Button variant="hero" onClick={handleModalBudgetSave} className="gap-2 h-12">
                    <Zap className="h-4 w-4" />
                    Set New Budget
                  </Button>
                </div>
              )}

              {/* Option #2 */}
              <button
                type="button"
                onClick={() => setSelectedModalBudgetOption(selectedModalBudgetOption === 2 ? null : 2)}
                className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                  selectedModalBudgetOption === 2
                    ? "bg-primary/10 border-primary/60 shadow-sm"
                    : "bg-primary/5 border-dashed border-primary/30 hover:bg-primary/10 hover:border-primary/50 hover:shadow-sm"
                }`}
              >
                <div className="p-2 rounded-lg bg-primary/20 shrink-0">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-primary bg-primary/20 px-2 py-0.5 rounded">
                      Option #2
                    </span>
                    <p className="font-semibold text-foreground">I know exactly when I want to be debt-free</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Pick a target date and we'll calculate the monthly budget needed.
                  </p>
                </div>
              </button>

              {selectedModalBudgetOption === 2 && (
                <div className="space-y-3 pt-1">
                  <div className="flex items-end gap-3">
                    <div className="flex flex-1 max-w-xs gap-2">
                      <div className="flex flex-col gap-1.5 flex-1">
                        <Label htmlFor="modal-month-select" className="text-xs font-medium text-foreground">
                          Month
                        </Label>
                        <Select value={modalSelectedMonth} onValueChange={setModalSelectedMonth}>
                          <SelectTrigger
                            id="modal-month-select"
                            className="h-9 w-full !border-primary/30 focus:!ring-primary focus:!ring-2"
                          >
                            <SelectValue placeholder="Select month">
                              {modalSelectedMonth && (
                                <span className="font-medium">{modalSelectedMonth.slice(0, 3)}</span>
                              )}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            {months.map((month, index) => {
                              const today = new Date();
                              const firstOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
                              const monthDate = new Date(
                                modalSelectedYear ? parseInt(modalSelectedYear) : today.getFullYear(),
                                index,
                                1,
                              );
                              const isDisabled = !modalSelectedYear ? false : monthDate < firstOfCurrentMonth;

                              return (
                                <SelectItem
                                  key={month}
                                  value={month}
                                  disabled={isDisabled}
                                  className={isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
                                >
                                  <div className="flex items-center justify-between w-full">
                                    <span>{month}</span>
                                    {isDisabled && <span className="text-xs text-muted-foreground ml-2">(Past)</span>}
                                  </div>
                                </SelectItem>
                              );
                            })}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex flex-col gap-1.5 flex-1">
                        <Label htmlFor="modal-year-select" className="text-xs font-medium text-foreground">
                          Year
                        </Label>
                        <Select value={modalSelectedYear} onValueChange={setModalSelectedYear}>
                          <SelectTrigger
                            id="modal-year-select"
                            className="h-9 w-full !border-primary/30 focus:!ring-primary focus:!ring-2"
                          >
                            <SelectValue placeholder="Select year" />
                          </SelectTrigger>
                          <SelectContent className="max-h-[300px]">
                            {years.map((year) => {
                              const isCurrentYear = year === currentYear;
                              return (
                                <SelectItem key={year} value={year.toString()} className="cursor-pointer">
                                  <div className="flex items-center gap-2">
                                    <span>{year}</span>
                                    {isCurrentYear && (
                                      <span className="text-xs px-1.5 py-0.5 rounded bg-primary/20 text-primary font-medium">
                                        This year
                                      </span>
                                    )}
                                  </div>
                                </SelectItem>
                              );
                            })}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      className="h-9 gap-2"
                      onClick={() => {
                        if (modalSelectedMonth && modalSelectedYear) {
                          toast({
                            title: "Not available",
                            description: "Budget calculation from a target date is not available yet.",
                            variant: "destructive",
                          });
                        } else {
                          toast({
                            title: "Select Date",
                            description: "Please select both month and year to calculate budget.",
                            variant: "destructive",
                          });
                        }
                      }}
                    >
                      <Calculator className="h-4 w-4" />
                      Calculate Budget
                    </Button>
                  </div>

                  {modalSelectedMonth && modalSelectedYear && modalCalculatedBudget !== null && (
                    <div className="p-3 rounded-lg bg-primary/20 border border-primary/30">
                      <p className="text-sm font-medium text-foreground">
                        Required monthly budget:{" "}
                        <span className="text-primary font-bold">
                          ${modalCalculatedBudget.toLocaleString()}/month
                        </span>
                      </p>
                    </div>
                  )}

                  <div className="flex items-center gap-4 pt-1">
                    <div className="relative flex-1 max-w-xs">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="modal-budget-input"
                        type="text"
                        placeholder={formatBudgetInputAmount(activeDebtsMinPaymentsSum)}
                        value={modalBudget}
                        onChange={(e) => setModalBudget(e.target.value)}
                        className="pl-10 h-12 text-lg font-semibold"
                      />
                    </div>
                    <Button variant="hero" onClick={handleModalBudgetSave} className="gap-2 h-12">
                      <Zap className="h-4 w-4" />
                      Set New Budget
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setBudgetEditModalOpen(false);
                  resetBudgetEditModal();
                }}
              >
                Cancel
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Change Strategy Modal */}
        {planMethod && (
        <ChangeStrategyModal
          open={changeStrategyModalOpen}
          onOpenChange={setChangeStrategyModalOpen}
          currentMethod={planMethod}
          totalInterest={12450}
          payoffDate={debtFreeDate ? format(debtFreeDate, "MMM yyyy") : "Dec 2027"}
          onStrategyChange={(newMethod) => {
            console.log("Strategy changed to:", newMethod);
            // In real app, this would update the plan's method
          }}
        />
        )}

        {/* Merged Plan Sheet */}
        <Sheet open={mergedPlanSheetOpen} onOpenChange={handleCloseMergedPlanSheet}>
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
                      <h2 className="text-xl font-semibold text-foreground">Merged Plan</h2>
                      {planMethod && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-secondary/50 text-secondary-foreground mt-1">
                        {planMethodDisplayName(planMethod)}
                      </span>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleCloseMergedPlanSheet(false)}
                    className="rounded-full"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Filter Bar */}
              <div className="px-6 py-3 bg-background flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {(["1 year", "3 years", "5 years", "All"] as const).map((period) => (
                    <Button
                      key={period}
                      variant="ghost"
                      size="sm"
                      onClick={() => setMergedPlanTimeFilter(period)}
                      className={`text-sm ${mergedPlanTimeFilter === period ? "bg-accent text-accent-foreground" : "text-muted-foreground"}`}
                    >
                      {period}
                    </Button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    <Share2 className="h-4 w-4" />
                    Share
                  </Button>
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    <Mail className="h-4 w-4" />
                    Send in email
                  </Button>
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    <FileText className="h-4 w-4" />
                    CSV
                  </Button>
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

              {/* Content */}
              <div className="flex-1 overflow-auto p-6 animate-slide-down space-y-6">
                <div className="mb-6">
                  <p className="text-muted-foreground">
                    {planMethod
                      ? `Combined payment schedule for all debts in your ${planMethodDisplayName(planMethod, "short")} plan`
                      : "Combined payment schedule for all debts in your plan"}
                  </p>
                </div>

                {/* Merged Plan Tracking Table */}
                <MergedPlanTrackingTable debts={paymentPlan.debts.filter(d => d.balance > 0)} timeFilter={mergedPlanTimeFilter} />

                {/* Comparison Results - Modernized */}
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Minimum Payment Approach */}
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-destructive/20 to-destructive/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />
                    <Card className="relative border-0 shadow-xl bg-gradient-to-br from-background via-background to-destructive/5 overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-destructive/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                      <CardHeader className="pb-4 pt-6">
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-xl bg-destructive/10 ring-1 ring-destructive/20">
                            <AlertTriangle className="h-6 w-6 text-destructive" />
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-wider text-destructive/70 font-semibold mb-1">Without Strategy</p>
                            <CardTitle className="text-xl text-foreground">Minimum Payments Only</CardTitle>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-5 pb-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/10">
                            <p className="text-xs text-muted-foreground mb-1">Total Cost</p>
                            <p className="text-2xl font-bold text-destructive">$34,250</p>
                          </div>
                          <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/10">
                            <p className="text-xs text-muted-foreground mb-1">Interest Paid</p>
                            <p className="text-2xl font-bold text-destructive">$3,250</p>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between items-center py-2 border-b border-border/50">
                            <span className="text-sm text-muted-foreground">Interest Rate</span>
                            <span className="font-semibold text-destructive">9.48%</span>
                          </div>
                          <div className="flex justify-between items-center py-2 border-b border-border/50">
                            <span className="text-sm text-muted-foreground">Time to Freedom</span>
                            <span className="font-semibold text-destructive">4.2 years <span className="text-xs text-muted-foreground">(50 mo)</span></span>
                          </div>
                        </div>

                        <div className="pt-2">
                          <p className="text-xs text-muted-foreground mb-2">Debt-free by</p>
                          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/20">
                            <Calendar className="h-4 w-4 text-destructive" />
                            <span className="font-bold text-destructive">February 2029</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Strategic Approach */}
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-primary/5 rounded-2xl blur-xl opacity-60 group-hover:opacity-80 transition-opacity" />
                    <Card className="relative border-0 shadow-xl bg-gradient-to-br from-background via-background to-primary/5 overflow-hidden ring-2 ring-primary/20">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-primary text-primary-foreground rounded-full shadow-lg">
                          Recommended
                        </span>
                      </div>
                      <CardHeader className="pb-4 pt-6">
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-xl bg-primary/10 ring-1 ring-primary/30">
                            <CheckCircle className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-wider text-primary/70 font-semibold mb-1">Your Strategy</p>
                            <CardTitle className="text-xl text-foreground">
                              {planMethod ? `${planMethodDisplayName(planMethod, "short")} Method` : "Your Method"}
                            </CardTitle>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-5 pb-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                            <p className="text-xs text-muted-foreground mb-1">Total Cost</p>
                            <p className="text-2xl font-bold text-primary">$32,890</p>
                          </div>
                          <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                            <p className="text-xs text-muted-foreground mb-1">Interest Paid</p>
                            <p className="text-2xl font-bold text-primary">$1,890</p>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between items-center py-2 border-b border-border/50">
                            <span className="text-sm text-muted-foreground">Interest Rate</span>
                            <span className="font-semibold text-primary">5.75%</span>
                          </div>
                          <div className="flex justify-between items-center py-2 border-b border-border/50">
                            <span className="text-sm text-muted-foreground">Time to Freedom</span>
                            <span className="font-semibold text-primary">2.3 years <span className="text-xs text-muted-foreground">(28 mo)</span></span>
                          </div>
                        </div>

                        <div className="pt-2">
                          <p className="text-xs text-muted-foreground mb-2">Debt-free by</p>
                          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                            <Calendar className="h-4 w-4 text-primary" />
                            <span className="font-bold text-primary">June 2027</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Savings Summary - Modernized */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/30 to-primary/20 rounded-3xl blur-2xl opacity-40" />
                  <Card className="relative border-0 shadow-2xl overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/80">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15)_0%,transparent_50%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.1)_0%,transparent_40%)]" />
                    <CardContent className="relative p-8 md:p-10">
                      <div className="text-center mb-8">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white/90 text-sm font-medium mb-4">
                          <Zap className="h-4 w-4" />
                          Strategy Impact
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white">Your Potential Savings</h3>
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                        <div className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-colors">
                          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/20 mb-4">
                            <DollarSign className="h-7 w-7 text-white" />
                          </div>
                          <div className="text-4xl md:text-5xl font-bold text-white mb-2">$1,360</div>
                          <div className="text-white/70 font-medium">Interest Saved</div>
                        </div>
                        
                        <div className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-colors">
                          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/20 mb-4">
                            <Clock className="h-7 w-7 text-white" />
                          </div>
                          <div className="text-4xl md:text-5xl font-bold text-white mb-2">22</div>
                          <div className="text-white/70 font-medium">Months Earlier</div>
                        </div>
                        
                        <div className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-colors">
                          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/20 mb-4">
                            <TrendingDown className="h-7 w-7 text-white" />
                          </div>
                          <div className="text-4xl md:text-5xl font-bold text-white mb-2">3.73%</div>
                          <div className="text-white/70 font-medium">Less Interest</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};

export default PaymentPlanDetail;
