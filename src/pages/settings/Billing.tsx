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
import { features, plans, getFeaturesForTier, getPrice } from "@/lib/pricing-data";

// Mock data
const currentPlan = {
  name: "Pro",
  price: plans.find(p => p.key === "pro")?.monthlyPrice || 100,
  billingCycle: "monthly",
  nextBillingDate: "Jan 15, 2025",
};

const paymentMethod = {
  brand: "Visa",
  last4: "4242",
  expiry: "12/26"
};

const billingHistory = [
  { id: 1, date: "Dec 15, 2024", amount: plans.find(p => p.key === "pro")?.monthlyPrice || 100, status: "paid", invoice: "#INV-2024-012" },
  { id: 2, date: "Nov 15, 2024", amount: plans.find(p => p.key === "pro")?.monthlyPrice || 100, status: "paid", invoice: "#INV-2024-011" },
  { id: 3, date: "Oct 15, 2024", amount: plans.find(p => p.key === "pro")?.monthlyPrice || 100, status: "paid", invoice: "#INV-2024-010" },
  { id: 4, date: "Sep 15, 2024", amount: plans.find(p => p.key === "pro")?.monthlyPrice || 100, status: "paid", invoice: "#INV-2024-009" },
];

// Get current plan features from shared data
const getCurrentPlanFeatures = () => {
  return getFeaturesForTier("pro").slice(0, 5); // Show first 5 for current plan card
};

const Billing = () => {
  const [selectedPlan, setSelectedPlan] = useState<string>("pro");
  const [isYearly, setIsYearly] = useState(false);

  // Helper to render compact features for Plus and Pro
  const renderCompactFeatures = (tierKey: "free" | "plus" | "pro") => {
    if (tierKey === "free") {
      // Show all free features
      const freeFeatures = getFeaturesForTier("free");
      return freeFeatures.map((feature) => (
        <li key={feature} className="flex items-center gap-2 text-muted-foreground">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          {feature}
        </li>
      ));
    }

    const previousKey: "free" | "plus" = tierKey === "plus" ? "free" : "plus";
    const previousLabel = tierKey === "plus" ? "Free" : "Plus";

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
        if (typeof value === "string") return `${f.name} (${value})`;
        return f.name;
      });

    return (
      <>
        <li className="flex items-center gap-2 text-muted-foreground font-medium">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          Everything in {previousLabel}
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
          <h1 className="text-2xl font-bold text-foreground">Billing & Subscription</h1>
          <p className="text-muted-foreground mt-1">Manage your subscription plan and payment methods</p>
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
                    <CardTitle className="text-xl">Current Plan</CardTitle>
                    <Badge className="bg-primary/20 text-primary border-primary/30 font-semibold">
                      {currentPlan.name}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-sm mt-1">
                    Billed {currentPlan.billingCycle}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-foreground">${currentPlan.price}</span>
                  <span className="text-muted-foreground">/mo</span>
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
                  <span className="text-muted-foreground">Current billing period</span>
                </div>
                <span className="text-sm font-medium text-foreground">15 days left</span>
              </div>
              <Progress value={50} className="h-2" />
              <p className="text-xs text-muted-foreground mt-2">
                Next billing date: <span className="font-medium text-foreground">{currentPlan.nextBillingDate}</span>
              </p>
            </div>

            {/* Features */}
            <div>
              <p className="text-sm font-medium text-foreground mb-3">Your plan includes:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {getCurrentPlanFeatures().map((feature, index) => (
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
                Upgrade Plan
              </Button>
              <Button variant="ghost" className="text-muted-foreground">
                Cancel Subscription
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Plan Comparison */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Available Plans</h2>
            <div className="flex items-center gap-3 bg-muted/50 rounded-full px-4 py-2">
              <Label htmlFor="billing-toggle" className={`text-sm ${!isYearly ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                Monthly
              </Label>
              <Switch
                id="billing-toggle"
                checked={isYearly}
                onCheckedChange={setIsYearly}
              />
              <Label htmlFor="billing-toggle" className={`text-sm ${isYearly ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                Yearly
              </Label>
              {isYearly && (
                <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/20 text-xs">
                  Save 20%
                </Badge>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plans.map((plan) => {
              const priceDisplay = getPrice(plan.key, isYearly);
              const monthlyEquivalent = isYearly && plan.key !== "free" 
                ? (plan.yearlyPrice / 12).toFixed(0) 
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
                      <Badge className="bg-primary text-primary-foreground shadow-lg">Current Plan</Badge>
                    </div>
                  )}
                  {plan.popular && plan.key !== "pro" && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-amber-500 text-white shadow-lg">Most Popular</Badge>
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="text-center mb-4">
                      <h3 className="font-semibold text-foreground">{plan.name}</h3>
                      <div className="mt-2">
                        <span className="text-3xl font-bold text-foreground">
                          {priceDisplay}
                        </span>
                        {plan.key !== "free" && (
                          <span className="text-muted-foreground">/{isYearly ? 'year' : 'mo'}</span>
                        )}
                      </div>
                      {monthlyEquivalent && (
                        <p className="text-xs text-muted-foreground mt-1">
                          ${monthlyEquivalent}/month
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
                <CardTitle className="text-lg">Payment Method</CardTitle>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <Zap className="h-4 w-4" />
                Update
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
                  Expires {paymentMethod.expiry}
                </p>
              </div>
              <Badge variant="outline" className="text-xs">
                <Shield className="h-3 w-3 mr-1" />
                Default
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
                <CardTitle className="text-lg">Billing History</CardTitle>
              </div>
              <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
                View All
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
                        {item.status}
                      </Badge>
                      <span className="font-semibold text-foreground">${item.amount}</span>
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