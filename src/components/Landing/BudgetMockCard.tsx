import { Progress } from "@/components/ui/progress";
import { useTranslation } from "react-i18next";

type BudgetCategory = { name: string; spent: string; budget: string; percent: number };

const BudgetMockCard = ({ compact = false }: { compact?: boolean }) => {
  const { t } = useTranslation("landing");
  const categories = t("budgeting.mock.categories", { returnObjects: true }) as BudgetCategory[];

  return (
    <div
      className={`rounded-2xl border border-budget-accent/20 bg-card/90 shadow-elegant backdrop-blur-sm ${
        compact ? "p-4" : "p-6"
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {t("budgeting.mock.monthLabel")}
          </p>
          <p className={`font-bold text-foreground ${compact ? "text-lg" : "text-2xl"}`}>
            {t("budgeting.mock.remaining")}
          </p>
          <p className="text-xs text-muted-foreground">{t("budgeting.mock.remainingHint")}</p>
        </div>
        <div className="rounded-xl bg-budget-accent/10 px-3 py-2 text-right">
          <p className="text-xs text-muted-foreground">{t("budgeting.mock.onTrack")}</p>
          <p className="text-sm font-bold text-budget-accent">{t("budgeting.mock.onTrackValue")}</p>
        </div>
      </div>
      <div className="space-y-3">
        {categories.map((cat) => (
          <div key={cat.name}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-medium text-foreground">{cat.name}</span>
              <span className="text-muted-foreground">
                {cat.spent} / {cat.budget}
              </span>
            </div>
            <Progress value={cat.percent} className="h-2 [&>div]:bg-budget-accent" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BudgetMockCard;
