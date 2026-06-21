import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, TrendingDown, AlertTriangle, Clock, DollarSign, Check, X } from "lucide-react";
import SplitPane from "@/components/Landing/SplitPane";
import BudgetComparisonPanel from "@/components/Landing/BudgetComparisonPanel";

const PayoffComparison = () => {
  const { t, i18n } = useTranslation(["landing", "common"]);
  const [activeTab, setActiveTab] = useState("snowball");
  const numberLocale = i18n.language === "cs" ? "cs-CZ" : "en-US";

  type DemoDebt = { name: string; balance: string; payment: string; months: string };
  const snowballDemo = t("payoffComparison.snowball", { returnObjects: true }) as {
    description: string;
    pros: string[];
    cons: string[];
    debts: DemoDebt[];
  };
  const avalancheDemo = t("payoffComparison.avalanche", { returnObjects: true }) as {
    description: string;
    pros: string[];
    cons: string[];
    debts: DemoDebt[];
  };
  const minimumDemo = t("payoffComparison.minimum", { returnObjects: true }) as {
    issues: string[];
    debts: DemoDebt[];
  };

  const snowballData = {
    method: t("payoffComparison.snowballMethod"),
    icon: Target,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    description: snowballDemo.description,
    totalTime: "24 months",
    totalDebt: "$22,000",
    interestSaved: "$3,450",
    pros: snowballDemo.pros,
    cons: snowballDemo.cons,
    paymentPlan: snowballDemo.debts.map((d) => ({
      debt: d.name,
      balance: d.balance,
      payment: d.payment,
      months: d.months,
    })),
  };

  const avalancheData = {
    method: t("payoffComparison.avalancheStrategy"),
    icon: TrendingDown,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    description: avalancheDemo.description,
    totalTime: "22 months",
    totalDebt: "$22,000",
    interestSaved: "$4,200",
    pros: avalancheDemo.pros,
    cons: avalancheDemo.cons,
    paymentPlan: avalancheDemo.debts.map((d) => ({
      debt: d.name,
      balance: d.balance,
      payment: d.payment,
      months: d.months,
    })),
  };

  const noStrategyData = {
    totalTime: "45+ months",
    totalDebt: "$22,000",
    interestPaid: "$8,650",
    paymentPlan: minimumDemo.debts.map((d) => ({
      debt: d.name,
      balance: d.balance,
      payment: d.payment,
      months: d.months,
    })),
    issues: minimumDemo.issues,
  };

  const currentData = activeTab === "snowball" ? snowballData : avalancheData;
  const CurrentIcon = currentData.icon;

  const strategicMonthlyTotal = currentData.paymentPlan.reduce((sum, item) => {
    return sum + parseInt(item.payment.replace("$", "").replace(",", ""));
  }, 0);

  const minimumMonthlyTotal = noStrategyData.paymentPlan.reduce((sum, item) => {
    return sum + parseInt(item.payment.replace("$", "").replace(",", ""));
  }, 0);

  return (
    <SplitPane
      bridge="none"
      minHeight="min-h-0"
      budgetContent={<BudgetComparisonPanel />}
      debtContent={
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground lg:text-3xl">{t("payoffComparison.title")}</h2>
            <p className="mt-2 text-muted-foreground">{t("payoffComparison.subtitle")}</p>
          </div>

          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-2">{t("payoffComparison.strategicTitle")}</h3>
              <p className="text-muted-foreground">{t("payoffComparison.strategicSubtitle")}</p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="snowball" className="flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  {t("common:strategy.snowball")}
                </TabsTrigger>
                <TabsTrigger value="avalanche" className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4" />
                  {t("common:strategy.avalanche")}
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="space-y-6">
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
                        <div className="text-sm text-muted-foreground">{t("payoffComparison.toDebtFreedom")}</div>
                      </div>
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <DollarSign className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="font-bold text-xl text-foreground">{currentData.interestSaved}</div>
                        <div className="text-sm text-muted-foreground">{t("payoffComparison.interestSaved")}</div>
                      </div>
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <Target className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="font-bold text-xl text-foreground">{currentData.totalDebt}</div>
                        <div className="text-sm text-muted-foreground">{t("payoffComparison.totalDebt")}</div>
                      </div>
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <Check className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="font-bold text-xl text-foreground">100%</div>
                        <div className="text-sm text-muted-foreground">{t("payoffComparison.debtEliminated")}</div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-3">{t("payoffComparison.paymentTimeline")}</h4>
                      <div className="overflow-hidden rounded-lg border">
                        <table className="w-full">
                          <thead className="bg-muted">
                            <tr>
                              <th className="text-left p-3 font-medium">{t("payoffComparison.tableDebt")}</th>
                              <th className="text-left p-3 font-medium">{t("payoffComparison.tableBalance")}</th>
                              <th className="text-left p-3 font-medium">{t("common:table.payment")}</th>
                              <th className="text-left p-3 font-medium">{t("payoffComparison.tableMonths")}</th>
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
                          <tfoot className="bg-white border-t">
                            <tr>
                              <td className="p-3 font-semibold text-foreground" colSpan={2}>
                                {t("payoffComparison.monthlyBudgetTotal")}
                              </td>
                              <td className="p-3 font-bold text-primary text-lg">
                                ${strategicMonthlyTotal.toLocaleString(numberLocale)}
                              </td>
                              <td className="p-3 text-sm text-muted-foreground">{t("payoffComparison.perMonth")}</td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                          <Check className="h-4 w-4 text-primary" />
                          {t("payoffComparison.advantages")}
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
                          {t("payoffComparison.considerations")}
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
          </div>

          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-2">{t("payoffComparison.minimumApproachTitle")}</h3>
              <p className="text-muted-foreground">{t("payoffComparison.minimumApproachSubtitle")}</p>
            </div>

            <Card className="border-2" style={{ borderColor: "hsl(0deg 84.2% 60.2% / 20%)" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-destructive">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: "hsl(0deg 84.2% 60.2% / 4%)" }}>
                    <AlertTriangle className="h-6 w-6 text-destructive" />
                  </div>
                  {t("payoffComparison.noStrategicApproach")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 rounded-lg" style={{ backgroundColor: "hsl(0deg 84.2% 60.2% / 4%)" }}>
                    <Clock className="h-8 w-8 text-destructive mx-auto mb-2" />
                    <div className="font-bold text-xl text-destructive">{noStrategyData.totalTime}</div>
                    <div className="text-sm text-muted-foreground">{t("payoffComparison.extendedTimeline")}</div>
                  </div>
                  <div className="text-center p-4 rounded-lg" style={{ backgroundColor: "hsl(0deg 84.2% 60.2% / 4%)" }}>
                    <Target className="h-8 w-8 text-destructive mx-auto mb-2" />
                    <div className="font-bold text-xl text-destructive">{noStrategyData.totalDebt}</div>
                    <div className="text-sm text-muted-foreground">{t("payoffComparison.totalDebt")}</div>
                  </div>
                  <div className="text-center p-4 rounded-lg" style={{ backgroundColor: "hsl(0deg 84.2% 60.2% / 4%)" }}>
                    <DollarSign className="h-8 w-8 text-destructive mx-auto mb-2" />
                    <div className="font-bold text-xl text-destructive">{noStrategyData.interestPaid}</div>
                    <div className="text-sm text-muted-foreground">{t("payoffComparison.totalInterestPaid")}</div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-3">{t("payoffComparison.minimumPaymentSchedule")}</h4>
                  <div
                    className="overflow-hidden rounded-lg border"
                    style={{ borderColor: "hsl(0deg 84.2% 60.2% / 20%)" }}
                  >
                    <table className="w-full">
                      <thead style={{ backgroundColor: "hsl(0deg 84.2% 60.2% / 4%)" }}>
                        <tr>
                          <th className="text-left p-3 font-medium text-destructive">{t("payoffComparison.tableDebt")}</th>
                          <th className="text-left p-3 font-medium text-destructive">{t("payoffComparison.tableBalance")}</th>
                          <th className="text-left p-3 font-medium text-destructive">{t("payoffComparison.minPayment")}</th>
                          <th className="text-left p-3 font-medium text-destructive">{t("payoffComparison.timeline")}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {noStrategyData.paymentPlan.map((item, index) => (
                          <tr
                            key={index}
                            className="border-t"
                            style={{ borderColor: "hsl(0deg 84.2% 60.2% / 20%)" }}
                          >
                            <td className="p-3 text-foreground">{item.debt}</td>
                            <td className="p-3 text-muted-foreground">{item.balance}</td>
                            <td className="p-3 font-medium text-destructive">{item.payment}</td>
                            <td className="p-3 text-destructive">{item.months}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-white border-t" style={{ borderColor: "hsl(0deg 84.2% 60.2% / 20%)" }}>
                        <tr>
                          <td className="p-3 font-semibold text-foreground" colSpan={2}>
                            {t("payoffComparison.monthlyBudgetTotal")}
                          </td>
                          <td className="p-3 font-bold text-destructive text-lg">
                            ${minimumMonthlyTotal.toLocaleString(numberLocale)}
                          </td>
                          <td className="p-3 text-sm text-muted-foreground">{t("payoffComparison.perMonth")}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-3">{t("payoffComparison.whyMinimumsFallShort")}</h4>
                  <div className="space-y-3">
                    {noStrategyData.issues.map((issue, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-3 rounded-lg"
                        style={{ backgroundColor: "hsl(0deg 84.2% 60.2% / 4%)" }}
                      >
                        <AlertTriangle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{issue}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-lg" style={{ backgroundColor: "hsl(0deg 84.2% 60.2% / 4%)" }}>
                  <h4 className="font-semibold text-destructive mb-3">{t("payoffComparison.hiddenCosts")}</h4>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-destructive mb-1">{t("payoffComparison.twoTimesLonger")}</div>
                      <div className="text-xs text-muted-foreground">{t("payoffComparison.comparedToStrategic")}</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-destructive mb-1">$4,450+</div>
                      <div className="text-xs text-muted-foreground">{t("payoffComparison.extraInterestPaid")}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      }
    />
  );
};

export default PayoffComparison;
