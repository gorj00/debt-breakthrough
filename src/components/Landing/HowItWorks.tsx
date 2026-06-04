import { CheckCircle, Plus, BarChart3, Target } from "lucide-react";
import { useTranslation } from "react-i18next";

type TimelineDebt = { name: string; percent: string };

const HowItWorks = () => {
  const { t } = useTranslation("landing");

  const timelineDebts = t("howItWorks.timelineDebts", { returnObjects: true }) as TimelineDebt[];

  const steps = [
    {
      step: "01",
      icon: Plus,
      titleKey: "howItWorks.step1Title",
      descriptionKey: "howItWorks.step1Description",
      detailsKey: "howItWorks.step1Details",
    },
    {
      step: "02",
      icon: Target,
      titleKey: "howItWorks.step2Title",
      descriptionKey: "howItWorks.step2Description",
      detailsKey: "howItWorks.step2Details",
    },
    {
      step: "03",
      icon: BarChart3,
      titleKey: "howItWorks.step3Title",
      descriptionKey: "howItWorks.step3Description",
      detailsKey: "howItWorks.step3Details",
    },
    {
      step: "04",
      icon: CheckCircle,
      titleKey: "howItWorks.step4Title",
      descriptionKey: "howItWorks.step4Description",
      detailsKey: "howItWorks.step4Details",
    },
  ] as const;

  return (
    <section id="how-it-works" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">{t("howItWorks.title")}</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{t("howItWorks.subtitle")}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="space-y-8">
            {steps.map((item, index) => {
              const IconComponent = item.icon;
              const details = t(item.detailsKey, { returnObjects: true }) as string[];
              return (
                <div key={index} className="flex gap-6 group">
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="h-16 w-16 bg-gradient-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="h-8 w-8 text-primary-foreground" />
                      </div>
                      <div className="absolute -top-2 -right-2 h-8 w-8 bg-accent rounded-full flex items-center justify-center border-2 border-background">
                        <span className="text-xs font-bold text-accent-foreground">{item.step}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 space-y-3">
                    <h3 className="text-2xl font-semibold text-foreground">{t(item.titleKey)}</h3>
                    <p className="text-muted-foreground leading-relaxed">{t(item.descriptionKey)}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="h-1.5 w-1.5 bg-primary rounded-full"></div>
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="relative">
            <div className="bg-card rounded-3xl p-8 shadow-elegant">
              <div className="space-y-6">
                <div className="text-center">
                  <h4 className="text-lg font-semibold text-card-foreground mb-2">{t("howItWorks.timelineTitle")}</h4>
                  <p className="text-muted-foreground text-sm">{t("howItWorks.timelineSubtitle")}</p>
                </div>

                <div className="space-y-4">
                  {timelineDebts.map((debt, index) => {
                    const width = debt.percent.replace(/\s/g, "");
                    return (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-card-foreground">{debt.name}</span>
                          <span className="text-primary">{debt.percent}</span>
                        </div>
                        <div className="h-3 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-primary rounded-full"
                            style={{ width }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-primary-light p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold text-primary">{t("howItWorks.monthsUntilFree")}</div>
                  <div className="text-sm text-primary">{t("howItWorks.untilDebtFree")}</div>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 bg-card p-3 rounded-xl shadow-elegant animate-float">
              <div className="text-xs text-muted-foreground">{t("howItWorks.interestSaved")}</div>
              <div className="text-lg font-bold text-primary">{t("howItWorks.interestSavedAmount")}</div>
            </div>

            <div
              className="absolute -bottom-4 -left-4 bg-card p-3 rounded-xl shadow-elegant animate-float"
              style={{ animationDelay: "1s" }}
            >
              <div className="text-xs text-muted-foreground">{t("howItWorks.timeSaved")}</div>
              <div className="text-lg font-bold text-primary">{t("howItWorks.timeSavedValue")}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
