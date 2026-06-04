import React, { useState, useEffect, useLayoutEffect } from "react";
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
import { useNavigate } from "react-router-dom";
import Header from "@/components/Landing/Header";
import {
  apiService,
  ApiHttpError,
  EPlanStatus,
  EPlanType,
  PLAN_LIST_SORT_BY_UI_KEY,
  type CompleteOnboardingIn,
  type PlanListSortUiKey,
  type PlanOut,
  type PlansOverviewSummaryOut,
} from "@/lib/api";
import { formatCurrencyAmount } from "@/lib/formatCurrency";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

const PLANS_PAGE_SIZE = 10;

function paidProgressPercent(plan: PlanOut): number {
  return Math.round(plan.planProgress * 100);
}

function formatDebtFreeDate(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function estimatePayoffLabel(plan: PlanOut, completedLabel: string): string {
  if (plan.status === EPlanStatus.PAID_OFF) return completedLabel;
  return formatDebtFreeDate(plan.debtFreeDate);
}

const Dashboard = () => {
  const { t } = useTranslation(["dashboard", "common"]);
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<PlanListSortUiKey>("created-desc");
  const [page, setPage] = useState(0);
  const [plansReloadVersion, setPlansReloadVersion] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [showFirstSignInModal, setShowFirstSignInModal] = useState(false);
  const [plans, setPlans] = useState<PlanOut[]>([]);
  const [plansLoadState, setPlansLoadState] = useState<"idle" | "loading" | "error">("idle");
  const [plansError, setPlansError] = useState<string | null>(null);
  const [overview, setOverview] = useState<PlansOverviewSummaryOut | null>(null);

  // Show first sign-in modal when backend reports onboarding is required
  useEffect(() => {
    if (!apiService.isAuthenticated()) {
      setShowFirstSignInModal(false);
      return;
    }

    let cancelled = false;
    apiService
      .getCurrentUser()
      .then((user) => {
        if (!cancelled && user?.onboardingRequired) {
          setShowFirstSignInModal(true);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setShowFirstSignInModal(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchInput.trim()), 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  useLayoutEffect(() => {
    setPage(0);
  }, [debouncedSearch, statusFilter, typeFilter, sortBy]);

  useEffect(() => {
    if (!apiService.isAuthenticated()) {
      setPlans([]);
      setTotalCount(0);
      setOverview(null);
      setPlansLoadState("idle");
      setPlansError(null);
      return;
    }

    let cancelled = false;
    setPlansLoadState("loading");
    setPlansError(null);

    const sort =
      PLAN_LIST_SORT_BY_UI_KEY[sortBy] ?? PLAN_LIST_SORT_BY_UI_KEY["created-desc"];

    apiService
      .getPlansPage({
        page,
        size: PLANS_PAGE_SIZE,
        type: typeFilter === "all" ? undefined : (typeFilter as EPlanType),
        status: statusFilter === "all" ? undefined : (statusFilter as EPlanStatus),
        searchTerm: debouncedSearch || undefined,
        sort: [...sort],
      })
      .then((res) => {
        if (!cancelled) {
          setPlans(res.items);
          setTotalCount(Number(res.totalCount));
          setPlansLoadState("idle");
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setPlansLoadState("error");
          setPlansError(e instanceof Error ? e.message : t("common:errors.failedToLoadPlans"));
        }
      });

    return () => {
      cancelled = true;
    };
  }, [page, debouncedSearch, statusFilter, typeFilter, sortBy, plansReloadVersion]);

  useEffect(() => {
    if (!apiService.isAuthenticated()) {
      setOverview(null);
      return;
    }
    let cancelled = false;
    apiService
      .getPlansOverview()
      .then((o) => {
        if (!cancelled) setOverview(o);
      })
      .catch(() => {
        if (!cancelled) setOverview(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const formatOverviewMoney = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);

  const getStatusBadge = (status: EPlanStatus) => {
    switch (status) {
      case EPlanStatus.INITIATED:
        return <Badge className="bg-violet-500/10 text-violet-600 border-violet-500/20">{t("common:planStatus.initiated")}</Badge>;
      case EPlanStatus.ACTIVE:
        return <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">{t("common:planStatus.active")}</Badge>;
      case EPlanStatus.CLOSED:
        return <Badge className="bg-slate-500/10 text-slate-600 border-slate-500/20">{t("common:planStatus.closed")}</Badge>;
      case EPlanStatus.PAID_OFF:
        return <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20">{t("common:planStatus.paidOff")}</Badge>;
      case EPlanStatus.BLOCKED:
        return <Badge className="bg-red-500/10 text-red-600 border-red-500/20">{t("common:planStatus.blocked")}</Badge>;
      case EPlanStatus.PAUSED:
        return <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/20">{t("common:planStatus.paused")}</Badge>;
    }
  };

  const getMethodBadge = (plan: PlanOut) => {
    const label =
      plan.type === EPlanType.SNOWBALL
        ? t("common:strategy.snowball")
        : plan.type === EPlanType.AVALANCHE
          ? t("common:strategy.avalanche")
          : t("common:strategy.aiDynamic");
    return (
      <Badge variant="outline" className="text-xs">
        <Zap className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const handleFirstSignInComplete = async (data: CompleteOnboardingIn) => {
    await apiService.completeOnboarding(data);
  };

  const handlePlanCreated = () => {
    setPage(0);
    setPlansReloadVersion((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* First Sign-In Modal */}
      <FirstSignInModal
        open={showFirstSignInModal}
        onOpenChange={setShowFirstSignInModal}
        onComplete={async (data) => {
          try {
            await handleFirstSignInComplete(data);
          } catch (error) {
            const message =
              error instanceof ApiHttpError
                ? error.message
                : t("common:errors.failedToSaveOnboarding");
            toast.error(message);
            throw error;
          }
        }}
      />

      <main className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">{t("dashboard:title")}</h1>
              <p className="text-muted-foreground mt-1">{t("dashboard:subtitle")}</p>
            </div>
            <CreatePlanModal onPlanCreated={handlePlanCreated}>
              <Button variant="hero" className="gap-2">
                <Plus className="h-4 w-4" />
                {t("dashboard:createNewPlan")}
              </Button>
            </CreatePlanModal>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{t("dashboard:stats.totalRemaining")}</p>
                    <p className="text-2xl font-bold text-foreground mt-1">
                      {formatOverviewMoney(overview?.totalRemaining ?? 0)}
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
                    <p className="text-sm text-muted-foreground">{t("dashboard:stats.totalPaid")}</p>
                    <p className="text-2xl font-bold text-foreground mt-1">
                      {formatOverviewMoney(overview?.totalPaid ?? 0)}
                    </p>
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
                    <p className="text-sm text-muted-foreground">{t("dashboard:stats.activePlans")}</p>
                    <p className="text-2xl font-bold text-foreground mt-1">{overview?.activePlansCount ?? 0}</p>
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
                    <p className="text-sm text-muted-foreground">{t("dashboard:stats.monthlyBudget")}</p>
                    <p className="text-2xl font-bold text-foreground mt-1">
                      {formatOverviewMoney(overview?.totalMonthlyBudget ?? 0)}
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
                placeholder={t("dashboard:searchPlaceholder")}
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex gap-3">
              <UnifiedFilter
                statusFilter={statusFilter}
                strategyFilter={typeFilter}
                onStatusChange={setStatusFilter}
                onStrategyChange={setTypeFilter}
              />

              <Select value={sortBy} onValueChange={(v) => setSortBy(v as PlanListSortUiKey)}>
                <SelectTrigger className="w-[180px]">
                  <ArrowUpDown className="h-4 w-4 mr-2" />
                  <SelectValue placeholder={t("dashboard:sortBy")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="created-desc">{t("dashboard:sort.newestFirst")}</SelectItem>
                  <SelectItem value="created-asc">{t("dashboard:sort.oldestFirst")}</SelectItem>
                  <SelectItem value="balance-desc">{t("dashboard:sort.highestBalance")}</SelectItem>
                  <SelectItem value="balance-asc">{t("dashboard:sort.lowestBalance")}</SelectItem>
                  <SelectItem value="progress-desc">{t("dashboard:sort.mostProgress")}</SelectItem>
                  <SelectItem value="progress-asc">{t("dashboard:sort.leastProgress")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {plansLoadState === "loading" && (
            <p className="text-sm text-muted-foreground mb-6">{t("dashboard:loadingPlans")}</p>
          )}
          {plansLoadState === "error" && plansError && (
            <p className="text-sm text-destructive mb-6" role="alert">
              {plansError}
            </p>
          )}

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const remaining = plan.debtsCurrentTotal;
              const progress = paidProgressPercent(plan);
              const isInitiated = plan.status === EPlanStatus.INITIATED;
              const hasNoDebts = plan.debtsCount === 0;
              const hasOneDebt = plan.debtsCount === 1;
              const budget = plan.monthlyBudget ?? 0;
              const needsBudget = isInitiated && plan.debtsCount >= 2 && budget === 0;
              const planIdStr = String(plan.planId);

              return (
                <Card
                  key={plan.planId}
                  className={`group hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-pointer ${isInitiated ? "border-dashed border-2" : ""}`}
                  onClick={() => navigate(`/payment-plan/${planIdStr}`)}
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
                          {getMethodBadge(plan)}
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
                            {t("dashboard:card.noDebtsPrompt")}
                          </p>
                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-2"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/payment-plan/${planIdStr}`);
                            }}
                          >
                            {t("dashboard:card.addDebts")}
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
                            {t("dashboard:card.oneDebtAdded", {
                              amount: formatCurrencyAmount(plan.debtsCurrentTotal, plan.currency),
                            })}
                          </p>
                          <p className="text-sm text-muted-foreground mb-4">
                            {t("dashboard:card.addAnotherPrompt")}
                          </p>
                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-2"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/payment-plan/${planIdStr}`);
                            }}
                          >
                            {t("dashboard:card.addAnotherDebt")}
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
                            {t("dashboard:card.debtsAdded", {
                              count: plan.debtsCount,
                              amount: formatCurrencyAmount(plan.debtsCurrentTotal, plan.currency),
                            })}
                          </p>
                          <p className="text-sm text-muted-foreground mb-4">
                            {t("dashboard:card.setBudgetPrompt")}
                          </p>
                          <Button
                            variant="hero"
                            size="sm"
                            className="gap-2"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/payment-plan/${planIdStr}`);
                            }}
                          >
                            {t("dashboard:card.setBudgetActivate")}
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Active/Completed/Paused Plan */}
                        <div className="mb-4">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-muted-foreground">{t("dashboard:card.progress")}</span>
                            <span className="font-medium text-foreground">{progress.toFixed(1)}%</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="bg-muted/50 rounded-lg p-3">
                            <p className="text-xs text-muted-foreground mb-1">{t("dashboard:card.remaining")}</p>
                            <p className="font-semibold text-foreground">{formatCurrencyAmount(remaining, plan.currency)}</p>
                          </div>
                          <div className="bg-muted/50 rounded-lg p-3">
                            <p className="text-xs text-muted-foreground mb-1">{t("dashboard:card.monthlyBudget")}</p>
                            <p className="font-semibold text-foreground">{formatCurrencyAmount(budget, plan.currency)}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-border">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <CreditCard className="h-4 w-4" />
                            <span>
                              {plan.debtsCount} {t("common:labels.debts")}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>{estimatePayoffLabel(plan, t("common:planStatus.completed"))}</span>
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
          {plansLoadState !== "loading" && plansLoadState !== "error" && plans.length === 0 && (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{t("dashboard:empty.title")}</h3>
              <p className="text-muted-foreground mb-6">{t("dashboard:empty.description")}</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchInput("");
                  setDebouncedSearch("");
                  setStatusFilter("all");
                  setTypeFilter("all");
                  setPage(0);
                }}
              >
                {t("common:actions.clearFilters")}
              </Button>
            </div>
          )}

          {totalCount > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground">
                {t("dashboard:pagination.showing")}{" "}
                <span className="font-medium text-foreground">
                  {plans.length === 0 ? 0 : page * PLANS_PAGE_SIZE + 1}–
                  {page * PLANS_PAGE_SIZE + plans.length}
                </span>{" "}
                {t("dashboard:pagination.of")}{" "}
                <span className="font-medium text-foreground">{totalCount}</span>
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 0 || plansLoadState === "loading"}
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                >
                  {t("common:actions.previous")}
                </Button>
                <span className="text-sm text-muted-foreground tabular-nums px-2">
                  {t("dashboard:pagination.page", {
                    current: page + 1,
                    total: Math.max(1, Math.ceil(totalCount / PLANS_PAGE_SIZE)),
                  })}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={
                    plansLoadState === "loading" || (page + 1) * PLANS_PAGE_SIZE >= totalCount
                  }
                  onClick={() => setPage((p) => p + 1)}
                >
                  {t("common:actions.next")}
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
