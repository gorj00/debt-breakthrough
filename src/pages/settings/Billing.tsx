import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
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

// Mock data
const currentPlan = {
  name: "Pro",
  price: 29,
  billingCycle: "monthly",
  nextBillingDate: "Jan 15, 2025",
  features: [
    "Unlimited debt plans",
    "Advanced analytics",
    "Priority support",
    "Custom payment schedules",
    "Export reports"
  ]
};

const paymentMethod = {
  brand: "Visa",
  last4: "4242",
  expiry: "12/26"
};

const billingHistory = [
  { id: 1, date: "Dec 15, 2024", amount: 29, status: "paid", invoice: "#INV-2024-012" },
  { id: 2, date: "Nov 15, 2024", amount: 29, status: "paid", invoice: "#INV-2024-011" },
  { id: 3, date: "Oct 15, 2024", amount: 29, status: "paid", invoice: "#INV-2024-010" },
  { id: 4, date: "Sep 15, 2024", amount: 29, status: "paid", invoice: "#INV-2024-009" },
];

const Billing = () => {
  const [selectedPlan, setSelectedPlan] = useState<string>("pro");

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
                {currentPlan.features.map((feature, index) => (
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
          <h2 className="text-lg font-semibold text-foreground mb-4">Available Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Free Plan */}
            <Card className={`cursor-pointer transition-all duration-300 ${selectedPlan === 'free' ? 'border-primary ring-2 ring-primary/20' : 'hover:border-primary/50'}`}
              onClick={() => setSelectedPlan('free')}>
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <h3 className="font-semibold text-foreground">Free</h3>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-foreground">$0</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    1 debt plan
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Basic analytics
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Email support
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className={`cursor-pointer transition-all duration-300 relative ${selectedPlan === 'pro' ? 'border-primary ring-2 ring-primary/20' : 'hover:border-primary/50'}`}
              onClick={() => setSelectedPlan('pro')}>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground shadow-lg">Current Plan</Badge>
              </div>
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <h3 className="font-semibold text-foreground">Pro</h3>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-foreground">$29</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Unlimited plans
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Advanced analytics
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Priority support
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Export reports
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Enterprise Plan */}
            <Card className={`cursor-pointer transition-all duration-300 ${selectedPlan === 'enterprise' ? 'border-primary ring-2 ring-primary/20' : 'hover:border-primary/50'}`}
              onClick={() => setSelectedPlan('enterprise')}>
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <h3 className="font-semibold text-foreground">Enterprise</h3>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-foreground">$99</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Everything in Pro
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Team collaboration
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Dedicated support
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Custom integrations
                  </li>
                </ul>
              </CardContent>
            </Card>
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