import { CheckCircle, Plus, BarChart3, Target, Wallet, Tags, PiggyBank } from "lucide-react";
import { useTranslation } from "react-i18next";
import SplitPane from "@/components/Landing/SplitPane";

type TimelineDebt = { name: string; percent: string };

const HowItWorks = () => {
  const { t } = useTranslation("landing");

  const timelineDebts = t("howItWorks.timelineDebts", { returnObjects: true }) as TimelineDebt[];

  const budgetSteps = [
    { step: "01", icon: Wallet, titleKey: "budgeting.howItWorks.step1Title", descriptionKey: "budgeting.howItWorks.step1Description" },
    { step: "02", icon: Tags, titleKey: "budgeting.howItWorks.step2Title", descriptionKey: "budgeting.howItWorks.step2Description" },
    { step: "03", icon: PiggyBank, titleKey: "budgeting.howItWorks.step4Title", descriptionKey: "budgeting.howItWorks.step4Description" },
  ] as const;

  const debtSteps = [
    { step: "01", icon: Plus, titleKey: "howItWorks.step1Title", descriptionKey: "howItWorks.step1Description" },
    { step: "02", icon: Target, titleKey: "howItWorks.step2Title", descriptionKey: "howItWorks.step2Description" },
    { step: "03", icon: CheckCircle, titleKey: "howItWorks.step4Title", descriptionKey: "howItWorks.step4Description" },
  ] as const;

  const StepList = ({
    steps,
    accentClass,
    titleKey,
    subtitleKey,
  }: {
    steps: typeof budgetSteps | typeof debtSteps;
    accentClass: string;
    titleKey: string;
    subtitleKey: string;
  }) => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground lg:text-2xl">{t(titleKey)}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t(subtitleKey)}</p>
      </div>
      <div className="space-y-4">
        {steps.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div key={index} className="flex gap-4">
              <div className="relative flex-shrink-0">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${accentClass}`}>
                  <IconComponent className="h-5 w-5" />
                </div>
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-background bg-muted text-[9px] font-bold text-muted-foreground">
                  {item.step}
                </span>
              </div>
              <div className="min-w-0 flex-1 pt-0.5">
                <h3 className="font-semibold text-foreground">{t(item.titleKey)}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(item.descriptionKey)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <SplitPane
      id="how-it-works"
      bridge="none"
      budgetContent={
        <StepList
          steps={budgetSteps}
          accentClass="bg-budget-accent text-white"
          titleKey="budgeting.howItWorks.title"
          subtitleKey="budgeting.howItWorks.subtitleShort"
        />
      }
      debtContent={
        <div className="space-y-6">
          <StepList
            steps={debtSteps}
            accentClass="bg-gradient-primary text-primary-foreground"
            titleKey="howItWorks.title"
            subtitleKey="howItWorks.subtitleShort"
          />
          <div className="rounded-xl border border-primary/15 bg-card/80 p-4">
            <h4 className="mb-3 text-sm font-semibold text-foreground">{t("howItWorks.timelineTitle")}</h4>
            <div className="space-y-2.5">
              {timelineDebts.slice(0, 3).map((debt, index) => (
                <div key={index}>
                  <div className="mb-1 flex justify-between text-xs sm:text-sm">
                    <span>{debt.name}</span>
                    <span className="font-medium text-primary">{debt.percent}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-gradient-primary" style={{ width: debt.percent.replace(/\s/g, "") }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      }
    />
  );
};

export default HowItWorks;
