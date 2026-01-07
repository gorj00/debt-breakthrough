import {
  Target,
  TrendingDown,
  Sparkles,
  Calendar,
  Bell,
  Mail,
  MessageSquare,
  Table2,
  Headphones,
  Settings2,
  ArrowRight,
  CheckCircle2,
  Zap,
  Brain,
  LineChart,
  Shield,
  Clock,
  Users,
  Smartphone,
  ChevronDown,
  Info,
  ListOrdered,
  DollarSign,
  Percent,
  ArrowDownUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Header from "@/components/Landing/Header";
import Footer from "@/components/Landing/Footer";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";
// Snowball Section Component with Expandable Algorithm Explanation
const SnowballSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <section className="py-24 bg-gradient-to-br from-blue-50/80 to-indigo-50/50 dark:from-blue-950/20 dark:to-indigo-950/10 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-200/30 dark:bg-blue-800/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-6">
              <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Strategy #1</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Snowball Strategy</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Build unstoppable momentum by tackling your smallest debts first. Watch each victory fuel your motivation
              as you roll payments into larger debts, creating an avalanche of progress.
            </p>
            <div className="space-y-4 mb-8">
              {[
                "Quick wins boost psychological motivation",
                "Simple to understand and execute",
                "Perfect for staying motivated long-term",
                "Reduces number of debts faster",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>

            {/* Expandable Algorithm Explanation */}
            <Collapsible open={isOpen} onOpenChange={setIsOpen}>
              <CollapsibleTrigger className="w-full">
                <div className="flex items-center justify-between p-4 bg-blue-100/50 dark:bg-blue-900/20 rounded-xl border border-blue-200/50 dark:border-blue-800/30 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <span className="font-medium text-blue-800 dark:text-blue-300">How the Snowball Works</span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-blue-600 dark:text-blue-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-4">
                <div className="p-6 bg-card border border-border rounded-2xl shadow-sm space-y-6">
                  {/* Step 1: Sorting */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                        <ArrowDownUp className="h-4 w-4 text-blue-600" />
                        Sort by Balance (Smallest First)
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        All your debts are automatically sorted from <strong>smallest balance to largest</strong>,
                        regardless of interest rate. This creates your payoff order.
                      </p>
                      <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-2">Example sorting:</p>
                        <div className="space-y-1.5 font-mono text-sm">
                          <div className="flex justify-between text-foreground">
                            <span>1. Store Card</span>
                            <span className="text-blue-600 font-semibold">$450</span>
                          </div>
                          <div className="flex justify-between text-foreground">
                            <span>2. Medical Bill</span>
                            <span className="text-blue-600 font-semibold">$1,200</span>
                          </div>
                          <div className="flex justify-between text-foreground">
                            <span>3. Credit Card</span>
                            <span className="text-blue-600 font-semibold">$3,800</span>
                          </div>
                          <div className="flex justify-between text-foreground">
                            <span>4. Car Loan</span>
                            <span className="text-blue-600 font-semibold">$12,000</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Payment Focus */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-blue-600" />
                        Focus Extra Payments on #1
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        Pay minimum payments on all debts, but direct any{" "}
                        <strong>extra money toward the smallest debt</strong>. This accelerates its payoff dramatically.
                      </p>
                    </div>
                  </div>

                  {/* Step 3: The Snowball Effect */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                        <Zap className="h-4 w-4 text-blue-600" />
                        The Snowball Effect
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        When the smallest debt is paid off, take <strong>its entire payment amount</strong> and add it
                        to the next debt's minimum payment. Your payment power grows like a snowball rolling downhill!
                      </p>
                      <div className="mt-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 rounded-xl border border-blue-200/50 dark:border-blue-800/30">
                        <p className="text-sm text-blue-800 dark:text-blue-200 font-medium mb-2">
                          Example Snowball Growth:
                        </p>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                            <span className="text-foreground">
                              Debt 1: $150/mo → <span className="text-green-600 font-medium">PAID OFF!</span>
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                            <span className="text-foreground">
                              Debt 2: $75 min + $150 = <span className="text-blue-600 font-semibold">$225/mo</span>
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-blue-600"></div>
                            <span className="text-foreground">
                              Debt 3: $100 min + $225 = <span className="text-blue-600 font-semibold">$325/mo</span>
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-indigo-600"></div>
                            <span className="text-foreground">
                              Debt 4: $200 min + $325 = <span className="text-blue-600 font-semibold">$525/mo</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* What You'll See in the App */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                      4
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                        <LineChart className="h-4 w-4 text-blue-600" />
                        What You'll See in the App
                      </h4>
                      <ul className="text-muted-foreground text-sm leading-relaxed space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Your debts automatically ordered by balance in the payment schedule</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Month-by-month amortization showing exact payment breakdowns</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Visual progress bars celebrating each debt elimination</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>Projected payoff dates that update as you make progress</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Trade-off Note */}
                  <div className="p-4 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200/50 dark:border-amber-800/30">
                    <p className="text-sm text-amber-800 dark:text-amber-200">
                      <strong>Note:</strong> The Snowball method may cost slightly more in total interest compared to
                      Avalanche, but research shows people are more likely to stick with it due to the psychological
                      wins from quick debt eliminations.
                    </p>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-3xl blur-2xl opacity-20 scale-105" />
              <div className="relative bg-card border border-border rounded-3xl p-8 shadow-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                    <Target className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Debt Snowball</h3>
                    <p className="text-sm text-muted-foreground">Active Strategy</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    {
                      name: "Credit Card A",
                      amount: "$500",
                      progress: 95,
                    },
                    {
                      name: "Medical Bill",
                      amount: "$1,200",
                      progress: 60,
                    },
                    {
                      name: "Personal Loan",
                      amount: "$5,000",
                      progress: 25,
                    },
                    {
                      name: "Car Loan",
                      amount: "$12,000",
                      progress: 10,
                    },
                  ].map((debt, i) => (
                    <div key={i} className="p-4 bg-muted/50 rounded-xl">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-foreground text-sm">{debt.name}</span>
                        <span className="text-sm text-muted-foreground">{debt.amount}</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                          style={{
                            width: `${debt.progress}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Avalanche Section Component with Expandable Algorithm Explanation
const AvalancheSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <section className="py-24 bg-gradient-to-br from-purple-50/80 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/10 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-200/30 dark:bg-purple-800/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl blur-2xl opacity-20 scale-105" />
              <div className="relative bg-card border border-border rounded-3xl p-8 shadow-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
                    <TrendingDown className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Interest Saved</h3>
                    <p className="text-sm text-muted-foreground">Avalanche Method</p>
                  </div>
                </div>
                <div className="text-center py-8">
                  <div className="text-6xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                    $4,250
                  </div>
                  <p className="text-muted-foreground">Total interest saved</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/50 rounded-xl text-center">
                    <div className="text-2xl font-bold text-foreground">24.9%</div>
                    <p className="text-xs text-muted-foreground">Highest APR tackled first</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-xl text-center">
                    <div className="text-2xl font-bold text-foreground">18 mo</div>
                    <p className="text-xs text-muted-foreground">Time to debt-free</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-100 dark:bg-purple-900/30 mb-6">
              <TrendingDown className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-medium text-purple-700 dark:text-purple-300">Strategy #2</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Avalanche Strategy</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Maximize your savings by attacking high-interest debt first. This mathematically optimal approach
              minimizes the total interest you'll pay over time.
            </p>
            <div className="space-y-4 mb-8">
              {[
                "Minimizes total interest paid",
                "Mathematically optimal approach",
                "Fastest path to zero debt",
                "Ideal for analytical minds",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>

            {/* Expandable Algorithm Explanation */}
            <Collapsible open={isOpen} onOpenChange={setIsOpen}>
              <CollapsibleTrigger className="w-full">
                <div className="flex items-center justify-between p-4 bg-purple-100/50 dark:bg-purple-900/20 rounded-xl border border-purple-200/50 dark:border-purple-800/30 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <Info className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    <span className="font-medium text-purple-800 dark:text-purple-300">How the Avalanche Works</span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-purple-600 dark:text-purple-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-4">
                <div className="p-6 bg-card border border-border rounded-2xl shadow-sm space-y-6">
                  {/* Step 1: Sorting */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                        <Percent className="h-4 w-4 text-purple-600" />
                        Sort by Interest Rate (Highest First)
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        All your debts are automatically sorted from <strong>highest APR to lowest</strong>, regardless
                        of balance. This ensures you eliminate the most expensive debt first.
                      </p>
                      <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-2">Example sorting:</p>
                        <div className="space-y-1.5 font-mono text-sm">
                          <div className="flex justify-between text-foreground">
                            <span>1. Store Card ($450)</span>
                            <span className="text-purple-600 font-semibold">24.99% APR</span>
                          </div>
                          <div className="flex justify-between text-foreground">
                            <span>2. Credit Card ($3,800)</span>
                            <span className="text-purple-600 font-semibold">19.99% APR</span>
                          </div>
                          <div className="flex justify-between text-foreground">
                            <span>3. Personal Loan ($8,000)</span>
                            <span className="text-purple-600 font-semibold">12.5% APR</span>
                          </div>
                          <div className="flex justify-between text-foreground">
                            <span>4. Car Loan ($12,000)</span>
                            <span className="text-purple-600 font-semibold">5.9% APR</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Payment Focus */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-purple-600" />
                        Attack the Highest Interest First
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        Pay minimum payments on all debts, but throw every extra dollar at the{" "}
                        <strong>highest interest rate debt</strong>. This stops the most expensive interest from
                        compounding.
                      </p>
                    </div>
                  </div>

                  {/* Step 3: The Avalanche Effect */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                        <TrendingDown className="h-4 w-4 text-purple-600" />
                        The Avalanche Effect
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        When the highest-interest debt is eliminated, that payment <strong>"avalanches" down</strong> to
                        the next highest rate debt. Your savings compound as you eliminate expensive debts first!
                      </p>
                      <div className="mt-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/50 dark:to-pink-950/50 rounded-xl border border-purple-200/50 dark:border-purple-800/30">
                        <p className="text-sm text-purple-800 dark:text-purple-200 font-medium mb-2">
                          Why This Saves Money:
                        </p>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <p>
                            A $5,000 debt at <strong className="text-purple-600">24.99%</strong> APR costs{" "}
                            <strong className="text-red-600">$1,250/year</strong> in interest
                          </p>
                          <p>
                            A $5,000 debt at <strong className="text-purple-600">5.9%</strong> APR costs{" "}
                            <strong className="text-green-600">$295/year</strong> in interest
                          </p>
                          <p className="pt-2 text-foreground font-medium">
                            By eliminating high-interest debt first, you prevent the most costly interest from
                            accumulating!
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* What You'll See in the App */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold">
                      4
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                        <LineChart className="h-4 w-4 text-purple-600" />
                        What You'll See in the App
                      </h4>
                      <ul className="text-muted-foreground text-sm leading-relaxed space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span>Your debts ordered by interest rate in the payment schedule</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span>Total interest saved comparison vs. minimum payments</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span>Amortization tables showing interest vs. principal each month</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span>Projected savings calculator as you make extra payments</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Trade-off Note */}
                  <div className="p-4 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200/50 dark:border-amber-800/30">
                    <p className="text-sm text-amber-800 dark:text-amber-200">
                      <strong>Note:</strong> The Avalanche method saves the most money mathematically, but the first
                      debt might take longer to pay off (if it has a high balance). This requires patience—consider
                      Snowball if you need quicker motivational wins.
                    </p>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>
      </div>
    </section>
  );
};
const Features = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/15 rounded-full blur-3xl opacity-40" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Powerful Features</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
              Everything You Need to
              <span className="block bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Crush Your Debt
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Discover the complete suite of tools designed to accelerate your journey to financial freedom with
              precision and clarity.
            </p>
            <Link to="/pricing">
              <Button variant="hero" size="lg" className="gap-2">
                Get Started Free
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Snowball Strategy */}
      <SnowballSection />

      {/* Avalanche Strategy */}
      <AvalancheSection />

      {/* AI Dynamic Strategy */}
      <section className="py-24 bg-gradient-to-br from-emerald-50/80 to-teal-50/50 dark:from-emerald-950/20 dark:to-teal-950/10 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-[600px] h-[600px] bg-emerald-200/30 dark:bg-emerald-800/10 rounded-full blur-3xl" />
        <div className="absolute left-1/4 bottom-0 w-[400px] h-[400px] bg-teal-200/20 dark:bg-teal-800/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 mb-6">
                <Brain className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                  AI-Powered strategy #3
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">AI Dynamic Optimization</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                The <strong>benefits of Snowball and Avalanche</strong> without any of their drawbacks! Our advanced
                algorithm analyzes all possible combinations and variations related to both — the debts balances AND
                their rates to find the most optimal repayment path. A personalized AI planner with mathematical
                precision.
              </p>
              <div className="space-y-4">
                {[
                  "Considers all payment variations",
                  "Optimizes for your unique debt profile",
                  "Balances speed and interest savings",
                  "Continuously recalculates as you pay",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-4 bg-emerald-100/50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200/50 dark:border-emerald-800/30">
                <div className="flex items-start gap-3">
                  <Zap className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-emerald-800 dark:text-emerald-300">
                    <strong>How it works:</strong> The algorithm evaluates thousands of payment combinations to
                    determine the absolute best strategy for your specific situation.
                  </p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl blur-2xl opacity-20 scale-105" />
                <div className="relative bg-card border border-border rounded-3xl p-8 shadow-xl">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                        <Brain className="h-6 w-6 text-white" />
                      </div>
                      <span className="font-semibold text-foreground">AI Analysis</span>
                    </div>
                    <div className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium">
                      Optimal
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Combinations analyzed</span>
                      <span className="font-mono text-lg font-bold text-foreground">12,847</span>
                    </div>
                    <div className="h-px bg-border" />
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Optimal strategy found</span>
                      <span className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">Hybrid</span>
                    </div>
                    <div className="h-px bg-border" />
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Additional savings</span>
                      <span className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
                        +$1,340
                      </span>
                    </div>
                  </div>
                  <div className="mt-8 p-4 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-xl">
                    <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                      <LineChart className="h-5 w-5" />
                      <span className="text-sm font-medium">Outperforms standard methods by 15%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calendar Integration */}
      <section className="py-24 bg-gradient-to-br from-orange-50/80 to-amber-50/50 dark:from-orange-950/20 dark:to-amber-950/10 relative overflow-hidden">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-200/30 dark:bg-orange-800/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-amber-500 rounded-3xl blur-2xl opacity-20 scale-105" />
                <div className="relative bg-card border border-border rounded-3xl p-8 shadow-xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg">
                      <Calendar className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">December 2024</h3>
                      <p className="text-sm text-muted-foreground">Payment Schedule</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2">
                    {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                      <div key={i} className="p-2 text-muted-foreground font-medium">
                        {d}
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from(
                      {
                        length: 35,
                      },
                      (_, i) => {
                        const day = i - 6 + 1;
                        const isValid = day > 0 && day <= 31;
                        const isPayment = [5, 15, 28].includes(day);
                        return (
                          <div
                            key={i}
                            className={`p-2 text-center text-sm rounded-lg ${isPayment ? "bg-gradient-to-br from-orange-500 to-amber-500 text-white font-medium" : isValid ? "hover:bg-muted/50 text-foreground cursor-pointer" : "text-muted-foreground/30"}`}
                          >
                            {isValid ? day : ""}
                          </div>
                        );
                      },
                    )}
                  </div>
                  <div className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-orange-500" />
                    <span className="text-sm text-foreground">3 payments scheduled this month</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/30 mb-6">
                <Calendar className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                <span className="text-sm font-medium text-orange-700 dark:text-orange-300">Calendar Sync</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Calendar Integration</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Sync your payment schedule directly with Google Calendar, Apple Calendar, or Outlook. Never miss a due
                date with seamless integration.
              </p>
              <div className="space-y-4">
                {[
                  "One-click calendar sync",
                  "Automatic event updates",
                  "Support for all major calendars",
                  "Smart payment reminders",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center">
                      <CheckCircle2 className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Email & SMS Notifications */}
      <section className="py-24 bg-gradient-to-br from-rose-50/80 to-red-50/50 dark:from-rose-950/20 dark:to-red-950/10 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-200/30 dark:bg-rose-800/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-100 dark:bg-rose-900/30 mb-6">
                <Bell className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                <span className="text-sm font-medium text-rose-700 dark:text-rose-300">Notifications</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Email & SMS Alerts</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Stay on track with timely reminders delivered exactly when you need them. Choose your preferred channel
                and notification frequency.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-card border border-border rounded-xl">
                  <Mail className="h-8 w-8 text-rose-600 dark:text-rose-400 mb-3" />
                  <h4 className="font-semibold text-foreground mb-1">Email Reminders</h4>
                  <p className="text-sm text-muted-foreground">Detailed payment summaries and due date alerts</p>
                </div>
                <div className="p-4 bg-card border border-border rounded-xl">
                  <MessageSquare className="h-8 w-8 text-rose-600 dark:text-rose-400 mb-3" />
                  <h4 className="font-semibold text-foreground mb-1">SMS Notifications</h4>
                  <p className="text-sm text-muted-foreground">Quick text alerts for urgent deadlines</p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  "Customizable reminder timing",
                  "Payment confirmation receipts",
                  "Weekly progress summaries",
                  "Milestone celebrations",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-rose-100 dark:bg-rose-900/50 flex items-center justify-center">
                      <CheckCircle2 className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-rose-400 to-red-500 rounded-3xl blur-2xl opacity-20 scale-105" />
                <div className="relative space-y-4">
                  {/* Email notification mockup */}
                  <div className="bg-card border border-border rounded-2xl p-5 shadow-lg transform hover:scale-[1.02] transition-transform">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-500 to-red-600 flex items-center justify-center flex-shrink-0">
                        <Mail className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-foreground">Payment Reminder</span>
                          <span className="text-xs text-muted-foreground">2 min ago</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Your $250 payment to Credit Card A is due tomorrow. Click to pay now!
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* SMS notification mockup */}
                  <div className="bg-card border border-border rounded-2xl p-5 shadow-lg transform hover:scale-[1.02] transition-transform ml-8">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-500 to-red-600 flex items-center justify-center flex-shrink-0">
                        <Smartphone className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-foreground">SMS Alert</span>
                          <span className="text-xs text-muted-foreground">1 hour ago</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          🎉 Congrats! You've paid off Medical Bill. $1,200 debt eliminated!
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Weekly summary mockup */}
                  <div className="bg-card border border-border rounded-2xl p-5 shadow-lg transform hover:scale-[1.02] transition-transform">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-500 to-red-600 flex items-center justify-center flex-shrink-0">
                        <LineChart className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-foreground">Weekly Summary</span>
                          <span className="text-xs text-muted-foreground">Sunday</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          This week: $750 paid, 2.3% closer to debt-free. Keep it up!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amortization Tables */}
      <section className="py-24 bg-gradient-to-br from-cyan-50/80 to-sky-50/50 dark:from-cyan-950/20 dark:to-sky-950/10 relative overflow-hidden">
        <div className="absolute left-0 bottom-0 w-[500px] h-[500px] bg-cyan-200/30 dark:bg-cyan-800/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-sky-500 rounded-3xl blur-2xl opacity-20 scale-105" />
                <div className="relative bg-card border border-border rounded-3xl p-6 shadow-xl overflow-hidden">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 flex items-center justify-center shadow-lg">
                      <Table2 className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Amortization Schedule</h3>
                      <p className="text-sm text-muted-foreground">Personal Loan • $5,000</p>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="py-3 px-2 text-left text-muted-foreground font-medium">#</th>
                          <th className="py-3 px-2 text-left text-muted-foreground font-medium">Date</th>
                          <th className="py-3 px-2 text-right text-muted-foreground font-medium">Payment</th>
                          <th className="py-3 px-2 text-right text-muted-foreground font-medium">Principal</th>
                          <th className="py-3 px-2 text-right text-muted-foreground font-medium">Interest</th>
                          <th className="py-3 px-2 text-right text-muted-foreground font-medium">Balance</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          {
                            num: 1,
                            date: "Jan 15",
                            payment: 450,
                            principal: 385,
                            interest: 65,
                            balance: 4615,
                          },
                          {
                            num: 2,
                            date: "Feb 15",
                            payment: 450,
                            principal: 390,
                            interest: 60,
                            balance: 4225,
                          },
                          {
                            num: 3,
                            date: "Mar 15",
                            payment: 450,
                            principal: 395,
                            interest: 55,
                            balance: 3830,
                          },
                          {
                            num: 4,
                            date: "Apr 15",
                            payment: 450,
                            principal: 400,
                            interest: 50,
                            balance: 3430,
                          },
                          {
                            num: 5,
                            date: "May 15",
                            payment: 450,
                            principal: 405,
                            interest: 45,
                            balance: 3025,
                          },
                        ].map((row) => (
                          <tr key={row.num} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                            <td className="py-3 px-2 text-foreground">{row.num}</td>
                            <td className="py-3 px-2 text-foreground">{row.date}</td>
                            <td className="py-3 px-2 text-right text-foreground">${row.payment}</td>
                            <td className="py-3 px-2 text-right text-cyan-600 dark:text-cyan-400">${row.principal}</td>
                            <td className="py-3 px-2 text-right text-rose-500">${row.interest}</td>
                            <td className="py-3 px-2 text-right font-medium text-foreground">
                              ${row.balance.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 flex items-center justify-center gap-2 text-muted-foreground text-sm">
                    <span>Showing 5 of 24 months</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-100 dark:bg-cyan-900/30 mb-6">
                <Table2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span className="text-sm font-medium text-cyan-700 dark:text-cyan-300">Detailed View</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Amortization Tables</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                See exactly where every dollar goes and <strong>how much it saves</strong>. Our detailed amortization
                tables break down each payment into principal (pay back what you owe), interest (the cost of it),{" "}
                <strong>saved interest</strong> (compared to minimal payments), and strategy effect giving you complete
                transparency.
              </p>
              <div className="space-y-4">
                {[
                  "Month-by-month payment breakdown",
                  "For individual debts and for merged comprehensive plan",
                  "Principal vs interest visualization",
                  "Running balance, interest, saved interest, and strategy effect tracking",
                  "Export to PDF or print",
                  "Automatically recalculated for new or edited debts, or your budget changes while preserving previous snapshots",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-100 dark:bg-cyan-900/50 flex items-center justify-center">
                      <CheckCircle2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="py-24 bg-gradient-to-br from-violet-50/80 to-fuchsia-50/50 dark:from-violet-950/20 dark:to-fuchsia-950/10 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-[600px] h-[600px] bg-violet-200/30 dark:bg-violet-800/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-100 dark:bg-violet-900/30 mb-6">
                <Headphones className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                <span className="text-sm font-medium text-violet-700 dark:text-violet-300">24/7 Support</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">World-Class Support</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our dedicated support team is here whenever you need help. Get answers fast with live chat,
                comprehensive documentation, or personal consultations.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 bg-card border border-border rounded-xl">
                  <Clock className="h-8 w-8 text-violet-600 dark:text-violet-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">&lt;2min</div>
                  <p className="text-xs text-muted-foreground">Avg. response time</p>
                </div>
                <div className="text-center p-4 bg-card border border-border rounded-xl">
                  <Users className="h-8 w-8 text-violet-600 dark:text-violet-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">98%</div>
                  <p className="text-xs text-muted-foreground">Satisfaction rate</p>
                </div>
                <div className="text-center p-4 bg-card border border-border rounded-xl">
                  <Shield className="h-8 w-8 text-violet-600 dark:text-violet-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">24/7</div>
                  <p className="text-xs text-muted-foreground">Available support</p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  "Live chat with real humans",
                  "Comprehensive help center",
                  "Video tutorials and guides",
                  "Priority support for Pro users",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center">
                      <CheckCircle2 className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-400 to-fuchsia-500 rounded-3xl blur-2xl opacity-20 scale-105" />
                <div className="relative bg-card border border-border rounded-3xl p-8 shadow-xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center shadow-lg">
                      <Headphones className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Live Chat</h3>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <p className="text-sm text-green-600 dark:text-green-400">Online now</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm">👋</span>
                      </div>
                      <div className="bg-muted/50 rounded-2xl rounded-tl-none p-4 max-w-[80%]">
                        <p className="text-sm text-foreground">
                          Hi there! How can I help you with your debt payoff plan today?
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3 justify-end">
                      <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-2xl rounded-tr-none p-4 max-w-[80%]">
                        <p className="text-sm text-white">I need help setting up my avalanche strategy</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm">💡</span>
                      </div>
                      <div className="bg-muted/50 rounded-2xl rounded-tl-none p-4 max-w-[80%]">
                        <p className="text-sm text-foreground">
                          Great choice! Let me walk you through it step by step...
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-2 bg-muted/50 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                    />
                    <Button
                      size="icon"
                      className="rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Solutions */}
      <section className="py-24 bg-gradient-to-br from-slate-900 to-zinc-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-primary/15 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/20 border border-primary/30 mb-6">
              <Settings2 className="h-4 w-4 text-primary-foreground" />
              <span className="text-sm font-medium text-primary-foreground">Enterprise</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Custom Solutions for Your Needs</h2>
            <p className="text-lg text-zinc-400 leading-relaxed">
              Need something tailored? We work with financial advisors, enterprises, and organizations to build custom
              debt management solutions that fit their unique requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "For Financial Advisors",
                description: "White-label solutions, bulk client management, and branded reports for your practice.",
              },
              {
                icon: Shield,
                title: "For Enterprises",
                description:
                  "Employee financial wellness programs with analytics, SSO integration, and dedicated support.",
              },
              {
                icon: Settings2,
                title: "Custom Development",
                description: "Bespoke features, API integrations, and custom workflows built to your specifications.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button variant="hero" size="lg" className="gap-2">
              Contact Sales
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-10">
            Join thousands who have already taken control of their financial future. Start your debt-free journey today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/pricing">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2">
                Get Started Free
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-primary-foreground bg-[#282c34]/[0.68]"
              >
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
export default Features;
