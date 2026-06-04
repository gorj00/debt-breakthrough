import {
  Calculator,
  PieChart,
  Zap,
  Shield,
  Target,
  TrendingDown,
  Calendar,
  Bell,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Features = () => {
  const { t } = useTranslation("landing");

  const features = [
    {
      icon: Target,
      titleKey: "features.snowballTitle",
      descriptionKey: "features.snowballDescription",
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: TrendingDown,
      titleKey: "features.avalancheTitle",
      descriptionKey: "features.avalancheDescription",
      color: "bg-purple-50 text-purple-600",
    },
    {
      icon: PieChart,
      titleKey: "features.visualTrackingTitle",
      descriptionKey: "features.visualTrackingDescription",
      color: "bg-green-50 text-green-600",
    },
    {
      icon: Calculator,
      titleKey: "features.calculatorTitle",
      descriptionKey: "features.calculatorDescription",
      color: "bg-orange-50 text-orange-600",
    },
    {
      icon: Calendar,
      titleKey: "features.schedulingTitle",
      descriptionKey: "features.schedulingDescription",
      color: "bg-red-50 text-red-600",
    },
    {
      icon: BarChart3,
      titleKey: "features.analyticsTitle",
      descriptionKey: "features.analyticsDescription",
      color: "bg-indigo-50 text-indigo-600",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">{t("features.sectionTitle")}</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{t("features.sectionSubtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group p-6 bg-card rounded-2xl border border-border hover:shadow-elegant transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`inline-flex p-3 rounded-xl ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <IconComponent className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">{t(feature.titleKey)}</h3>
                <p className="text-muted-foreground leading-relaxed">{t(feature.descriptionKey)}</p>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center mt-12">
          <Link to="/features">
            <Button variant="hero" size="lg" className="group text-lg">
              {t("features.exploreAll")}
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="mt-16 bg-gradient-primary rounded-3xl p-8 lg:p-12 text-center">
          <div className="max-w-4xl mx-auto">
            <Zap className="h-16 w-16 text-primary-foreground mx-auto mb-6" />
            <h3 className="text-3xl font-bold text-primary-foreground mb-4">{t("features.automationTitle")}</h3>
            <p className="text-xl text-primary-foreground/90 mb-8">{t("features.automationSubtitle")}</p>
            <div className="grid md:grid-cols-3 gap-6 text-primary-foreground">
              <div className="flex items-center justify-center gap-3">
                <Bell className="h-6 w-6" />
                <span className="font-medium">{t("features.paymentReminders")}</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Shield className="h-6 w-6" />
                <span className="font-medium">{t("features.securePrivate")}</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Zap className="h-6 w-6" />
                <span className="font-medium">{t("features.realTimeUpdates")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
