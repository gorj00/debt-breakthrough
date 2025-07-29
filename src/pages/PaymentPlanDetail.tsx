import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Plus, Edit, Trash2, DollarSign, Calendar, Percent, CreditCard, GraduationCap, Home, Car, AlertTriangle, CheckCircle } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

interface Debt {
  id: string;
  name: string;
  type: "credit-card" | "student-loan" | "mortgage" | "auto-loan";
  balance: number;
  originalBalance: number;
  interestRate: number;
  minimumPayment: number;
  dueDate: string;
  principalPaid: number;
  interestPaid: number;
  status?: "behind" | "paid" | "current";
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
      dueDate: "2024-02-15",
      principalPaid: 1500,
      interestPaid: 300,
    },
    {
      id: "2", 
      name: "Federal Student Loan",
      type: "student-loan",
      balance: 12500,
      originalBalance: 15000,
      interestRate: 4.2,
      minimumPayment: 180,
      dueDate: "2024-02-20",
      principalPaid: 2200,
      interestPaid: 300,
    },
    {
      id: "3",
      name: "Home Mortgage",
      type: "mortgage",
      balance: 185000,
      originalBalance: 200000,
      interestRate: 3.5,
      minimumPayment: 1200,
      dueDate: "2024-02-01",
      principalPaid: 12000,
      interestPaid: 3000,
    },
    {
      id: "4",
      name: "Auto Loan - Honda",
      type: "auto-loan",
      balance: 15500,
      originalBalance: 22000,
      interestRate: 5.8,
      minimumPayment: 340,
      dueDate: "2024-02-12",
      principalPaid: 5800,
      interestPaid: 700,
    },
    {
      id: "5",
      name: "Personal Loan - Behind",
      type: "credit-card",
      balance: 2800,
      originalBalance: 4000,
      interestRate: 15.2,
      minimumPayment: 120,
      dueDate: "2024-01-25",
      principalPaid: 1000,
      interestPaid: 200,
      status: "behind",
    },
    {
      id: "6",
      name: "Car Loan - Paid Off",
      type: "auto-loan",
      balance: 0,
      originalBalance: 18000,
      interestRate: 4.5,
      minimumPayment: 0,
      dueDate: "2024-01-15",
      principalPaid: 16500,
      interestPaid: 1500,
      status: "paid",
    }
  ],
  totalDebt: 216200,
  totalPaid: 22800,
  createdAt: "2024-01-01"
};

const DebtTile = ({ debt }: { debt: Debt }) => {
  const [showPercentages, setShowPercentages] = useState(false);
  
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

  const progressPercentage = ((paid / total) * 100).toFixed(1);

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
      default:
        return 'Debt';
    }
  };

  const getIconColor = () => {
    return 'text-blue-200';
  };

  const BackgroundIcon = getDebtIcon();

  return (
    <Card className="hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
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
                <span>Due {new Date(debt.dueDate).toLocaleDateString()}</span>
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
                  <div className="text-xl font-bold text-foreground">{progressPercentage}%</div>
                  <div className="text-sm text-muted-foreground">Paid</div>
                </div>
              </div>
            </div>
            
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
            </div>
            
            <div className="pt-4 border-t border-border">
              <Button className="w-full" variant="default">
                <Plus className="h-4 w-4 mr-2" />
                Add Payment
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const PaymentPlanDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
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
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{paymentPlan.name}</h1>
            <div className="flex items-center gap-4 mt-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
                {paymentPlan.method === 'snowball' ? '❄️ Snowball Method' : '🏔️ Avalanche Method'}
              </span>
              <span className="text-muted-foreground">
                Created {new Date(paymentPlan.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <DollarSign className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">${totalRemaining.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Total Remaining</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <DollarSign className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">${totalPaid.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Total Paid</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <DollarSign className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{paymentPlan.debts.length}</div>
                  <div className="text-sm text-muted-foreground">Active Debts</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Percent className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{overallProgress}%</div>
                  <div className="text-sm text-muted-foreground">Progress</div>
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
              <Button variant="hero">
                <Plus className="h-4 w-4 mr-2" />
                Add New Debt
              </Button>
            </div>

            <div className="grid gap-6">
              {paymentPlan.debts.map((debt) => (
                <DebtTile key={debt.id} debt={debt} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="calculate" className="space-y-6">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Calculate Your Plan</h2>
              <p className="text-muted-foreground mb-8">
                Use our calculator to find the optimal debt payoff strategy for your situation.
              </p>
              <Card className="max-w-md mx-auto">
                <CardContent className="p-8">
                  <div className="text-muted-foreground">
                    Calculator functionality coming soon...
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default PaymentPlanDetail;