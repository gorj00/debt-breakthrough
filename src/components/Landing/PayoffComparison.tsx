import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, TrendingDown, AlertTriangle, Clock, DollarSign, Check, X } from "lucide-react";
import financialSuccess from "@/assets/financial-success.jpg";

const PayoffComparison = () => {
  const [activeTab, setActiveTab] = useState("snowball");

  const snowballData = {
    method: "Snowball Method",
    icon: Target,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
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
    color: "text-purple-600", 
    bgColor: "bg-purple-50",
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
      "Higher total cost over time",
      "Psychological burden persists",
      "Missing opportunities for savings"
    ]
  };

  const currentData = activeTab === "snowball" ? snowballData : avalancheData;
  const CurrentIcon = currentData.icon;

  // Calculate monthly budget totals
  const strategicMonthlyTotal = currentData.paymentPlan.reduce((sum, item) => {
    return sum + parseInt(item.payment.replace('$', '').replace(',', ''));
  }, 0);

  const minimumMonthlyTotal = noStrategyData.paymentPlan.reduce((sum, item) => {
    return sum + parseInt(item.payment.replace('$', '').replace(',', ''));
  }, 0);

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Strategic vs. Standard Debt Payment
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Compare the power of strategic debt elimination methods against traditional minimum payment approaches.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Strategic Methods Side */}
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-2">Strategic Debt Elimination</h3>
              <p className="text-muted-foreground">Choose your approach for faster debt freedom</p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="snowball" className="flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Snowball
                </TabsTrigger>
                <TabsTrigger value="avalanche" className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4" />
                  Avalanche
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="space-y-6">
                {/* Method Overview */}
                <Card className="border-2 border-primary/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${currentData.bgColor}`}>
                        <CurrentIcon className={`h-6 w-6 ${currentData.color}`} />
                      </div>
                      {currentData.method}
                    </CardTitle>
                    <p className="text-muted-foreground mt-2">{currentData.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-4 gap-4 mb-6">
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="font-bold text-xl text-foreground">{currentData.totalTime}</div>
                        <div className="text-sm text-muted-foreground">to debt freedom</div>
                      </div>
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <DollarSign className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="font-bold text-xl text-foreground">{currentData.interestSaved}</div>
                        <div className="text-sm text-muted-foreground">interest saved</div>
                      </div>
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <Target className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="font-bold text-xl text-foreground">{currentData.totalDebt}</div>
                        <div className="text-sm text-muted-foreground">total debt</div>
                      </div>
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <Check className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="font-bold text-xl text-foreground">100%</div>
                        <div className="text-sm text-muted-foreground">debt eliminated</div>
                      </div>
                    </div>

                    {/* Payment Plan Table */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-3">Payment Timeline</h4>
                      <div className="overflow-hidden rounded-lg border">
                        <table className="w-full">
                          <thead className="bg-muted">
                            <tr>
                              <th className="text-left p-3 font-medium">Debt</th>
                              <th className="text-left p-3 font-medium">Balance</th>
                              <th className="text-left p-3 font-medium">Payment</th>
                              <th className="text-left p-3 font-medium">Months</th>
                            </tr>
                          </thead>
                          <tbody>
                            {currentData.paymentPlan.map((item, index) => (
                              <tr key={index} className="border-t">
                                <td className="p-3 text-foreground">{item.debt}</td>
                                <td className="p-3 text-muted-foreground">{item.balance}</td>
                                <td className="p-3 font-medium text-primary">{item.payment}</td>
                                <td className="p-3 text-foreground">{item.months}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Monthly Budget Highlight */}
                    <div className="mb-6 p-6 bg-primary/10 rounded-lg border-2 border-primary/30">
                      <h4 className="font-semibold text-foreground mb-3 text-center">Monthly Budget Required</h4>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-1">${strategicMonthlyTotal.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">per month to eliminate debt strategically</div>
                      </div>
                    </div>

                    {/* Pros and Cons */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                          <Check className="h-4 w-4 text-primary" />
                          Advantages
                        </h4>
                        <ul className="space-y-2">
                          {currentData.pros.map((pro, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                              {pro}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                          <X className="h-4 w-4 text-muted-foreground" />
                          Considerations
                        </h4>
                        <ul className="space-y-2">
                          {currentData.cons.map((con, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <X className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                              {con}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Financial Success Image */}
            <div className="mt-8">
              <img 
                src={financialSuccess} 
                alt="Financial success and debt elimination progress" 
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* No Strategy Side */}
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-2">Minimum Payment Approach</h3>
              <p className="text-muted-foreground">Traditional debt management without strategy</p>
            </div>

            <Card className="border-2 border-destructive/30 bg-destructive/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-destructive">
                  <div className="p-2 rounded-lg bg-destructive/10">
                    <AlertTriangle className="h-6 w-6 text-destructive" />
                  </div>
                  No Strategic Approach
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-destructive/10 rounded-lg">
                    <Clock className="h-8 w-8 text-destructive mx-auto mb-2" />
                    <div className="font-bold text-xl text-destructive">{noStrategyData.totalTime}</div>
                    <div className="text-sm text-muted-foreground">extended timeline</div>
                  </div>
                  <div className="text-center p-4 bg-destructive/10 rounded-lg">
                    <Target className="h-8 w-8 text-destructive mx-auto mb-2" />
                    <div className="font-bold text-xl text-destructive">{noStrategyData.totalDebt}</div>
                    <div className="text-sm text-muted-foreground">total debt</div>
                  </div>
                  <div className="text-center p-4 bg-destructive/10 rounded-lg">
                    <DollarSign className="h-8 w-8 text-destructive mx-auto mb-2" />
                    <div className="font-bold text-xl text-destructive">{noStrategyData.interestPaid}</div>
                    <div className="text-sm text-muted-foreground">total interest paid</div>
                  </div>
                </div>

                {/* Minimum Payment Plan Table */}
                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-3">Minimum Payment Schedule</h4>
                  <div className="overflow-hidden rounded-lg border border-destructive/20">
                    <table className="w-full">
                      <thead className="bg-destructive/10">
                        <tr>
                          <th className="text-left p-3 font-medium text-destructive">Debt</th>
                          <th className="text-left p-3 font-medium text-destructive">Balance</th>
                          <th className="text-left p-3 font-medium text-destructive">Min Payment</th>
                          <th className="text-left p-3 font-medium text-destructive">Timeline</th>
                        </tr>
                      </thead>
                      <tbody>
                        {noStrategyData.paymentPlan.map((item, index) => (
                          <tr key={index} className="border-t border-destructive/20">
                            <td className="p-3 text-foreground">{item.debt}</td>
                            <td className="p-3 text-muted-foreground">{item.balance}</td>
                            <td className="p-3 font-medium text-destructive">{item.payment}</td>
                            <td className="p-3 text-destructive">{item.months}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-3">Why Minimum Payments Fall Short</h4>
                  <div className="space-y-3">
                    {noStrategyData.issues.map((issue, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-destructive/5 rounded-lg">
                        <AlertTriangle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{issue}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Monthly Budget Highlight */}
                <div className="mb-6 p-6 bg-destructive/10 rounded-lg border-2 border-destructive/30">
                  <h4 className="font-semibold text-foreground mb-3 text-center">Monthly Budget Required</h4>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-destructive mb-1">${minimumMonthlyTotal.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">per month for minimum payments only</div>
                  </div>
                </div>

                <div className="bg-destructive/10 p-6 rounded-lg">
                  <h4 className="font-semibold text-destructive mb-3">The Hidden Costs</h4>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-destructive mb-1">2x longer</div>
                      <div className="text-xs text-muted-foreground">compared to strategic methods</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-destructive mb-1">$4,450+</div>
                      <div className="text-xs text-muted-foreground">extra interest paid</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="text-center p-6 bg-primary/5 rounded-lg border-2 border-primary/20">
              <h4 className="font-semibold text-primary mb-2">Ready to Take Control?</h4>
              <p className="text-sm text-muted-foreground">
                Strategic debt elimination can save you years of payments and thousands in interest.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PayoffComparison;