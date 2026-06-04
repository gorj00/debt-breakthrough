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
import { Trans, useTranslation } from "react-i18next";
import { formatDemoMoney, tStringList } from "@/lib/i18nLists";

type DebtExample = { name: string; amount?: string; apr?: string };
type DebtCardItem = { name: string; amount: string };
type CustomSolutionCard = { title: string; description: string };

const transStrong = { strong: <strong /> };

// Snowball Section Component with Expandable Algorithm Explanation
const SnowballSection = () => {
  const { t } = useTranslation("features");
  const [isOpen, setIsOpen] = useState(false);
  const snowballBenefits = tStringList(t, "snowball.benefits");
  const step4Items = tStringList(t, "snowball.step4.items");
  const growthLineCount = tStringList(t, "snowball.step3.growthLines").length;
  const step1Examples = t("snowball.step1.examples", { returnObjects: true }) as DebtExample[];
  const cardDebts = (t("snowball.card.debts", { returnObjects: true }) as DebtCardItem[]) ?? [];
  return (
    <section className="py-24 bg-gradient-to-br from-blue-50/80 to-indigo-50/50 dark:from-blue-950/20 dark:to-indigo-950/10 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-200/30 dark:bg-blue-800/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-6">
              <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300">{t("snowball.badge")}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{t("snowball.title")}</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{t("snowball.intro")}</p>
            <div className="space-y-4 mb-8">
              {snowballBenefits.map((item, i) => (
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
                    <span className="font-medium text-blue-800 dark:text-blue-300">{t("snowball.howItWorks")}</span>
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
                        {t("snowball.step1.title")}
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        <Trans ns="features" i18nKey="snowball.step1.bodyHtml" components={transStrong} />
                      </p>
                      <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-2">{t("snowball.step1.exampleLabel")}</p>
                        <div className="space-y-1.5 font-mono text-sm">
                          {step1Examples.map((row, i) => (
                            <div key={i} className="flex justify-between text-foreground">
                              <span>{row.name}</span>
                              <span className="text-blue-600 font-semibold">{row.amount}</span>
                            </div>
                          ))}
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
                        {t("snowball.step2.title")}
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        <Trans ns="features" i18nKey="snowball.step2.bodyHtml" components={transStrong} />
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
                        {t("snowball.step3.title")}
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        <Trans ns="features" i18nKey="snowball.step3.bodyHtml" components={transStrong} />
                      </p>
                      <div className="mt-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 rounded-xl border border-blue-200/50 dark:border-blue-800/30">
                        <p className="text-sm text-blue-800 dark:text-blue-200 font-medium mb-2">
                          {t("snowball.step3.exampleTitle")}
                        </p>
                        <div className="space-y-2 text-sm">
                          {Array.from({ length: growthLineCount }, (_, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <div
                                className="rounded-full bg-blue-500"
                                style={{ width: `${12 + i * 4}px`, height: `${12 + i * 4}px` }}
                              />
                              <span className="text-foreground">
                                <Trans
                                  ns="features"
                                  i18nKey={`snowball.step3.growthLines.${i}`}
                                  components={{
                                    paid: <span className="text-green-600 font-medium" />,
                                    amount: <span className="text-blue-600 font-semibold" />,
                                  }}
                                />
                              </span>
                            </div>
                          ))}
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
                        {t("snowball.step4.title")}
                      </h4>
                      <ul className="text-muted-foreground text-sm leading-relaxed space-y-2">
                        {step4Items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Trade-off Note */}
                  <div className="p-4 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200/50 dark:border-amber-800/30">
                    <p className="text-sm text-amber-800 dark:text-amber-200">
                      <Trans ns="features" i18nKey="snowball.noteHtml" components={transStrong} />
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
                    <h3 className="font-semibold text-foreground">{t("snowball.card.title")}</h3>
                    <p className="text-sm text-muted-foreground">{t("snowball.card.subtitle")}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { progress: 95 },
                    { progress: 60 },
                    { progress: 25 },
                    { progress: 10 },
                  ].map((debt, i) => (
                    <div key={i} className="p-4 bg-muted/50 rounded-xl">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-foreground text-sm">{cardDebts[i]?.name}</span>
                        <span className="text-sm text-muted-foreground">{cardDebts[i]?.amount}</span>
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
  const { t } = useTranslation("features");
  const [isOpen, setIsOpen] = useState(false);
  const avalancheBenefits = tStringList(t, "avalanche.benefits");
  const step4Items = tStringList(t, "avalanche.step4.items");
  const step1Examples = t("avalanche.step1.examples", { returnObjects: true }) as DebtExample[];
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
                    <h3 className="font-semibold text-foreground">{t("avalanche.card.title")}</h3>
                    <p className="text-sm text-muted-foreground">{t("avalanche.card.subtitle")}</p>
                  </div>
                </div>
                <div className="text-center py-8">
                  <div className="text-6xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                    {t("avalanche.card.totalSaved")}
                  </div>
                  <p className="text-muted-foreground">{t("avalanche.card.totalSavedLabel")}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/50 rounded-xl text-center">
                    <div className="text-2xl font-bold text-foreground">{t("avalanche.card.highestApr")}</div>
                    <p className="text-xs text-muted-foreground">{t("avalanche.card.highestAprLabel")}</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-xl text-center">
                    <div className="text-2xl font-bold text-foreground">{t("avalanche.card.timeToFree")}</div>
                    <p className="text-xs text-muted-foreground">{t("avalanche.card.timeToFreeLabel")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-100 dark:bg-purple-900/30 mb-6">
              <TrendingDown className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-medium text-purple-700 dark:text-purple-300">{t("avalanche.badge")}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{t("avalanche.title")}</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{t("avalanche.intro")}</p>
            <div className="space-y-4 mb-8">
              {avalancheBenefits.map((item, i) => (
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
                    <span className="font-medium text-purple-800 dark:text-purple-300">{t("avalanche.howItWorks")}</span>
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
                        {t("avalanche.step1.title")}
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        <Trans ns="features" i18nKey="avalanche.step1.bodyHtml" components={transStrong} />
                      </p>
                      <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-2">{t("avalanche.step1.exampleLabel")}</p>
                        <div className="space-y-1.5 font-mono text-sm">
                          {step1Examples.map((row, i) => (
                            <div key={i} className="flex justify-between text-foreground">
                              <span>{row.name}</span>
                              <span className="text-purple-600 font-semibold">{row.apr}</span>
                            </div>
                          ))}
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
                        {t("avalanche.step2.title")}
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        <Trans ns="features" i18nKey="avalanche.step2.bodyHtml" components={transStrong} />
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
                        {t("avalanche.step3.title")}
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        <Trans ns="features" i18nKey="avalanche.step3.bodyHtml" components={transStrong} />
                      </p>
                      <div className="mt-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/50 dark:to-pink-950/50 rounded-xl border border-purple-200/50 dark:border-purple-800/30">
                        <p className="text-sm text-purple-800 dark:text-purple-200 font-medium mb-2">
                          {t("avalanche.step3.whyTitle")}
                        </p>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <p>
                            <Trans
                              ns="features"
                              i18nKey="avalanche.step3.highAprLineHtml"
                              components={{
                                rate: <strong className="text-purple-600" />,
                                cost: <strong className="text-red-600" />,
                              }}
                            />
                          </p>
                          <p>
                            <Trans
                              ns="features"
                              i18nKey="avalanche.step3.lowAprLineHtml"
                              components={{
                                rate: <strong className="text-purple-600" />,
                                cost: <strong className="text-green-600" />,
                              }}
                            />
                          </p>
                          <p className="pt-2 text-foreground font-medium">{t("avalanche.step3.conclusion")}</p>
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
                        {t("avalanche.step4.title")}
                      </h4>
                      <ul className="text-muted-foreground text-sm leading-relaxed space-y-2">
                        {step4Items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Trade-off Note */}
                  <div className="p-4 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200/50 dark:border-amber-800/30">
                    <p className="text-sm text-amber-800 dark:text-amber-200">
                      <Trans ns="features" i18nKey="avalanche.noteHtml" components={transStrong} />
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
  const { t, i18n } = useTranslation("features");
  const aiBenefits = tStringList(t, "ai.benefits");
  const calendarBenefits = tStringList(t, "calendar.benefits");
  const notificationBenefits = tStringList(t, "notifications.benefits");
  const amortizationBenefits = tStringList(t, "amortization.benefits");
  const supportBenefits = tStringList(t, "support.benefits");
  const calendarWeekdays = tStringList(t, "calendar.weekdays");
  const customSolutionCards = (t("customSolutions.cards", { returnObjects: true }) as CustomSolutionCard[]) ?? [];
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
              <span className="text-sm font-medium text-primary">{t("hero.badge")}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">{t("hero.title")}</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">{t("hero.subtitle")}</p>
            <Link to="/pricing">
              <Button variant="hero" size="lg" className="gap-2">
                {t("hero.cta")}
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
                <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">{t("ai.badge")}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{t("ai.title")}</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                <Trans ns="features" i18nKey="ai.introHtml" components={transStrong} />
              </p>
              <div className="space-y-4">
                {aiBenefits.map((item, i) => (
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
                    <Trans ns="features" i18nKey="ai.howItWorksHtml" components={transStrong} />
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
                      <span className="font-semibold text-foreground">{t("ai.card.title")}</span>
                    </div>
                    <div className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium">
                      {t("ai.card.optimalBadge")}
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">{t("ai.card.combinationsLabel")}</span>
                      <span className="font-mono text-lg font-bold text-foreground">{t("ai.card.combinationsValue")}</span>
                    </div>
                    <div className="h-px bg-border" />
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">{t("ai.card.strategyLabel")}</span>
                      <span className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
                        {t("ai.card.strategyValue")}
                      </span>
                    </div>
                    <div className="h-px bg-border" />
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">{t("ai.card.savingsLabel")}</span>
                      <span className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
                        {t("ai.card.savingsValue")}
                      </span>
                    </div>
                  </div>
                  <div className="mt-8 p-4 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-xl">
                    <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                      <LineChart className="h-5 w-5" />
                      <span className="text-sm font-medium">{t("ai.card.outperforms")}</span>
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
                      <h3 className="font-semibold text-foreground">{t("calendar.mock.monthTitle")}</h3>
                      <p className="text-sm text-muted-foreground">{t("calendar.mock.subtitle")}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2">
                    {calendarWeekdays.map((d, i) => (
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
                    <span className="text-sm text-foreground">{t("calendar.mock.scheduledCount")}</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/30 mb-6">
                <Calendar className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                <span className="text-sm font-medium text-orange-700 dark:text-orange-300">{t("calendar.badge")}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{t("calendar.title")}</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{t("calendar.intro")}</p>
              <div className="space-y-4">
                {calendarBenefits.map((item, i) => (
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
                <span className="text-sm font-medium text-rose-700 dark:text-rose-300">{t("notifications.badge")}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{t("notifications.title")}</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{t("notifications.intro")}</p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-card border border-border rounded-xl">
                  <Mail className="h-8 w-8 text-rose-600 dark:text-rose-400 mb-3" />
                  <h4 className="font-semibold text-foreground mb-1">{t("notifications.emailTitle")}</h4>
                  <p className="text-sm text-muted-foreground">{t("notifications.emailDescription")}</p>
                </div>
                <div className="p-4 bg-card border border-border rounded-xl">
                  <MessageSquare className="h-8 w-8 text-rose-600 dark:text-rose-400 mb-3" />
                  <h4 className="font-semibold text-foreground mb-1">{t("notifications.smsTitle")}</h4>
                  <p className="text-sm text-muted-foreground">{t("notifications.smsDescription")}</p>
                </div>
              </div>
              <div className="space-y-4">
                {notificationBenefits.map((item, i) => (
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
                          <span className="font-medium text-foreground">{t("notifications.mock.paymentReminder.title")}</span>
                          <span className="text-xs text-muted-foreground">
                            {t("notifications.mock.paymentReminder.time")}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{t("notifications.mock.paymentReminder.body")}</p>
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
                          <span className="font-medium text-foreground">{t("notifications.mock.smsAlert.title")}</span>
                          <span className="text-xs text-muted-foreground">{t("notifications.mock.smsAlert.time")}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{t("notifications.mock.smsAlert.body")}</p>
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
                          <span className="font-medium text-foreground">{t("notifications.mock.weeklySummary.title")}</span>
                          <span className="text-xs text-muted-foreground">
                            {t("notifications.mock.weeklySummary.time")}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{t("notifications.mock.weeklySummary.body")}</p>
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
                      <h3 className="font-semibold text-foreground">{t("amortization.table.title")}</h3>
                      <p className="text-sm text-muted-foreground">{t("amortization.table.subtitle")}</p>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="py-3 px-2 text-left text-muted-foreground font-medium">
                            {t("amortization.table.headers.num")}
                          </th>
                          <th className="py-3 px-2 text-left text-muted-foreground font-medium">
                            {t("amortization.table.headers.date")}
                          </th>
                          <th className="py-3 px-2 text-right text-muted-foreground font-medium">
                            {t("amortization.table.headers.payment")}
                          </th>
                          <th className="py-3 px-2 text-right text-muted-foreground font-medium">
                            {t("amortization.table.headers.principal")}
                          </th>
                          <th className="py-3 px-2 text-right text-muted-foreground font-medium">
                            {t("amortization.table.headers.interest")}
                          </th>
                          <th className="py-3 px-2 text-right text-muted-foreground font-medium">
                            {t("amortization.table.headers.balance")}
                          </th>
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
                            <td className="py-3 px-2 text-right text-foreground">{formatDemoMoney(row.payment, i18n.language)}</td>
                            <td className="py-3 px-2 text-right text-cyan-600 dark:text-cyan-400">
                              {formatDemoMoney(row.principal, i18n.language)}
                            </td>
                            <td className="py-3 px-2 text-right text-rose-500">{formatDemoMoney(row.interest, i18n.language)}</td>
                            <td className="py-3 px-2 text-right font-medium text-foreground">
                              {formatDemoMoney(row.balance, i18n.language)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 flex items-center justify-center gap-2 text-muted-foreground text-sm">
                    <span>{t("amortization.table.showing")}</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-100 dark:bg-cyan-900/30 mb-6">
                <Table2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span className="text-sm font-medium text-cyan-700 dark:text-cyan-300">{t("amortization.badge")}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{t("amortization.title")}</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                <Trans ns="features" i18nKey="amortization.introHtml" components={transStrong} />
              </p>
              <div className="space-y-4">
                {amortizationBenefits.map((item, i) => (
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
                <span className="text-sm font-medium text-violet-700 dark:text-violet-300">{t("support.badge")}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{t("support.title")}</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{t("support.intro")}</p>
              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 bg-card border border-border rounded-xl">
                  <Clock className="h-8 w-8 text-violet-600 dark:text-violet-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{t("support.stats.responseTime")}</div>
                  <p className="text-xs text-muted-foreground">{t("support.stats.responseLabel")}</p>
                </div>
                <div className="text-center p-4 bg-card border border-border rounded-xl">
                  <Users className="h-8 w-8 text-violet-600 dark:text-violet-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{t("support.stats.satisfaction")}</div>
                  <p className="text-xs text-muted-foreground">{t("support.stats.satisfactionLabel")}</p>
                </div>
                <div className="text-center p-4 bg-card border border-border rounded-xl">
                  <Shield className="h-8 w-8 text-violet-600 dark:text-violet-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{t("support.stats.availability")}</div>
                  <p className="text-xs text-muted-foreground">{t("support.stats.availabilityLabel")}</p>
                </div>
              </div>
              <div className="space-y-4">
                {supportBenefits.map((item, i) => (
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
                      <h3 className="font-semibold text-foreground">{t("support.chat.title")}</h3>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <p className="text-sm text-green-600 dark:text-green-400">{t("support.chat.online")}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm">👋</span>
                      </div>
                      <div className="bg-muted/50 rounded-2xl rounded-tl-none p-4 max-w-[80%]">
                        <p className="text-sm text-foreground">{t("support.chat.agentGreeting")}</p>
                      </div>
                    </div>
                    <div className="flex gap-3 justify-end">
                      <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-2xl rounded-tr-none p-4 max-w-[80%]">
                        <p className="text-sm text-white">{t("support.chat.userMessage")}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm">💡</span>
                      </div>
                      <div className="bg-muted/50 rounded-2xl rounded-tl-none p-4 max-w-[80%]">
                        <p className="text-sm text-foreground">{t("support.chat.agentReply")}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center gap-2">
                    <input
                      type="text"
                      placeholder={t("support.chat.inputPlaceholder")}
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
              <span className="text-sm font-medium text-primary-foreground">{t("customSolutions.badge")}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t("customSolutions.title")}</h2>
            <p className="text-lg text-zinc-400 leading-relaxed">{t("customSolutions.subtitle")}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Users },
              { icon: Shield },
              { icon: Settings2 },
            ].map((item, i) => (
              <div
                key={i}
                className="group p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{customSolutionCards[i]?.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{customSolutionCards[i]?.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button variant="hero" size="lg" className="gap-2">
              {t("customSolutions.cta")}
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">{t("cta.title")}</h2>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-10">{t("cta.subtitle")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/pricing">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2">
                {t("cta.getStarted")}
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-primary-foreground bg-[#282c34]/[0.68]"
              >
                {t("cta.viewPricing")}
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
