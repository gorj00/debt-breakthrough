import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  CreditCard,
  Download,
  Calendar,
  CheckCircle2,
  Sparkles,
  Zap,
  ArrowUpRight,
  Receipt,
  Clock,
  Shield,
  Crown
} from "lucide-react";
import SettingsLayout from "@/layouts/SettingsLayout";
import {
  features,
  plans,
  getFeaturesForTier,
  formatPlanPriceAmount,
  getPlanPricing,
  getPrice,
  formatPricingFeatureValue,
  translatePricingFeature,
  translatePlanName,
} from "@/lib/pricing-data";
import { useTranslation } from "react-i18next";

const paymentMethod = {
  brand: "Visa",
  last4: "4242",
  expiry: "12/26"
};

const Billing = () => {
  const { t } = useTranslation(["settings", "pricing"]);
  const proMonthlyPrice = getPlanPricing(t, "pro").monthlyPrice;
  const currentPlan = {
    name: "Pro",
    price: proMonthlyPrice,
    billingCycle: "monthly",
    nextBillingDate: "Jan 15, 2025",
  };
  const billingHistory = [
    { id: 1, date: "Dec 15, 2024", amount: proMonthlyPrice, status: "paid", invoice: "#INV-2024-012" },
    { id: 2, date: "Nov 15, 2024", amount: proMonthlyPrice, status: "paid", invoice: "#INV-2024-011" },
    { id: 3, date: "Oct 15, 2024", amount: proMonthlyPrice, status: "paid", invoice: "#INV-2024-010" },
    { id: 4, date: "Sep 15, 2024", amount: proMonthlyPrice, status: "paid", invoice: "#INV-2024-009" },
  ];
  const currentPlanFeatures = getFeaturesForTier(t, "pro").slice(0, 5);
  const [selectedPlan, setSelectedPlan] = useState<string>("pro");
  const [isYearly, setIsYearly] = useState(false);

  // Helper to render compact features for Plus and Pro
  const renderCompactFeatures = (tierKey: "free" | "plus" | "pro") => {
    if (tierKey === "free") {
      // Show all free features
      const freeFeatures = getFeaturesForTier(t, "free");
      return freeFeatures.map((feature) => (
        <li key={feature} className="flex items-center gap-2 text-muted-foreground">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          {feature}
        </li>
      ));
    }

    const previousKey: "free" | "plus" = tierKey === "plus" ? "free" : "plus";
    const previousLabel = tierKey === "plus" ? translatePlanName(t, "free") : translatePlanName(t, "plus");

    const additions = features
      .filter((f) => {
        const currentValue = f[tierKey];
        const prevValue = f[previousKey];

        const currentIncluded = currentValue === true || typeof currentValue === "string";
        const prevIncluded = prevValue === true || typeof prevValue === "string";

        // Not included in this tier
        if (!currentIncluded) return false;

        // Newly available
        if (!prevIncluded) return true;

        // Upgraded value (string -> string change)
        if (typeof currentValue === "string" && typeof prevValue === "string" && currentValue !== prevValue) {
          return true;
        }

        return false;
      })
      .map((f) => {
        const value = f[tierKey];
        if (typeof value === "string")
          return `${translatePricingFeature(t, f.nameKey)} (${formatPricingFeatureValue(t, value, f.nameKey, tierKey)})`;
        return translatePricingFeature(t, f.nameKey);
      });

    return (
      <>
        <li className="flex items-center gap-2 text-muted-foreground font-medium">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          {t("settings:billing.everythingIn", { tier: previousLabel })}
        </li>
        {additions.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            {feature}
          </li>
        ))}
      </>
    );
  };

  return (
    <SettingsLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("settings:billing.title")}</h1>
          <p className="text-muted-foreground mt-1">{t("settings:billing.subtitle")}</p>
        </div>

        {/* Current Plan Card */}
        <Card className="relative overflow-hidden border-primary/30 bg-gradient-to-br from-primary/5 via-background to-primary/10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
          
          <CardHeader className="relative">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
                  <Crown className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-xl">{t("settings:billing.currentPlan")}</CardTitle>
                    <Badge className="bg-primary/20 text-primary border-primary/30 font-semibold">
                      {translatePlanName(t, "pro")}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-sm mt-1">
                    {t("settings:billing.billed", { cycle: t("settings:billing.billingCycleMonthly") })}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-foreground">{formatPlanPriceAmount(currentPlan.price)}</span>
                  <span className="text-muted-foreground">{t("settings:billing.perMo")}</span>
                </div>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="relative space-y-6">
            {/* Billing Cycle Progress */}
            <div className="bg-background/60 backdrop-blur-sm rounded-xl p-4 border border-border/50">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{t("settings:billing.currentBillingPeriod")}</span>
                </div>
                <span className="text-sm font-medium text-foreground">
                  {t("settings:billing.daysLeft", { count: 15 })}
                </span>
              </div>
              <Progress value={50} className="h-2" />
              <p className="text-xs text-muted-foreground mt-2">
                {t("settings:billing.nextBillingDate")}{" "}
                <span className="font-medium text-foreground">{currentPlan.nextBillingDate}</span>
              </p>
            </div>

            {/* Features */}
            <div>
              <p className="text-sm font-medium text-foreground mb-3">{t("settings:billing.planIncludes")}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentPlanFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button variant="outline" className="gap-2">
                <Sparkles className="h-4 w-4" />
                {t("settings:billing.upgradePlan")}
              </Button>
              <Button variant="ghost" className="text-muted-foreground">
                {t("settings:billing.cancelSubscription")}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Plan Comparison */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">{t("settings:billing.availablePlans")}</h2>
            <div className="flex items-center gap-3 bg-muted/50 rounded-full px-4 py-2">
              <Label htmlFor="billing-toggle" className={`text-sm ${!isYearly ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                {t("settings:billing.monthly")}
              </Label>
              <Switch
                id="billing-toggle"
                checked={isYearly}
                onCheckedChange={setIsYearly}
              />
              <Label htmlFor="billing-toggle" className={`text-sm ${isYearly ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                {t("settings:billing.yearly")}
              </Label>
              {isYearly && (
                <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/20 text-xs">
                  {t("settings:billing.save20")}
                </Badge>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plans.map((plan) => {
              const priceDisplay = getPrice(t, plan.key, isYearly);
              const monthlyEquivalent =
                isYearly && plan.key !== "free"
                  ? Math.round(getPlanPricing(t, plan.key).yearlyPrice / 12)
                  : null;
              
              return (
                <Card 
                  key={plan.key}
                  className={`cursor-pointer transition-all duration-300 relative ${
                    selectedPlan === plan.key 
                      ? 'border-primary ring-2 ring-primary/20' 
                      : 'hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedPlan(plan.key)}
                >
                  {plan.key === "pro" && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground shadow-lg">{t("settings:billing.currentPlanBadge")}</Badge>
                    </div>
                  )}
                  {plan.popular && plan.key !== "pro" && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-amber-500 text-white shadow-lg">{t("settings:billing.mostPopular")}</Badge>
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="text-center mb-4">
                      <h3 className="font-semibold text-foreground">{translatePlanName(t, plan.key)}</h3>
                      <div className="mt-2">
                        <span className="text-3xl font-bold text-foreground">
                          {priceDisplay}
                        </span>
                        {plan.key !== "free" && (
                          <span className="text-muted-foreground">
                            {isYearly ? t("settings:billing.perYear") : t("settings:billing.perMo")}
                          </span>
                        )}
                      </div>
                      {monthlyEquivalent && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {t("settings:billing.perMonthEquivalent", { amount: monthlyEquivalent })}
                        </p>
                      )}
                    </div>
                    <ul className="space-y-2 text-sm">
                      {renderCompactFeatures(plan.key)}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Payment Method */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-muted">
                  <CreditCard className="h-5 w-5 text-foreground" />
                </div>
                <CardTitle className="text-lg">{t("settings:billing.paymentMethod")}</CardTitle>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <Zap className="h-4 w-4" />
                {t("settings:billing.update")}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl border border-border">
              <div className="p-3 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 text-primary-foreground">
                <CreditCard className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">
                  {paymentMethod.brand} •••• {paymentMethod.last4}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t("settings:billing.expires", { date: paymentMethod.expiry })}
                </p>
              </div>
              <Badge variant="outline" className="text-xs">
                <Shield className="h-3 w-3 mr-1" />
                {t("settings:billing.default")}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Billing History */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-muted">
                  <Receipt className="h-5 w-5 text-foreground" />
                </div>
                <CardTitle className="text-lg">{t("settings:billing.billingHistory")}</CardTitle>
              </div>
              <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
                {t("settings:billing.viewAll")}
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {billingHistory.map((item, index) => (
                <div key={item.id}>
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-muted">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">{item.invoice}</p>
                        <p className="text-xs text-muted-foreground">{item.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                        {t("settings:billing.paid")}
                      </Badge>
                      <span className="font-semibold text-foreground">{formatPlanPriceAmount(item.amount)}</span>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  {index < billingHistory.length - 1 && <Separator />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </SettingsLayout>
  );
};

export default Billing;