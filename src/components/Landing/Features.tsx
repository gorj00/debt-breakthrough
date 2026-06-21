import {
  PieChart,
  Target,
  TrendingDown,
  ArrowRight,
  Wallet,
  LineChart,
  PiggyBank,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SplitPane from "@/components/Landing/SplitPane";

const Features = () => {
  const { t } = useTranslation("landing");

  const budgetFeatures = [
    { icon: Wallet, titleKey: "budgeting.features.envelopeTitle", descriptionKey: "budgeting.features.envelopeDescription" },
    { icon: LineChart, titleKey: "budgeting.features.insightsTitle", descriptionKey: "budgeting.features.insightsDescription" },
    { icon: PiggyBank, titleKey: "budgeting.features.goalsTitle", descriptionKey: "budgeting.features.goalsDescription" },
  ];

  const debtFeatures = [
    { icon: Target, titleKey: "features.snowballTitle", descriptionKey: "features.snowballDescription" },
    { icon: TrendingDown, titleKey: "features.avalancheTitle", descriptionKey: "features.avalancheDescription" },
    { icon: PieChart, titleKey: "features.visualTrackingTitle", descriptionKey: "features.visualTrackingDescription" },
  ];

  const FeatureGrid = ({
    items,
    accentClass,
    sectionTitleKey,
    sectionSubtitleKey,
  }: {
    items: typeof budgetFeatures;
    accentClass: string;
    sectionTitleKey: string;
    sectionSubtitleKey: string;
  }) => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground lg:text-2xl">{t(sectionTitleKey)}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t(sectionSubtitleKey)}</p>
      </div>
      <div className="space-y-3">
        {items.map((feature, index) => {
          const IconComponent = feature.icon;
          return (
            <div
              key={index}
              className="group flex gap-4 rounded-xl border border-border/50 bg-card/70 p-4 backdrop-blur-sm transition-all duration-300 hover:border-border hover:shadow-sm"
            >
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${accentClass}`}>
                <IconComponent className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-foreground">{t(feature.titleKey)}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{t(feature.descriptionKey)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      <SplitPane
        id="features"
        bridge="ribbon"
        budgetContent={
          <FeatureGrid
            items={budgetFeatures}
            accentClass="bg-budget-accent/15 text-budget-accent"
            sectionTitleKey="budgeting.features.sectionTitle"
            sectionSubtitleKey="budgeting.features.sectionSubtitleShort"
          />
        }
        debtContent={
          <FeatureGrid
            items={debtFeatures}
            accentClass="bg-primary/15 text-primary"
            sectionTitleKey="features.sectionTitle"
            sectionSubtitleKey="features.sectionSubtitleShort"
          />
        }
      />
      <div className="border-y border-border/60 bg-background py-8">
        <div className="container mx-auto flex flex-col items-center gap-3 px-4 sm:flex-row sm:justify-center">
          <Link to="/features">
            <Button variant="hero" size="lg" className="group">
              {t("features.exploreAll")}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Features;
