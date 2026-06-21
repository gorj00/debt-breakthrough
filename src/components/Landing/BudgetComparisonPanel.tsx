import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Check, TrendingUp, Wallet } from "lucide-react";
import BudgetMockCard from "@/components/Landing/BudgetMockCard";

const BudgetComparisonPanel = () => {
  const { t } = useTranslation("landing");

  const withoutItems = t("budgeting.comparison.withoutItems", { returnObjects: true }) as string[];
  const withItems = t("budgeting.comparison.withItems", { returnObjects: true }) as string[];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground lg:text-3xl">{t("budgeting.comparison.title")}</h2>
        <p className="mt-2 text-muted-foreground">{t("budgeting.comparison.subtitle")}</p>
      </div>

      <div className="grid gap-4">
        <Card className="border-destructive/20 bg-card/90 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base text-destructive">
              <AlertTriangle className="h-5 w-5" />
              {t("budgeting.comparison.withoutTitle")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {withoutItems.map((item, i) => (
              <p key={i} className="text-sm text-muted-foreground">
                • {item}
              </p>
            ))}
            <div className="mt-3 rounded-lg bg-destructive/5 p-3 text-center">
              <div className="text-2xl font-bold text-destructive">{t("budgeting.comparison.withoutStat")}</div>
              <div className="text-xs text-muted-foreground">{t("budgeting.comparison.withoutStatLabel")}</div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-budget-accent/30 bg-card/90 backdrop-blur-sm ring-1 ring-budget-accent/10">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base text-budget-accent">
              <Wallet className="h-5 w-5" />
              {t("budgeting.comparison.withTitle")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {withItems.map((item, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-budget-accent" />
                {item}
              </div>
            ))}
            <div className="mt-3 rounded-lg bg-budget-accent/10 p-3 text-center">
              <div className="flex items-center justify-center gap-2">
                <TrendingUp className="h-5 w-5 text-budget-accent" />
                <span className="text-2xl font-bold text-budget-accent">{t("budgeting.comparison.withStat")}</span>
              </div>
              <div className="text-xs text-muted-foreground">{t("budgeting.comparison.withStatLabel")}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <BudgetMockCard compact />
    </div>
  );
};

export default BudgetComparisonPanel;
