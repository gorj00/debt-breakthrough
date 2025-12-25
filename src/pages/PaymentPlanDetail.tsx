import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Plus, Edit, Trash2, DollarSign, Calendar, Percent, CreditCard, GraduationCap, Home, Car, AlertTriangle, CheckCircle, XCircle, ChevronDown, ChevronUp, FileText, Banknote, Share2, Mail, Zap, Clock, CircleCheck, CircleMinus, CircleDot, RotateCcw, Loader2, X, Printer, FileDown } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import { AddNewDebtModal } from "@/components/AddDebtModal";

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
}

interface PaymentPlan {
  id: string;
  name: string;
  method: "snowball" | "avalanche";
  debts: Debt[];
  totalDebt: number;
  totalPaid: number;
  createdAt: string;
}

// Mock data
const mockPaymentPlan: PaymentPlan = {
  id: "1",
  name: "Debt Freedom Journey",
  method: "snowball",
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
      autopay: true,
      chartType: "donut",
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
      autopay: true,
      chartType: "circular",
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
    },
    {
      id: "5",
      name: "Personal Loan - Behind",
      type: "loan",
      balance: 2800,
      originalBalance: 4000,
      interestRate: 15.2,
      minimumPayment: 120,
      dueDate: 25,
      principalPaid: 1000,
      interestPaid: 200,
      lumpSumFee: 3.5,
      autopay: false,
      status: "behind",
      chartType: "vertical",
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
    }
  ],
  totalDebt: 216200,
  totalPaid: 22800,
  createdAt: "2024-01-01"
};

type PlanTrackingStatus = 'paid-auto' | 'paid' | 'extra' | 'missed' | 'unpaid' | 'paid-extra';
type PlanTrackingRowType = 'normal' | 'filler-extra' | 'filler-missed' | 'filler-plan-change' | 'parent' | 'subrow';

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
    case 'paid-auto':
      return <Zap className="h-4 w-4" />;
    case 'paid':
      return <CircleCheck className="h-4 w-4" />;
    case 'extra':
      return <Plus className="h-4 w-4" />;
    case 'paid-extra':
      return <Plus className="h-4 w-4" />;
    case 'missed':
      return <XCircle className="h-4 w-4" />;
    case 'unpaid':
      return <Clock className="h-4 w-4" />;
  }
};

const getStatusStyles = (status: PlanTrackingStatus) => {
  switch (status) {
    case 'paid-auto':
      return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'paid':
      return 'bg-green-100 text-green-700 border-green-200';
    case 'extra':
      return 'bg-purple-100 text-purple-700 border-purple-200';
    case 'paid-extra':
      return 'bg-purple-100 text-purple-700 border-purple-200';
    case 'missed':
      return 'bg-red-100 text-red-700 border-red-200';
    case 'unpaid':
      return 'bg-muted text-muted-foreground border-border';
  }
};

const getStatusLabel = (status: PlanTrackingStatus) => {
  switch (status) {
    case 'paid-auto':
      return 'Paid auto';
    case 'paid':
      return 'Paid';
    case 'extra':
      return 'Extra';
    case 'paid-extra':
      return 'Paid + Extra';
    case 'missed':
      return 'Missed';
    case 'unpaid':
      return 'Unpaid';
  }
};

// Generate sample data with specific sequence: Paid auto, paid auto, paid + Extra (same month), filler-extra, Paid auto, paid auto, Missed, filler-missed, Paid, filler-plan-change, Paid auto, Unpaid, Unpaid, Unpaid
const generatePlanTrackingData = (): PlanTrackingRow[] => {
  const rows: PlanTrackingRow[] = [];
  const baseDate = new Date('2024-01-15');
  let balance = 5000;
  
  // Row 1: Jan 2024 - Paid auto
  let date = new Date(baseDate);
  let payment = 250, interest = 35, principal = payment - interest;
  balance -= principal;
  rows.push({ id: 'row-1', month: 'Jan 2024', payment, principal, interest, balance, status: 'paid-auto', rowType: 'normal' });
  
  // Row 2: Feb 2024 - Paid auto
  date.setMonth(date.getMonth() + 1);
  payment = 250; interest = 35; principal = payment - interest;
  balance -= principal;
  rows.push({ id: 'row-2', month: 'Feb 2024', payment, principal, interest, balance, status: 'paid-auto', rowType: 'normal' });
  
  // Row 3: Mar 2024 - Parent row with subrows for Paid and Extra
  date.setMonth(date.getMonth() + 1);
  const paidPayment = 250; const paidInterest = 35; const paidPrincipal = paidPayment - paidInterest;
  const extraPayment = 500; const extraInterest = 0; const extraPrincipal = extraPayment;
  balance -= (paidPrincipal + extraPrincipal);
  rows.push({ 
    id: 'row-3', 
    month: 'Mar 2024', 
    payment: paidPayment + extraPayment, 
    principal: paidPrincipal + extraPrincipal, 
    interest: paidInterest, 
    balance, 
    status: 'paid-extra', 
    rowType: 'parent',
    subRows: [
      { id: 'row-3-sub-1', month: '', payment: paidPayment, principal: paidPrincipal, interest: paidInterest, balance: 0, status: 'paid', rowType: 'subrow' },
      { id: 'row-3-sub-2', month: '', payment: extraPayment, principal: extraPrincipal, interest: extraInterest, balance: 0, status: 'extra', rowType: 'subrow' }
    ]
  });
  
  // Row 4: Filler - Extra payment recalculation
  rows.push({ id: 'row-4', month: '', payment: 0, principal: 0, interest: 0, balance: 0, status: 'extra', rowType: 'filler-extra' });
  
  // Row 5: Apr 2024 - Paid auto
  date.setMonth(date.getMonth() + 1);
  payment = 250; interest = 30; principal = payment - interest;
  balance -= principal;
  rows.push({ id: 'row-5', month: 'Apr 2024', payment, principal, interest, balance, status: 'paid-auto', rowType: 'normal' });
  
  // Row 6: May 2024 - Paid auto
  date.setMonth(date.getMonth() + 1);
  payment = 250; interest = 28; principal = payment - interest;
  balance -= principal;
  rows.push({ id: 'row-6', month: 'May 2024', payment, principal, interest, balance, status: 'paid-auto', rowType: 'normal' });
  
  // Row 7: Jun 2024 - Missed
  date.setMonth(date.getMonth() + 1);
  payment = 0; interest = 40; principal = 0;
  balance += interest; // Interest accrues
  rows.push({ id: 'row-7', month: 'Jun 2024', payment, principal, interest, balance, status: 'missed', rowType: 'normal' });
  
  // Row 8: Filler - Missed payment recalculation
  rows.push({ id: 'row-8', month: '', payment: 0, principal: 0, interest: 0, balance: 0, status: 'missed', rowType: 'filler-missed' });
  
  // Row 9: Jul 2024 - Paid
  date.setMonth(date.getMonth() + 1);
  payment = 250; interest = 35; principal = payment - interest;
  balance -= principal;
  rows.push({ id: 'row-9', month: 'Jul 2024', payment, principal, interest, balance, status: 'paid', rowType: 'normal' });
  
  // Row 10: Filler - Plan change recalculation
  rows.push({ id: 'row-10', month: '', payment: 0, principal: 0, interest: 0, balance: 0, status: 'paid', rowType: 'filler-plan-change' });
  
  // Row 11: Aug 2024 - Paid auto
  date.setMonth(date.getMonth() + 1);
  payment = 250; interest = 32; principal = payment - interest;
  balance -= principal;
  rows.push({ id: 'row-11', month: 'Aug 2024', payment, principal, interest, balance, status: 'paid-auto', rowType: 'normal' });
  
  // Row 12-14: Sep, Oct, Nov 2024 - Unpaid
  const unpaidMonths = ['Sep 2024', 'Oct 2024', 'Nov 2024'];
  unpaidMonths.forEach((month, i) => {
    rows.push({ id: `row-${12 + i}`, month, payment: 250, principal: 215, interest: 35, balance, status: 'unpaid', rowType: 'normal' });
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
      setVisibleRows(prev => Math.min(prev + 10, allRows.length));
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
            {displayedRows.map((row) => {
              if (row.rowType === 'filler-extra') {
                return (
                  <TableRow key={row.id} className="bg-purple-50/50 border-purple-100">
                    <TableCell colSpan={6} className="text-center py-2">
                      <div className="flex items-center justify-center gap-2 text-sm text-purple-600">
                        <RotateCcw className="h-4 w-4" />
                        <span className="font-medium">Debt recalculated due to extra payment</span>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              }
              
              if (row.rowType === 'filler-missed') {
                return (
                  <TableRow key={row.id} className="bg-red-50/50 border-red-100">
                    <TableCell colSpan={6} className="text-center py-2">
                      <div className="flex items-center justify-center gap-2 text-sm text-red-600">
                        <RotateCcw className="h-4 w-4" />
                        <span className="font-medium">Debt recalculated due to missed payment</span>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              }
              
              if (row.rowType === 'filler-plan-change') {
                return (
                  <TableRow key={row.id} className="bg-muted/50 border-border">
                    <TableCell colSpan={6} className="text-center py-2">
                      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        <RotateCcw className="h-4 w-4" />
                        <span className="font-medium">Debt recalculated due to plan change</span>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              }
              
              const isUnpaid = row.status === 'unpaid';
              const isParent = row.rowType === 'parent';
              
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
                          <TableCell className="text-right text-green-600">${subRow.principal.toLocaleString()}</TableCell>
                          <TableCell className="text-right text-orange-500">${subRow.interest.toLocaleString()}</TableCell>
                          <TableCell className="text-right font-medium">${runningBalance.toLocaleString()}</TableCell>
                          <TableCell className="text-center">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyles(subRow.status)}`}>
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
              
              return (
                <TableRow key={row.id} className={`transition-colors ${isUnpaid ? 'bg-muted/40' : 'hover:bg-muted/30'}`}>
                  <TableCell className="font-medium">{row.month}</TableCell>
                  <TableCell className="text-right">${row.payment.toLocaleString()}</TableCell>
                  <TableCell className="text-right text-green-600">${row.principal.toLocaleString()}</TableCell>
                  <TableCell className="text-right text-orange-500">${row.interest.toLocaleString()}</TableCell>
                  <TableCell className="text-right font-medium">${row.balance.toLocaleString()}</TableCell>
                  <TableCell className="text-center">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyles(row.status)}`}>
                      {getStatusIcon(row.status)}
                      {getStatusLabel(row.status)}
                    </span>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
      
      {hasMore && (
        <div className="flex justify-center">
          <Button 
            variant="outline" 
            onClick={loadMore}
            disabled={isLoading}
            className="min-w-[200px]"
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
      )}
    </div>
  );
};

const DebtTile = ({ debt }: { debt: Debt }) => {
  const [showPercentages, setShowPercentages] = useState(false);
  const [paymentsSheetOpen, setPaymentsSheetOpen] = useState(false);
  const [planTrackingSheetOpen, setPlanTrackingSheetOpen] = useState(false);
  const [newPaymentDate, setNewPaymentDate] = useState(new Date().toISOString().split('T')[0]);
  const [newPaymentAmount, setNewPaymentAmount] = useState('');
  
  const remaining = debt.balance;
  const paid = debt.principalPaid + debt.interestPaid;
  const total = debt.originalBalance;
  
  const chartData = showPercentages ? [
    { name: 'Remaining', value: ((remaining / total) * 100), color: '#e2e8f0' },
    { name: 'Principal Paid', value: ((debt.principalPaid / total) * 100), color: 'hsl(145 63% 49%)' },
    { name: 'Interest Paid', value: ((debt.interestPaid / total) * 100), color: 'hsl(25 95% 53%)' }
  ] : [
    { name: 'Remaining', value: remaining, color: '#e2e8f0' },
    { name: 'Principal Paid', value: debt.principalPaid, color: 'hsl(145 63% 49%)' },
    { name: 'Interest Paid', value: debt.interestPaid, color: 'hsl(25 95% 53%)' }
  ];

  const progressPercentage = ((paid / total) * 100);
  const progressPercentageString = progressPercentage.toFixed(1);

  // Icon mapping for debt types
  const getDebtIcon = () => {
    switch (debt.type) {
      case 'credit-card':
        return CreditCard;
      case 'student-loan':
        return GraduationCap;
      case 'mortgage':
        return Home;
      case 'auto-loan':
        return Car;
      case 'loan':
        return Banknote;
      default:
        return DollarSign;
    }
  };

  const getDebtTypeLabel = () => {
    switch (debt.type) {
      case 'credit-card':
        return 'Credit Card';
      case 'student-loan':
        return 'Student Loan';
      case 'mortgage':
        return 'Mortgage';
      case 'auto-loan':
        return 'Auto Loan';
      case 'loan':
        return 'Loan';
      default:
        return 'Debt';
    }
  };

  const getIconColor = () => {
    return 'text-blue-200';
  };

  const BackgroundIcon = getDebtIcon();

  return (
    <Card className="hover:shadow-elegant transition-all duration-300 relative overflow-hidden">
      {/* Background Icon */}
      <div className="absolute top-4 right-1/4 pointer-events-none z-0 transform -rotate-12">
        <BackgroundIcon className={`h-96 w-96 ${getIconColor()} opacity-10`} />
      </div>
      
      <CardHeader className="pb-4 relative z-20">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <CardTitle className="text-lg font-semibold text-card-foreground">{debt.name}</CardTitle>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-secondary/50 text-secondary-foreground">
                {getDebtTypeLabel()}
              </span>
            </div>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Percent className="h-4 w-4" />
                <span>{debt.interestRate}% APR</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>Due on {debt.dueDate}{debt.dueDate === 1 ? 'st' : debt.dueDate === 2 ? 'nd' : debt.dueDate === 3 ? 'rd' : 'th'}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Switch 
                id={`percentage-switch-${debt.id}`}
                checked={showPercentages}
                onCheckedChange={setShowPercentages}
              />
              <Label htmlFor={`percentage-switch-${debt.id}`} className="text-sm text-muted-foreground">
                Show %
              </Label>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="relative z-20">
        {/* Status Badge */}
        {debt.status && (
          <div className="absolute top-4 left-4">
            {debt.status === 'behind' && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500 text-red-500 bg-white text-sm font-medium">
                <AlertTriangle className="h-4 w-4" />
                Behind due date
              </div>
            )}
            {debt.status === 'paid' && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500 text-green-500 bg-white text-sm font-medium">
                <CheckCircle className="h-4 w-4" />
                Already paid
              </div>
            )}
          </div>
        )}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Chart Section */}
          <div className="flex flex-col items-center">
            {debt.chartType === "donut" && (
              <>
                <div className="w-40 h-40 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={35}
                        outerRadius={70}
                        dataKey="value"
                        strokeWidth={2}
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-xl font-bold text-foreground">{progressPercentageString}%</div>
                      <div className="text-sm text-muted-foreground">Paid</div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {debt.chartType === "linear" && (
              <div className="w-full">
                <div className="text-center mb-3">
                  <div className="text-xl font-bold text-foreground">{progressPercentageString}% Paid</div>
                </div>
                <div className="w-full h-6 bg-slate-300 rounded-full overflow-hidden">
                  <div className="h-full flex">
                    <div 
                      className="bg-green-500" 
                      style={{ width: `${(debt.principalPaid / total) * 100}%` }}
                    ></div>
                    <div 
                      className="bg-orange-500" 
                      style={{ width: `${(debt.interestPaid / total) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )}

            {debt.chartType === "circular" && (
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-300"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    className="text-primary"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray={`${progressPercentage}, 100`}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-lg font-bold text-foreground">{progressPercentageString}%</div>
                    <div className="text-xs text-muted-foreground">Paid</div>
                  </div>
                </div>
              </div>
            )}

            {debt.chartType === "cards" && (
              <div className="w-full grid grid-cols-3 gap-3">
                <div className="bg-green-100 p-3 rounded-lg text-center">
                  <div className="text-sm font-medium text-green-800">Principal</div>
                  <div className="text-lg font-bold text-green-900">${debt.principalPaid.toLocaleString()}</div>
                </div>
                <div className="bg-orange-100 p-3 rounded-lg text-center">
                  <div className="text-sm font-medium text-orange-800">Interest</div>
                  <div className="text-lg font-bold text-orange-900">${debt.interestPaid.toLocaleString()}</div>
                </div>
                <div className="bg-slate-100 p-3 rounded-lg text-center">
                  <div className="text-sm font-medium text-slate-700">Remaining</div>
                  <div className="text-lg font-bold text-slate-900">${remaining.toLocaleString()}</div>
                </div>
              </div>
            )}

            {debt.chartType === "vertical" && (
              <div className="w-full">
                <div className="text-center mb-3">
                  <div className="text-xl font-bold text-foreground">{progressPercentageString}% Paid</div>
                </div>
                <div className="flex justify-center gap-4">
                  <div className="text-center">
                    <div className="w-8 h-20 bg-slate-200 rounded-full overflow-hidden flex flex-col-reverse">
                      <div 
                        className="bg-green-500 transition-all duration-500"
                        style={{ height: `${(debt.principalPaid / total) * 100}%` }}
                      ></div>
                    </div>
                    <div className="text-xs mt-2">Principal</div>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-20 bg-slate-200 rounded-full overflow-hidden flex flex-col-reverse">
                      <div 
                        className="bg-orange-500 transition-all duration-500"
                        style={{ height: `${(debt.interestPaid / total) * 100}%` }}
                      ></div>
                    </div>
                    <div className="text-xs mt-2">Interest</div>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-20 bg-slate-200 rounded-full overflow-hidden flex flex-col-reverse">
                      <div 
                        className="bg-slate-400 transition-all duration-500"
                        style={{ height: `${(remaining / total) * 100}%` }}
                      ></div>
                    </div>
                    <div className="text-xs mt-2">Remaining</div>
                  </div>
                </div>
              </div>
            )}

            {debt.chartType === "gauge" && (
              <div className="relative w-40 h-24">
                <svg className="w-40 h-24" viewBox="0 0 100 50">
                  <path
                    d="M 10 40 A 30 30 0 0 1 90 40"
                    fill="none"
                    stroke="rgb(226, 232, 240)"
                    strokeWidth="6"
                  />
                  <path
                    d="M 10 40 A 30 30 0 0 1 90 40"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="6"
                    strokeDasharray={`${(progressPercentage / 100) * 125.66}, 125.66`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
                  <div className="text-center">
                    <div className="text-xl font-bold text-foreground">{progressPercentageString}%</div>
                    <div className="text-sm text-muted-foreground">Paid</div>
                  </div>
                </div>
              </div>
            )}
            
            {debt.chartType !== "cards" && (
              <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                  <span>Principal: {showPercentages ? `${((debt.principalPaid / total) * 100).toFixed(1)}%` : `$${debt.principalPaid.toLocaleString()}`}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                  <span>Interest: {showPercentages ? `${((debt.interestPaid / total) * 100).toFixed(1)}%` : `$${debt.interestPaid.toLocaleString()}`}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                  <span>Remaining: {showPercentages ? `${((remaining / total) * 100).toFixed(1)}%` : `$${remaining.toLocaleString()}`}</span>
                </div>
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Current Balance</span>
                <span className="font-semibold text-lg">${remaining.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Minimum Payment</span>
                <span className="font-medium">${debt.minimumPayment}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Original Balance</span>
                <span className="font-medium">${debt.originalBalance.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Lump-sum Fee</span>
                <span className="font-medium">{debt.lumpSumFee || 0}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Autopay</span>
                <div className="flex items-center gap-2">
                  <Switch checked={debt.autopay} disabled className="scale-75" />
                  <span className="text-sm">{debt.autopay ? 'On' : 'Off'}</span>
                </div>
              </div>
            </div>
            
            <div className="pt-4 border-t border-border">
              <Button className="w-full" variant="default">
                <Plus className="h-4 w-4 mr-2" />
                Add Payment
              </Button>
            </div>
          </div>
        </div>

        {/* Payments & Plan Tracking Buttons */}
        <div className="mt-6 pt-6 border-t border-border -mb-6 pb-6">
          <div className="grid grid-cols-2 gap-2 w-full">
            <Button 
              variant="outline"
              onClick={() => setPaymentsSheetOpen(true)} 
              className="flex items-center justify-center gap-2 rounded-md border border-border bg-muted/50 text-muted-foreground px-4 py-2 hover:bg-muted hover:text-foreground"
            >
              <Banknote className="h-4 w-4" />
              Payments
            </Button>
            <Button 
              variant="outline"
              onClick={() => setPlanTrackingSheetOpen(true)} 
              className="flex items-center justify-center gap-2 rounded-md border border-border bg-muted/50 text-muted-foreground px-4 py-2 hover:bg-muted hover:text-foreground"
            >
              <FileText className="h-4 w-4" />
              Plan Tracking
            </Button>
          </div>
        </div>

        {/* Payments Sheet */}
        <Sheet open={paymentsSheetOpen} onOpenChange={setPaymentsSheetOpen}>
          <SheetContent side="right" className="w-[90vw] sm:max-w-[90vw] p-0 overflow-hidden [&>button]:hidden">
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
                  <Button variant="ghost" size="icon" onClick={() => setPaymentsSheetOpen(false)} className="rounded-full">
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 overflow-auto p-6 space-y-6">
                {/* Add Payment Form */}
                <Card className="bg-muted/30 border-dashed">
                  <CardContent className="p-5">
                    <h4 className="font-semibold mb-4 text-lg">Add New Payment</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`payment-date-${debt.id}`}>Date</Label>
                        <Input
                          id={`payment-date-${debt.id}`}
                          type="date"
                          value={newPaymentDate}
                          max={new Date().toISOString().split('T')[0]}
                          onChange={(e) => setNewPaymentDate(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`payment-amount-${debt.id}`}>Amount</Label>
                        <Input
                          id={`payment-amount-${debt.id}`}
                          type="number"
                          placeholder="0.00"
                          value={newPaymentAmount}
                          onChange={(e) => setNewPaymentAmount(e.target.value)}
                        />
                      </div>
                    </div>
                    <Button className="w-full mt-4" size="lg">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Payment
                    </Button>
                  </CardContent>
                </Card>

                {/* Payment History Table */}
                <div>
                  <h4 className="font-semibold mb-4 text-lg">Payment History</h4>
                  <div className="rounded-lg border bg-card overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/50">
                          <TableHead>Date</TableHead>
                          <TableHead>Original Balance</TableHead>
                          <TableHead>New Balance</TableHead>
                          <TableHead>Payment Amount</TableHead>
                          <TableHead>Interest Paid</TableHead>
                          <TableHead>Principal Paid</TableHead>
                          <TableHead className="w-[100px]">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow className="hover:bg-muted/30 transition-colors">
                          <TableCell>Jan 15, 2024</TableCell>
                          <TableCell>$3,400</TableCell>
                          <TableCell>$3,200</TableCell>
                          <TableCell className="font-medium">$250</TableCell>
                          <TableCell className="text-orange-500">$50</TableCell>
                          <TableCell className="text-green-600">$200</TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="hover:bg-muted/30 transition-colors">
                          <TableCell>Dec 15, 2023</TableCell>
                          <TableCell>$3,600</TableCell>
                          <TableCell>$3,400</TableCell>
                          <TableCell className="font-medium">$250</TableCell>
                          <TableCell className="text-orange-500">$50</TableCell>
                          <TableCell className="text-green-600">$200</TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="hover:bg-muted/30 transition-colors">
                          <TableCell>Nov 15, 2023</TableCell>
                          <TableCell>$3,800</TableCell>
                          <TableCell>$3,600</TableCell>
                          <TableCell className="font-medium">$250</TableCell>
                          <TableCell className="text-orange-500">$50</TableCell>
                          <TableCell className="text-green-600">$200</TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        {/* Plan Tracking Sheet */}
        <Sheet open={planTrackingSheetOpen} onOpenChange={setPlanTrackingSheetOpen}>
          <SheetContent side="right" className="w-[90vw] sm:max-w-[90vw] p-0 overflow-hidden [&>button]:hidden">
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
                  <Button variant="ghost" size="icon" onClick={() => setPlanTrackingSheetOpen(false)} className="rounded-full">
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </div>
              
              {/* Toolbar */}
              <div className="px-6 py-4 border-b border-border bg-muted/30">
                <div className="flex items-center justify-between">
                  {/* Time Period Filter */}
                  <div className="flex items-center gap-1 bg-background rounded-lg p-1 border border-border">
                    {['3M', '6M', '1Y', '3Y', '5Y', 'All'].map((period) => (
                      <Button
                        key={period}
                        variant="ghost"
                        size="sm"
                        className="px-3 py-1.5 h-8 text-xs font-medium data-[active=true]:bg-primary data-[active=true]:text-primary-foreground rounded-md transition-all"
                        data-active={period === 'All'}
                      >
                        {period === '3M' ? 'Last 3 months' : 
                         period === '6M' ? 'Last 6 months' : 
                         period === '1Y' ? '1 year' : 
                         period === '3Y' ? '3 years' : 
                         period === '5Y' ? '5 years' : 'All'}
                      </Button>
                    ))}
                  </div>
                  
                  {/* Export Buttons */}
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="gap-2">
                      <Printer className="h-4 w-4" />
                      Print
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <FileDown className="h-4 w-4" />
                      PDF
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 overflow-auto p-6">
                <PlanTrackingTable debtId={debt.id} />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </CardContent>
    </Card>
  );
};


const PaymentPlanDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [monthlyBudget, setMonthlyBudget] = useState("2500");
  
  // In real app, fetch data based on id
  const paymentPlan = mockPaymentPlan;
  
  const totalRemaining = paymentPlan.debts.reduce((sum, debt) => sum + debt.balance, 0);
  const totalOriginal = paymentPlan.debts.reduce((sum, debt) => sum + debt.originalBalance, 0);
  const totalPaid = totalOriginal - totalRemaining;
  const overallProgress = ((totalPaid / totalOriginal) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{paymentPlan.name}</h1>
              <div className="flex items-center gap-4 mt-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
                  {paymentPlan.method === 'snowball' ? '❄️ Snowball Method' : '🏔️ Avalanche Method'}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
                  🎯 Debt Free Date: Jun 2027
                </span>
                <span className="text-muted-foreground">
                  Created {new Date(paymentPlan.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
          
          {/* Monthly Budget */}
          <div className="flex items-center gap-2 bg-card border rounded-lg px-4 py-3">
            <Banknote className="h-5 w-5 text-primary" />
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">Monthly Budget</span>
              {isEditingBudget ? (
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">$</span>
                  <Input
                    type="number"
                    value={monthlyBudget}
                    onChange={(e) => setMonthlyBudget(e.target.value)}
                    className="h-7 w-24 text-sm font-bold"
                    autoFocus
                    onBlur={() => setIsEditingBudget(false)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') setIsEditingBudget(false);
                    }}
                  />
                </div>
              ) : (
                <span className="text-lg font-bold text-foreground">
                  ${Number(monthlyBudget).toLocaleString()}
                </span>
              )}
            </div>
            {!isEditingBudget && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-7 w-7 p-0 ml-2"
                onClick={() => setIsEditingBudget(true)}
              >
                <Edit className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
            )}
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <DollarSign className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">${totalRemaining.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Total Remaining</div>
                </div>
              </div>
              <div className="border-t pt-3 space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Principal</span>
                  <span className="font-medium">${(totalRemaining * 0.85).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Interest</span>
                  <span className="font-medium">${(totalRemaining * 0.15).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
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
                  <span className="font-medium">${(totalPaid * 0.75).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Interest</span>
                  <span className="font-medium">${(totalPaid * 0.25).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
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
                    <span className="text-sm font-bold text-primary">${(Number(monthlyBudget) * 0.32).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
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
                  Month-by-month breakdown of your {paymentPlan.method === 'snowball' ? 'Snowball' : 'Avalanche'} strategy vs minimum payments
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
                        <td colSpan={9} className="p-4">... continuing monthly payments until debt free ...</td>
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
                    <span className="font-bold text-destructive">4.2 <span className="text-sm">(50 Months)</span></span>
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
                    Your {paymentPlan.method === 'snowball' ? 'Snowball' : 'Avalanche'} Strategy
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
                    <span className="font-bold text-primary">2.3 <span className="text-sm">(28 Months)</span></span>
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
      </div>
    </div>
  );
};

export default PaymentPlanDetail;