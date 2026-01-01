import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Target, 
  TrendingDown, 
  AlertTriangle, 
  Clock, 
  DollarSign, 
  Check, 
  X, 
  ChevronDown,
  Zap,
  ArrowRight
} from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const PayoffComparison = () => {
  const [activeTab, setActiveTab] = useState("snowball");
  const [isPaymentTableOpen, setIsPaymentTableOpen] = useState(false);
  const [isNoStrategyTableOpen, setIsNoStrategyTableOpen] = useState(false);

  const snowballData = {
    method: "Snowball Method",
    icon: Target,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
    gradientFrom: "from-blue-500",
    gradientTo: "to-indigo-600",
    lightBg: "bg-blue-50/50 dark:bg-blue-950/20",
    borderColor: "border-blue-200/50 dark:border-blue-800/30",
    description: "Pay minimum on all debts, then attack the smallest balance first. This builds momentum through quick wins.",
    totalTime: "24 months",
    totalDebt: "$22,000",
    interestSaved: "$3,450",
    pros: [
      "Quick psychological wins",
      "Builds momentum fast",
      "Great for motivation",
      "Reduces number of payments quickly"
    ],
    cons: [
      "May pay more interest overall",
      "Takes longer than avalanche",
      "Less mathematically optimal"
    ],
    paymentPlan: [
      { debt: "Credit Card 1", balance: "$2,000", payment: "$300", months: 7 },
      { debt: "Personal Loan", balance: "$5,000", payment: "$450", months: 12 },
      { debt: "Car Loan", balance: "$15,000", payment: "$650", months: 24 },
    ]
  };

  const avalancheData = {
    method: "Avalanche Strategy",
    icon: TrendingDown,
    color: "text-purple-600 dark:text-purple-400", 
    bgColor: "bg-purple-50 dark:bg-purple-950/30",
    gradientFrom: "from-purple-500",
    gradientTo: "to-pink-600",
    lightBg: "bg-purple-50/50 dark:bg-purple-950/20",
    borderColor: "border-purple-200/50 dark:border-purple-800/30",
    description: "Pay minimum on all debts, then attack the highest interest rate first. This saves the most money mathematically.",
    totalTime: "22 months",
    totalDebt: "$22,000",
    interestSaved: "$4,200",
    pros: [
      "Saves the most money",
      "Mathematically optimal",
      "Faster debt freedom",
      "Lower total interest paid"
    ],
    cons: [
      "Less immediate satisfaction",
      "Requires more discipline",
      "Slower initial progress feeling"
    ],
    paymentPlan: [
      { debt: "Car Loan (8.5%)", balance: "$15,000", payment: "$700", months: 22 },
      { debt: "Personal Loan (6.2%)", balance: "$5,000", payment: "$400", months: 13 },
      { debt: "Credit Card (4.9%)", balance: "$2,000", payment: "$250", months: 8 },
    ]
  };

  const noStrategyData = {
    totalTime: "45+ months",
    totalDebt: "$22,000",
    interestPaid: "$8,650",
    paymentPlan: [
      { debt: "Credit Card 1", balance: "$2,000", payment: "$50", months: "45+" },
      { debt: "Personal Loan", balance: "$5,000", payment: "$125", months: "45+" },
      { debt: "Car Loan", balance: "$15,000", payment: "$300", months: "45+" },
    ],
    issues: [
      "Paying only minimums extends debt indefinitely",
      "Interest compounds continuously",
      "No clear payoff timeline",
      "Higher total cost over time"
    ]
  };

  const currentData = activeTab === "snowball" ? snowballData : avalancheData;
  const CurrentIcon = currentData.icon;

  const strategicMonthlyTotal = currentData.paymentPlan.reduce((sum, item) => {
    return sum + parseInt(item.payment.replace('$', '').replace(',', ''));
  }, 0);

  const minimumMonthlyTotal = noStrategyData.paymentPlan.reduce((sum, item) => {
    return sum + parseInt(item.payment.replace('$', '').replace(',', ''));
  }, 0);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Bold gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent" />
      
      {/* Decorative elements */}
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm mb-6">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-white">Compare Strategies</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Strategic vs. Standard Debt Payment
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Compare the power of strategic debt elimination methods against traditional minimum payment approaches.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Strategic Methods Side */}
          <div className="space-y-6">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold text-white mb-2">Strategic Debt Elimination</h3>
              <p className="text-white/60">Choose your approach for faster debt freedom</p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-white/10 backdrop-blur-sm p-1 rounded-xl">
                <TabsTrigger 
                  value="snowball" 
                  className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white rounded-lg transition-all"
                >
                  <Target className="h-4 w-4" />
                  Snowball
                </TabsTrigger>
                <TabsTrigger 
                  value="avalanche" 
                  className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-600 data-[state=active]:text-white rounded-lg transition-all"
                >
                  <TrendingDown className="h-4 w-4" />
                  Avalanche
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="space-y-6 mt-6">
                {/* Method Overview Card */}
                <div className="relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${currentData.gradientFrom} ${currentData.gradientTo} rounded-3xl blur-xl opacity-30`} />
                  <Card className="relative bg-white/10 backdrop-blur-md border-white/20 rounded-3xl overflow-hidden">
                    <CardHeader className="pb-4">
                      <CardTitle className="flex items-center gap-4">
                        <div className={`p-3 rounded-2xl bg-gradient-to-br ${currentData.gradientFrom} ${currentData.gradientTo} shadow-lg`}>
                          <CurrentIcon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <span className="text-white text-xl">{currentData.method}</span>
                          <p className="text-white/60 text-sm font-normal mt-1">{currentData.description}</p>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Key Metrics */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                          { icon: Clock, value: currentData.totalTime, label: "to debt freedom" },
                          { icon: DollarSign, value: currentData.interestSaved, label: "interest saved" },
                          { icon: Target, value: currentData.totalDebt, label: "total debt" },
                          { icon: Check, value: "100%", label: "debt eliminated" }
                        ].map((metric, i) => (
                          <div key={i} className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
                            <metric.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                            <div className="font-bold text-lg text-white">{metric.value}</div>
                            <div className="text-xs text-white/50">{metric.label}</div>
                          </div>
                        ))}
                      </div>

                      {/* Expandable Payment Timeline */}
                      <Collapsible open={isPaymentTableOpen} onOpenChange={setIsPaymentTableOpen}>
                        <CollapsibleTrigger className="w-full">
                          <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
                            <div className="flex items-center gap-3">
                              <div className={`p-2 rounded-xl bg-gradient-to-br ${currentData.gradientFrom} ${currentData.gradientTo}`}>
                                <ArrowRight className="h-4 w-4 text-white" />
                              </div>
                              <span className="font-medium text-white">Payment Timeline</span>
                            </div>
                            <ChevronDown className={`h-5 w-5 text-white/60 transition-transform duration-300 ${isPaymentTableOpen ? "rotate-180" : ""}`} />
                          </div>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="mt-4">
                          <div className="overflow-hidden rounded-2xl border border-white/10">
                            <table className="w-full">
                              <thead className="bg-white/5">
                                <tr>
                                  <th className="text-left p-4 font-medium text-white/80">Debt</th>
                                  <th className="text-left p-4 font-medium text-white/80">Balance</th>
                                  <th className="text-left p-4 font-medium text-white/80">Payment</th>
                                  <th className="text-left p-4 font-medium text-white/80">Months</th>
                                </tr>
                              </thead>
                              <tbody>
                                {currentData.paymentPlan.map((item, index) => (
                                  <tr key={index} className="border-t border-white/10">
                                    <td className="p-4 text-white">{item.debt}</td>
                                    <td className="p-4 text-white/60">{item.balance}</td>
                                    <td className="p-4 font-medium text-primary">{item.payment}</td>
                                    <td className="p-4 text-white">{item.months}</td>
                                  </tr>
                                ))}
                              </tbody>
                              <tfoot className="bg-white/5 border-t border-white/10">
                                <tr>
                                  <td className="p-4 font-semibold text-white" colSpan={2}>Monthly Budget Total</td>
                                  <td className="p-4 font-bold text-primary text-lg">${strategicMonthlyTotal.toLocaleString()}</td>
                                  <td className="p-4 text-sm text-white/50">per month</td>
                                </tr>
                              </tfoot>
                            </table>
                          </div>
                        </CollapsibleContent>
                      </Collapsible>

                      {/* Pros and Cons - Highlighted */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-5 bg-primary/10 rounded-2xl border border-primary/20">
                          <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                            <div className="p-1.5 rounded-lg bg-primary/20">
                              <Check className="h-4 w-4 text-primary" />
                            </div>
                            Advantages
                          </h4>
                          <ul className="space-y-3">
                            {currentData.pros.map((pro, index) => (
                              <li key={index} className="flex items-start gap-3 text-sm text-white/80">
                                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                {pro}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="p-5 bg-white/5 rounded-2xl border border-white/10">
                          <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                            <div className="p-1.5 rounded-lg bg-white/10">
                              <X className="h-4 w-4 text-white/60" />
                            </div>
                            Considerations
                          </h4>
                          <ul className="space-y-3">
                            {currentData.cons.map((con, index) => (
                              <li key={index} className="flex items-start gap-3 text-sm text-white/60">
                                <X className="h-4 w-4 text-white/40 mt-0.5 flex-shrink-0" />
                                {con}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* No Strategy Side */}
          <div className="space-y-6">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold text-white mb-2">Minimum Payment Approach</h3>
              <p className="text-white/60">Traditional debt management without strategy</p>
            </div>

            <div className="relative mt-[76px]">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-rose-600 rounded-3xl blur-xl opacity-20" />
              <Card className="relative bg-white/10 backdrop-blur-md border-red-500/30 rounded-3xl overflow-hidden">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-4">
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 shadow-lg">
                      <AlertTriangle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <span className="text-white text-xl">No Strategic Approach</span>
                      <p className="text-white/60 text-sm font-normal mt-1">The costly path of minimum payments only</p>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Warning Metrics */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { icon: Clock, value: noStrategyData.totalTime, label: "extended timeline" },
                      { icon: Target, value: noStrategyData.totalDebt, label: "total debt" },
                      { icon: DollarSign, value: noStrategyData.interestPaid, label: "interest paid" }
                    ].map((metric, i) => (
                      <div key={i} className="text-center p-4 bg-red-500/10 rounded-2xl border border-red-500/20">
                        <metric.icon className="h-6 w-6 text-red-400 mx-auto mb-2" />
                        <div className="font-bold text-lg text-red-400">{metric.value}</div>
                        <div className="text-xs text-white/50">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Expandable Payment Table */}
                  <Collapsible open={isNoStrategyTableOpen} onOpenChange={setIsNoStrategyTableOpen}>
                    <CollapsibleTrigger className="w-full">
                      <div className="flex items-center justify-between p-4 bg-red-500/10 rounded-2xl border border-red-500/20 hover:bg-red-500/15 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-xl bg-gradient-to-br from-red-500 to-rose-600">
                            <ArrowRight className="h-4 w-4 text-white" />
                          </div>
                          <span className="font-medium text-white">Minimum Payment Schedule</span>
                        </div>
                        <ChevronDown className={`h-5 w-5 text-white/60 transition-transform duration-300 ${isNoStrategyTableOpen ? "rotate-180" : ""}`} />
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-4">
                      <div className="overflow-hidden rounded-2xl border border-red-500/20">
                        <table className="w-full">
                          <thead className="bg-red-500/10">
                            <tr>
                              <th className="text-left p-4 font-medium text-red-300">Debt</th>
                              <th className="text-left p-4 font-medium text-red-300">Balance</th>
                              <th className="text-left p-4 font-medium text-red-300">Min Payment</th>
                              <th className="text-left p-4 font-medium text-red-300">Timeline</th>
                            </tr>
                          </thead>
                          <tbody>
                            {noStrategyData.paymentPlan.map((item, index) => (
                              <tr key={index} className="border-t border-red-500/20">
                                <td className="p-4 text-white">{item.debt}</td>
                                <td className="p-4 text-white/60">{item.balance}</td>
                                <td className="p-4 font-medium text-red-400">{item.payment}</td>
                                <td className="p-4 text-red-400">{item.months}</td>
                              </tr>
                            ))}
                          </tbody>
                          <tfoot className="bg-red-500/10 border-t border-red-500/20">
                            <tr>
                              <td className="p-4 font-semibold text-white" colSpan={2}>Monthly Budget Total</td>
                              <td className="p-4 font-bold text-red-400 text-lg">${minimumMonthlyTotal.toLocaleString()}</td>
                              <td className="p-4 text-sm text-white/50">per month</td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>

                  {/* Issues List */}
                  <div className="p-5 bg-red-500/10 rounded-2xl border border-red-500/20">
                    <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-red-500/20">
                        <AlertTriangle className="h-4 w-4 text-red-400" />
                      </div>
                      Why Minimum Payments Fall Short
                    </h4>
                    <div className="space-y-3">
                      {noStrategyData.issues.map((issue, index) => (
                        <div key={index} className="flex items-start gap-3 text-sm text-white/70">
                          <X className="h-4 w-4 text-red-400 mt-0.5 flex-shrink-0" />
                          {issue}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hidden Costs */}
                  <div className="p-6 bg-gradient-to-r from-red-500/20 to-rose-500/20 rounded-2xl border border-red-500/30">
                    <h4 className="font-semibold text-red-300 mb-4 text-center">The Hidden Costs</h4>
                    <div className="grid grid-cols-2 gap-6 text-center">
                      <div>
                        <div className="text-3xl font-bold text-red-400 mb-1">2x longer</div>
                        <div className="text-xs text-white/50">compared to strategic methods</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-red-400 mb-1">$4,450+</div>
                        <div className="text-xs text-white/50">extra interest paid</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PayoffComparison;
