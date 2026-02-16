import React, { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { CreatePlanModal } from "@/components/CreatePlanModal";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UnifiedFilter } from "@/components/UnifiedFilter";
import { FirstSignInModal } from "@/components/FirstSignInModal";
import {
  Search,
  Plus,
  TrendingUp,
  Calendar,
  DollarSign,
  Target,
  ArrowUpDown,
  ArrowRight,
  Zap,
  CreditCard,
  Clock,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Landing/Header";

// Toggle this to show/hide the first sign-in modal for testing
const SHOW_FIRST_SIGNIN_MODAL = false;

interface PaymentPlan {
  id: string;
  name: string;
  method: "snowball" | "avalanche";
  status: "active" | "completed" | "paused" | "initiated";
  totalDebt: number;
  totalPaid: number;
  debtCount: number;
  monthlyBudget: number;
  createdAt: string;
  estimatedPayoff: string;
}

// Mock data for multiple plans
const mockPlans: PaymentPlan[] = [
  {
    id: "1",
    name: "Debt Freedom Journey",
    method: "snowball",
    status: "active",
    totalDebt: 216200,
    totalPaid: 22800,
    debtCount: 6,
    monthlyBudget: 2500,
    createdAt: "2024-01-01",
    estimatedPayoff: "Dec 2028",
  },
  {
    id: "2",
    name: "Student Loans Payoff",
    method: "avalanche",
    status: "active",
    totalDebt: 45000,
    totalPaid: 12000,
    debtCount: 3,
    monthlyBudget: 800,
    createdAt: "2023-06-15",
    estimatedPayoff: "Mar 2027",
  },
  {
    id: "3",
    name: "Credit Card Elimination",
    method: "snowball",
    status: "completed",
    totalDebt: 15000,
    totalPaid: 15000,
    debtCount: 4,
    monthlyBudget: 1200,
    createdAt: "2022-03-10",
    estimatedPayoff: "Completed",
  },
  {
    id: "4",
    name: "Emergency Fund First",
    method: "avalanche",
    status: "initiated",
    totalDebt: 8500,
    totalPaid: 0,
    debtCount: 2,
    monthlyBudget: 0,
    createdAt: "2024-02-20",
    estimatedPayoff: "—",
  },
  {
    id: "5",
    name: "Fresh Start Plan",
    method: "snowball",
    status: "initiated",
    totalDebt: 0,
    totalPaid: 0,
    debtCount: 0,
    monthlyBudget: 0,
    createdAt: "2024-12-28",
    estimatedPayoff: "—",
  },
  {
    id: "7",
    name: "Quick Payoff Plan",
    method: "avalanche",
    status: "initiated",
    totalDebt: 5200,
    totalPaid: 0,
    debtCount: 1,
    monthlyBudget: 0,
    createdAt: "2024-12-30",
    estimatedPayoff: "—",
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [strategyFilter, setStrategyFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("created-desc");
  const [showFirstSignInModal, setShowFirstSignInModal] = useState(false);

  // Show first sign-in modal on mount if enabled
  useEffect(() => {
    if (SHOW_FIRST_SIGNIN_MODAL) {
      setShowFirstSignInModal(true);
    }
  }, []);

  // Calculate quick stats
  const stats = useMemo(() => {
    const activePlans = mockPlans.filter((p) => p.status === "active");
    const totalDebt = activePlans.reduce((sum, p) => sum + p.totalDebt, 0);
    const totalPaid = activePlans.reduce((sum, p) => sum + p.totalPaid, 0);
    const totalMonthlyBudget = activePlans.reduce((sum, p) => sum + p.monthlyBudget, 0);

    return {
      totalPlans: mockPlans.length,
      activePlans: activePlans.length,
      totalDebt,
      totalPaid,
      totalMonthlyBudget,
      overallProgress: totalDebt > 0 ? (totalPaid / totalDebt) * 100 : 0,
    };
  }, []);

  // Filter and sort plans
  const filteredPlans = useMemo(() => {
    let result = [...mockPlans];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter((plan) => plan.name.toLowerCase().includes(query));
    }

    // Status filter
    if (statusFilter !== "all") {
      result = result.filter((plan) => plan.status === statusFilter);
    }

    // Strategy filter
    if (strategyFilter !== "all") {
      result = result.filter((plan) => plan.method === strategyFilter);
    }

    // Sort
    switch (sortBy) {
      case "created-desc":
        result.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case "created-asc":
        result.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case "balance-desc":
        result.sort((a, b) => b.totalDebt - b.totalPaid - (a.totalDebt - a.totalPaid));
        break;
      case "balance-asc":
        result.sort((a, b) => a.totalDebt - a.totalPaid - (b.totalDebt - b.totalPaid));
        break;
      case "progress-desc":
        result.sort((a, b) => b.totalPaid / b.totalDebt - a.totalPaid / a.totalDebt);
        break;
      case "progress-asc":
        result.sort((a, b) => a.totalPaid / a.totalDebt - b.totalPaid / b.totalDebt);
        break;
    }

    return result;
  }, [searchQuery, statusFilter, strategyFilter, sortBy]);

  const getStatusBadge = (status: PaymentPlan["status"]) => {
    switch (status) {
      case "active":
        return <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">Active</Badge>;
      case "completed":
        return <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20">Completed</Badge>;
      case "paused":
        return <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/20">Paused</Badge>;
      case "initiated":
        return <Badge className="bg-violet-500/10 text-violet-600 border-violet-500/20">Initiated</Badge>;
    }
  };

  const getMethodBadge = (method: PaymentPlan["method"]) => {
    return (
      <Badge variant="outline" className="text-xs">
        <Zap className="h-3 w-3 mr-1" />
        {method === "snowball" ? "Snowball" : "Avalanche"}
      </Badge>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleFirstSignInComplete = (data: {
    country: string;
    currency: string;
    dataConsent?: boolean;
  }) => {
    console.log("First sign-in completed:", data);
    // In the future, this data would be saved to the user profile
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* First Sign-In Modal */}
      <FirstSignInModal
        open={showFirstSignInModal}
        onOpenChange={setShowFirstSignInModal}
        onComplete={handleFirstSignInComplete}
      />

      <main className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">My Plans</h1>
              <p className="text-muted-foreground mt-1">Manage and track all your debt payoff plans</p>
            </div>
            <CreatePlanModal>
              <Button variant="hero" className="gap-2">
                <Plus className="h-4 w-4" />
                Create New Plan
              </Button>
            </CreatePlanModal>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Remaining</p>
                    <p className="text-2xl font-bold text-foreground mt-1">
                      {formatCurrency(stats.totalDebt - stats.totalPaid)}
                    </p>
                  </div>
                  <div className="p-3 rounded-full bg-primary/10">
                    <DollarSign className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 border-emerald-500/20">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Paid</p>
                    <p className="text-2xl font-bold text-foreground mt-1">{formatCurrency(stats.totalPaid)}</p>
                  </div>
                  <div className="p-3 rounded-full bg-emerald-500/10">
                    <TrendingUp className="h-5 w-5 text-emerald-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-500/5 to-blue-500/10 border-blue-500/20">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Plans</p>
                    <p className="text-2xl font-bold text-foreground mt-1">{stats.activePlans}</p>
                  </div>
                  <div className="p-3 rounded-full bg-blue-500/10">
                    <Target className="h-5 w-5 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-violet-500/5 to-violet-500/10 border-violet-500/20">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Monthly Budget</p>
                    <p className="text-2xl font-bold text-foreground mt-1">
                      {formatCurrency(stats.totalMonthlyBudget)}
                    </p>
                  </div>
                  <div className="p-3 rounded-full bg-violet-500/10">
                    <Calendar className="h-5 w-5 text-violet-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters & Search */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search plans..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex gap-3">
              <UnifiedFilter
                statusFilter={statusFilter}
                strategyFilter={strategyFilter}
                onStatusChange={setStatusFilter}
                onStrategyChange={setStrategyFilter}
              />

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <ArrowUpDown className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="created-desc">Newest First</SelectItem>
                  <SelectItem value="created-asc">Oldest First</SelectItem>
                  <SelectItem value="balance-desc">Highest Balance</SelectItem>
                  <SelectItem value="balance-asc">Lowest Balance</SelectItem>
                  <SelectItem value="progress-desc">Most Progress</SelectItem>
                  <SelectItem value="progress-asc">Least Progress</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredPlans.map((plan) => {
              const remaining = plan.totalDebt - plan.totalPaid;
              const progress = plan.totalDebt > 0 ? (plan.totalPaid / plan.totalDebt) * 100 : 0;
              const isInitiated = plan.status === "initiated";
              const hasNoDebts = plan.debtCount === 0;
              const hasOneDebt = plan.debtCount === 1;
              const needsBudget = isInitiated && plan.debtCount >= 2 && plan.monthlyBudget === 0;

              return (
                <Card
                  key={plan.id}
                  className={`group hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-pointer ${isInitiated ? "border-dashed border-2" : ""}`}
                  onClick={() => navigate(`/payment-plan/${plan.id}`)}
                >
                  <CardContent className="p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
                          {plan.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-2">
                          {getStatusBadge(plan.status)}
                          {getMethodBadge(plan.method)}
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>

                    {isInitiated && hasNoDebts ? (
                      <>
                        {/* No Debts State */}
                        <div className="flex flex-col items-center justify-center py-6 text-center">
                          <div className="w-12 h-12 rounded-full bg-violet-500/10 flex items-center justify-center mb-3">
                            <Plus className="h-6 w-6 text-violet-500" />
                          </div>
                          <p className="text-sm text-muted-foreground mb-4">
                            Start by adding at least 2 debts to begin tracking your payoff journey.
                          </p>
                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-2"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/payment-plan/${plan.id}`);
                            }}
                          >
                            Add Debts
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </>
                    ) : isInitiated && hasOneDebt ? (
                      <>
                        {/* One Debt State - Needs One More */}
                        <div className="flex flex-col items-center justify-center py-6 text-center">
                          <div className="w-12 h-12 rounded-full bg-violet-500/10 flex items-center justify-center mb-3">
                            <Plus className="h-6 w-6 text-violet-500" />
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            <span className="font-medium text-foreground">1 debt</span> added •{" "}
                            {formatCurrency(plan.totalDebt)} total
                          </p>
                          <p className="text-sm text-muted-foreground mb-4">
                            Add at least one more debt to start your payoff strategy.
                          </p>
                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-2"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/payment-plan/${plan.id}`);
                            }}
                          >
                            Add Another Debt
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </>
                    ) : needsBudget ? (
                      <>
                        {/* Has Debts, Needs Budget State */}
                        <div className="flex flex-col items-center justify-center py-6 text-center">
                          <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center mb-3">
                            <DollarSign className="h-6 w-6 text-amber-500" />
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            <span className="font-medium text-foreground">{plan.debtCount} debts</span> added •{" "}
                            {formatCurrency(plan.totalDebt)} total
                          </p>
                          <p className="text-sm text-muted-foreground mb-4">
                            Set your monthly budget to activate the plan.
                          </p>
                          <Button
                            variant="hero"
                            size="sm"
                            className="gap-2"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/payment-plan/${plan.id}`);
                            }}
                          >
                            Set Budget & Activate
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Active/Completed/Paused Plan */}
                        <div className="mb-4">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-muted-foreground">Progress</span>
                            <span className="font-medium text-foreground">{progress.toFixed(1)}%</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="bg-muted/50 rounded-lg p-3">
                            <p className="text-xs text-muted-foreground mb-1">Remaining</p>
                            <p className="font-semibold text-foreground">{formatCurrency(remaining)}</p>
                          </div>
                          <div className="bg-muted/50 rounded-lg p-3">
                            <p className="text-xs text-muted-foreground mb-1">Monthly Budget</p>
                            <p className="font-semibold text-foreground">{formatCurrency(plan.monthlyBudget)}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-border">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <CreditCard className="h-4 w-4" />
                            <span>{plan.debtCount} debts</span>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>{plan.estimatedPayoff}</span>
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Empty State */}
          {filteredPlans.length === 0 && (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">No plans found</h3>
              <p className="text-muted-foreground mb-6">Try adjusting your search or filter criteria</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("all");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
