import Header from "@/components/Landing/Header";
import Footer from "@/components/Landing/Footer";
import {
  BrowserMockup,
  CampaignContent,
  CampaignShell,
  Eyebrow,
  Section,
  SectionCard,
  SectionTitle,
} from "@/components/campaign/CampaignV2Primitives";
import {
  Sparkles,
  Target,
  TrendingDown,
  CalendarDays,
  Table2,
  LineChart,
  Heart,
  Shield,
  ArrowDownUp,
  DollarSign,
  Zap,
  Percent,
  CheckCircle2,
  ChevronDown,
  Info,
  Clock,
  Coins,
  Gift,
  Star,
  Users,
  Briefcase,
  Award,
} from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";
import { useCampaignTranslations } from "@/pages/campaign/useCampaignTranslations";

const CampaignV2 = () => {
  const {
    t,
    heroParagraphs,
    heroQuestions,
    itTellsYouItems,
    itTellsYouAdaptItems,
    whyOwinoNotList,
    whyOwinoLackList,
    whatMakesDifferentNotList,
    whatMakesDifferentFeatures,
    whatMakesDifferentSidebarList,
    smartExecutionItems,
    snowballEmotional,
    snowballMath,
    avalancheEmotional,
    avalancheMath,
    aiHybridItems,
    snowballBenefits,
    snowballStep1Examples,
    snowballStep3Examples,
    snowballStep4Items,
    avalancheBenefits,
    avalancheStep1Examples,
    avalancheStep4Items,
    calendarItems,
    amortizationItems,
    trackingMetrics,
    whyNowContext,
    whyNowBanksItems,
    whyNowPaysForItselfItems,
    pricingFreeFeatures,
    pricingPlusFeatures,
    pricingProFeatures,
    pricingEnterpriseFeatures,
    indiegogoRaisingItems,
    indiegogoSupportersBenefits,
    indiegogoDisclaimer,
    indiegogoContributionItems,
    indiegogoClosing,
    rewardsSmallTeamItems,
    rewardsLargeTeamItems,
    rewardsStrategicItems,
  } = useCampaignTranslations();
  const [isSnowballOpen, setIsSnowballOpen] = useState(true);
  const [isAvalancheOpen, setIsAvalancheOpen] = useState(true);
  return (
    <CampaignShell>
      <Header />
      <CampaignContent>

            <Section className="!border-t-0 !pt-0">

              <div className="relative grid gap-10 md:grid-cols-[minmax(0,1.4fr),minmax(0,1fr)] items-stretch">
                <div className="space-y-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-foreground">
                    <Sparkles className="h-3 w-3 text-primary" />
                    {t("hero.eyebrow")}
                  </div>

                  <h1 className="text-4xl sm:text-5xl md:text-[3.25rem] font-semibold leading-tight tracking-tight">
                    <span className="block text-foreground">{t("hero.titleLine1")}</span>
                    <span className="block text-foreground">{t("hero.titleLine2")}</span>
                    <span className="mt-2 inline-block text-primary">{t("hero.titleHighlight")}</span>
                  </h1>

                  <div className="space-y-2 text-base md:text-lg text-muted-foreground leading-relaxed">
                    {heroParagraphs.slice(0, -1).map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                    <p className="font-semibold text-foreground">{t("hero.balanceBarelyMovesEmphasis")}</p>
                  </div>
                </div>

                <div className="flex items-stretch">
                  <div className="w-full rounded-xl border border-primary/20 bg-primary/[0.06] px-6 py-6 text-sm md:text-base">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Target className="h-4 w-4 text-primary" />
                      </div>
                      <p className="font-semibold tracking-wide text-foreground uppercase text-[11px] md:text-xs">
                        {t("hero.questionsTitle")}
                      </p>
                    </div>
                    <ul className="space-y-2.5">
                        {heroQuestions.map((q, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                            </div>
                            <span className="font-medium text-foreground">{q}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="pt-3 text-sm text-muted-foreground leading-relaxed">
                        {t("hero.uncertainty")}
                      </p>

                      <div className="mt-6 rounded-lg border border-border overflow-hidden">
                        <img
                          src="https://owino.app/lovable-uploads/41de47ed-b46e-4405-af99-a79202a87dde.png"
                          alt={t("hero.imageAlt")}
                          className="w-full h-36 md:h-44 object-cover"
                        />
                      </div>
                  </div>
                </div>
              </div>
            </Section>

            {/* It Tells You */}
            <Section>
              <SectionCard accent="green" className="p-6 md:p-8">
                <div className="grid gap-10 md:grid-cols-[1fr,0.85fr] md:items-start">
                  <div className="space-y-6">
                    <Eyebrow icon={Zap} accent="green">{t("itTellsYou.eyebrow")}</Eyebrow>
                    <SectionTitle as="h2">{t("itTellsYou.title")}</SectionTitle>
                    <ul className="space-y-3 text-base md:text-lg text-foreground">
                      {itTellsYouItems.map((item, i) => (
                        <li key={i} className="flex items-center gap-3">
                          {i === 0 ? (
                            <DollarSign className="h-5 w-5 text-primary shrink-0" />
                          ) : i === 1 ? (
                            <Clock className="h-5 w-5 text-primary shrink-0" />
                          ) : (
                            <Coins className="h-5 w-5 text-primary shrink-0" />
                          )}
                          <span className="font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-lg md:text-xl font-semibold text-foreground">
                      {t("itTellsYou.adaptsTitle")}
                    </p>
                    <ul className="space-y-3 text-sm md:text-base text-muted-foreground">
                      {itTellsYouAdaptItems.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-primary/80 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border border-primary/15 overflow-hidden bg-background">
                    <img
                      src="/couple-budgeting.webp"
                      alt={t("itTellsYou.imageAlt")}
                      className="w-full h-auto object-cover aspect-[4/3]"
                    />
                  </div>
                </div>
              </SectionCard>
            </Section>

            {/* System is rigged / Why Owino exists */}
            <Section className="grid gap-8 md:grid-cols-[1.2fr,0.8fr]">
              <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                  {t("debtTrap.eyebrow")}
                </p>
                <p>
                  <span className="font-semibold text-foreground">{t("debtTrap.millionsTrapped")}</span>
                  <span>{t("debtTrap.trapBody")}</span>
                </p>
                <img
                  src="/man-in-debt.jpg"
                  alt={t("debtTrap.imageAlt")}
                  className="mt-6 mx-auto w-2/3 h-auto object-contain object-center rounded-2xl"
                />
                <p>{t("debtTrap.owinoExists")}</p>
              </div>
              <div className="space-y-3 rounded-xl border border-emerald-100 bg-emerald-50/40 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {t("whyOwino.eyebrow")}
                </p>
                <p className="text-sm md:text-base text-foreground leading-relaxed">
                  {t("whyOwino.purpose")}
                </p>
                <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                  {whyOwinoNotList.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p className="text-sm md:text-base text-foreground leading-relaxed font-medium">
                  {t("whyOwino.neverHad")}
                </p>
                <p className="text-sm md:text-base font-semibold text-foreground leading-relaxed">
                  {t("whyOwino.path")}
                </p>
                <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                  {whyOwinoLackList.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </Section>

            {/* What Makes Owino Different */}
            <Section>
              <div className="grid gap-8 md:grid-cols-[1.2fr,0.8fr] items-start">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-muted/50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    <Target className="h-3 w-3 text-primary" />
                    {t("whatMakesDifferent.eyebrow")}
                  </div>
                  <ul className="space-y-1.5 text-base md:text-lg text-foreground leading-relaxed list-disc list-inside">
                    {whatMakesDifferentNotList.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <div className="inline-flex items-center gap-2 rounded-full bg-muted/50 px-3 py-1 text-xs md:text-sm font-semibold tracking-wide text-foreground">
                    <Sparkles className="h-3 w-3 text-primary" />
                    <span>{t("whatMakesDifferent.engineBadge")}</span>
                  </div>
                  <ul className="space-y-2 text-sm md:text-base text-foreground">
                    {whatMakesDifferentFeatures.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-muted/50 border border-border px-5 py-4 space-y-3">
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                    {whatMakesDifferentSidebarList.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-100 px-3 py-2 text-sm md:text-base text-foreground">
                    <Heart className="h-4 w-4 text-emerald-600" />
                    <span className="font-semibold">{t("whatMakesDifferent.hope")}</span>
                  </div>
                </div>
              </div>
            </Section>

            {/* Desktop View Mockups */}
            <Section>
              <BrowserMockup
                src="/screen1.png"
                alt={t("mockups.planOverview.alt")}
                caption={t("mockups.planOverview.caption")}
                label={t("mockups.planOverview.label")}
              />
            </Section>

            {/* Core Feature: Smart Execution */}
            <Section className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                <Target className="h-3 w-3 text-primary" />
                {t("smartExecution.eyebrow")}
              </div>
              <h2 className="text-2xl md:text-3xl font-semibold">{t("smartExecution.title")}</h2>
              <p className="text-sm md:text-base text-muted-foreground max-w-2xl">
                {t("smartExecution.subtitle")}
              </p>
              <ul className="mt-4 space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                {smartExecutionItems.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </Section>

            {/* Desktop View Mockup – Progress & Savings */}
            <Section>
              <BrowserMockup
                src="/screen3.png"
                alt={t("mockups.progressSavings.alt")}
                caption={t("mockups.progressSavings.caption")}
              />
            </Section>

            {/* The Three Strategies That Change Everything */}
            <Section className="space-y-8">
              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-semibold flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span>{t("strategiesOverview.title")}</span>
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  {t("strategiesOverview.subtitle")}
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-1">
                <div className="rounded-xl border border-border border-l-[3px] border-l-blue-500 bg-card p-6 space-y-3">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-600" />
                    {t("strategiesOverview.snowball.title")}
                  </h3>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    <li>{t("strategiesOverview.snowball.summary")}</li>
                  </ul>
                  <p className="text-sm font-medium text-foreground pt-2">{t("strategiesOverview.snowball.emotionalTitle")}</p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    {snowballEmotional.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <p className="text-sm font-medium text-foreground pt-2">{t("strategiesOverview.snowball.mathTitle")}</p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    {snowballMath.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-border border-l-[3px] border-l-emerald-500 bg-card p-6 space-y-3">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-emerald-600" />
                    {t("strategiesOverview.avalanche.title")}
                  </h3>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    <li>{t("strategiesOverview.avalanche.summary")}</li>
                  </ul>
                  <p className="text-sm font-medium text-foreground pt-2">{t("strategiesOverview.avalanche.emotionalTitle")}</p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    {avalancheEmotional.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <p className="text-sm font-medium text-foreground pt-2">{t("strategiesOverview.avalanche.mathTitle")}</p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    {avalancheMath.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-blue-50/30 p-6 space-y-3">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-600" />
                  {t("strategiesOverview.aiHybrid.title")}
                </h3>
                <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                  {aiHybridItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </Section>

            {/* Desktop View Mockup – Strategy Overview */}
            <Section>
              <BrowserMockup
                src="/screen2.png"
                alt={t("mockups.strategyHelper.alt")}
                caption={t("mockups.strategyHelper.caption")}
              />
            </Section>

            {/* Snowball Strategy – full expandable section from Features */}
            <Section>

              <div className="relative space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted mb-6">
                    <Target className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">{t("snowballDetail.badge")}</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-semibold mb-4">{t("snowballDetail.title")}</h2>
                  <p className="text-sm md:text-base text-muted-foreground mb-6 leading-relaxed">
                    {t("snowballDetail.intro")}
                  </p>
                  <div className="space-y-3 mb-6">
                    {snowballBenefits.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                        </div>
                        <span className="text-foreground text-sm md:text-base">{item}</span>
                      </div>
                    ))}
                  </div>

                  <Collapsible open={isSnowballOpen} onOpenChange={setIsSnowballOpen}>
                    <CollapsibleTrigger className="w-full">
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-border hover:bg-muted cursor-pointer">
                        <div className="flex items-center gap-3">
                          <Info className="h-5 w-5 text-primary" />
                          <span className="font-medium text-foreground">{t("snowballDetail.howItWorks")}</span>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 text-primary transition-transform duration-200 ${isSnowballOpen ? "rotate-180" : ""}`}
                        />
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-4">
                      <div className="p-6 bg-card border border-border rounded-2xl space-y-6">
                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            1
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <ArrowDownUp className="h-4 w-4 text-primary" />
                              {t("snowballDetail.step1.title")}
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {t("snowballDetail.step1.body")}
                            </p>
                            <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                              <p className="text-xs text-muted-foreground mb-2">{t("snowballDetail.step1.exampleLabel")}</p>
                              <div className="space-y-1.5 font-mono text-sm">
                                {snowballStep1Examples.map((example, i) => (
                                  <div key={i} className="flex justify-between text-foreground">
                                    <span>{example.name}</span>
                                    <span className="text-primary font-semibold">{example.amount}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            2
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <DollarSign className="h-4 w-4 text-primary" />
                              {t("snowballDetail.step2.title")}
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {t("snowballDetail.step2.body")}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            3
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <Zap className="h-4 w-4 text-primary" />
                              {t("snowballDetail.step3.title")}
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {t("snowballDetail.step3.body")}
                            </p>
                            <div className="mt-3 p-4 bg-muted/40 rounded-xl border border-border/50">
                              <p className="text-sm text-foreground font-medium mb-2">{t("snowballDetail.step3.exampleTitle")}</p>
                              <div className="space-y-2 text-sm">
                                {snowballStep3Examples.map((line, i) => (
                                  <div key={i} className="flex items-center gap-2">
                                    <div
                                      className="rounded-full bg-primary"
                                      style={{ width: `${12 + i * 4}px`, height: `${12 + i * 4}px` }}
                                    />
                                    <span className="text-foreground">{line}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            4
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <LineChart className="h-4 w-4 text-primary" />
                              {t("snowballDetail.step4.title")}
                            </h4>
                            <ul className="text-muted-foreground text-sm leading-relaxed space-y-2">
                              {snowballStep4Items.map((item, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="p-4 bg-muted/40 rounded-xl border border-border/50">
                          <p className="text-sm text-foreground">{t("snowballDetail.note")}</p>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </div>
            </Section>

            {/* Desktop View Mockup – Snowball Detail */}
            <Section>
              <BrowserMockup
                src="/screen4.png"
                alt={t("mockups.mergedTimeline.alt")}
                caption={t("mockups.mergedTimeline.caption")}
              />
            </Section>

            {/* Avalanche Strategy – full expandable section from Features */}
            <Section>

              <div className="relative space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted mb-6">
                    <TrendingDown className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">{t("avalancheDetail.badge")}</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-semibold mb-4">{t("avalancheDetail.title")}</h2>
                  <p className="text-sm md:text-base text-muted-foreground mb-6 leading-relaxed">
                    {t("avalancheDetail.intro")}
                  </p>
                  <div className="space-y-3 mb-6">
                    {avalancheBenefits.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                        </div>
                        <span className="text-foreground text-sm md:text-base">{item}</span>
                      </div>
                    ))}
                  </div>

                  <Collapsible open={isAvalancheOpen} onOpenChange={setIsAvalancheOpen}>
                    <CollapsibleTrigger className="w-full">
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-border hover:bg-muted cursor-pointer">
                        <div className="flex items-center gap-3">
                          <Info className="h-5 w-5 text-primary" />
                          <span className="font-medium text-foreground">{t("avalancheDetail.howItWorks")}</span>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 text-primary transition-transform duration-200 ${isAvalancheOpen ? "rotate-180" : ""}`}
                        />
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-4">
                      <div className="p-6 bg-card border border-border rounded-2xl space-y-6">
                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            1
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <Percent className="h-4 w-4 text-primary" />
                              {t("avalancheDetail.step1.title")}
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {t("avalancheDetail.step1.body")}
                            </p>
                            <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                              <p className="text-xs text-muted-foreground mb-2">{t("avalancheDetail.step1.exampleLabel")}</p>
                              <div className="space-y-1.5 font-mono text-sm">
                                {avalancheStep1Examples.map((example, i) => (
                                  <div key={i} className="flex justify-between text-foreground">
                                    <span>{example.name}</span>
                                    <span className="text-primary font-semibold">{example.apr}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            2
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <DollarSign className="h-4 w-4 text-primary" />
                              {t("avalancheDetail.step2.title")}
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {t("avalancheDetail.step2.body")}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            3
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <TrendingDown className="h-4 w-4 text-primary" />
                              {t("avalancheDetail.step3.title")}
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {t("avalancheDetail.step3.body")}
                            </p>
                            <div className="mt-3 p-4 bg-muted/40 rounded-xl border border-border/50">
                              <p className="text-sm text-foreground font-medium mb-2">{t("avalancheDetail.step3.whyTitle")}</p>
                              <div className="space-y-2 text-sm text-muted-foreground">
                                <p>{t("avalancheDetail.step3.highAprExample")}</p>
                                <p>{t("avalancheDetail.step3.lowAprExample")}</p>
                                <p className="pt-2 text-foreground font-medium">{t("avalancheDetail.step3.conclusion")}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                            4
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <LineChart className="h-4 w-4 text-primary" />
                              {t("avalancheDetail.step4.title")}
                            </h4>
                            <ul className="text-muted-foreground text-sm leading-relaxed space-y-2">
                              {avalancheStep4Items.map((item, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="p-4 bg-muted/40 rounded-xl border border-border/50">
                          <p className="text-sm text-foreground">{t("avalancheDetail.note")}</p>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </div>
            </Section>

            {/* Desktop View Mockup – Avalanche Detail */}
            <Section>
              <BrowserMockup
                src="/screen5.png"
                alt={t("mockups.debtTimeline.alt")}
                caption={t("mockups.debtTimeline.caption")}
              />
            </Section>

            {/* Calendar & Amortization & Tracking */}
            <Section className="space-y-8">
              <div className="grid gap-8 md:grid-cols-[1.1fr,0.9fr] items-start">
                <div className="space-y-4">
                  <h2 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
                    <CalendarDays className="h-5 w-5 text-primary" />
                    {t("calendarAmortizationTracking.calendar.title")}
                  </h2>
                  <p className="text-sm md:text-base text-muted-foreground">
                    {t("calendarAmortizationTracking.calendar.subtitle")}
                  </p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground">
                    {calendarItems.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <p className="text-sm md:text-base text-muted-foreground">
                    {t("calendarAmortizationTracking.calendar.closing")}
                  </p>
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
                    <Table2 className="h-5 w-5 text-primary" />
                    {t("calendarAmortizationTracking.amortization.title")}
                  </h2>
                  <p className="text-sm md:text-base text-muted-foreground">
                    {t("calendarAmortizationTracking.amortization.subtitle")}
                  </p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    {amortizationItems.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
                <h2 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
                  <LineChart className="h-5 w-5 text-primary" />
                  {t("calendarAmortizationTracking.tracking.title")}
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  {t("calendarAmortizationTracking.tracking.subtitle")}
                </p>
                <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                  {trackingMetrics.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p className="text-sm md:text-base text-muted-foreground">
                  {t("calendarAmortizationTracking.tracking.closing")}
                </p>
              </div>
            </Section>

            {/* Desktop View Mockup – Full Journey */}
            <Section>
              <BrowserMockup
                src="/screen6.png"
                alt={t("mockups.calendarPayments.alt")}
                caption={t("mockups.calendarPayments.caption")}
              />
            </Section>

            {/* Why now / Banks / Pays for itself */}
            <Section className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-foreground">
                  <Sparkles className="h-3 w-3 text-primary" />
                  {t("whyNow.eyebrow")}
                </div>
                <h2 className="text-2xl font-semibold">
                  {t("whyNow.title")}
                </h2>
                <div className="rounded-2xl border border-border bg-muted/30 p-4 space-y-2">
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                    {whyNowContext.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-1">
                <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    {t("whyNow.banksTitle")}
                  </h3>
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                    {whyNowBanksItems.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                <h3 className="text-lg font-semibold text-foreground">{t("whyNow.paysForItselfTitle")}</h3>
                <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                  {whyNowPaysForItselfItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </Section>

            {/* Pricing Strategy & Revenue Model */}
            <Section className="space-y-8">
              <div className="space-y-2 text-center">
                <h2 className="text-2xl md:text-3xl font-semibold">
                  {t("pricing.title")}
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  {t("pricing.subtitle")}
                </p>
              </div>

              <div className="grid gap-4 md:gap-6 md:grid-cols-3">
                {/* Free */}
                <div className="flex flex-col rounded-2xl border border-border bg-background p-5 space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      {t("pricing.free.name")}
                    </p>
                    <p className="text-xs text-muted-foreground">{t("pricing.free.tagline")}</p>
                  </div>
                  <p className="text-3xl font-semibold text-foreground">{t("pricing.free.price")}</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    {pricingFreeFeatures.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Plus */}
                <div className="relative flex flex-col rounded-2xl border border-primary/20 bg-card p-5 space-y-4">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                    {t("pricing.plus.mostPopular")}
                  </div>
                  <div className="space-y-1 pt-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground">
                      {t("pricing.plus.name")}
                    </p>
                    <p className="text-xs text-muted-foreground">{t("pricing.plus.tagline")}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-3xl font-semibold text-foreground">
                      {t("pricing.plus.priceMonthly")}
                      <span className="text-base font-medium text-muted-foreground">{t("pricing.plus.perMo")}</span>
                    </p>
                    <p className="text-xs font-semibold text-foreground">{t("pricing.plus.yearly")}</p>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-sm text-foreground">
                    {pricingPlusFeatures.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pro */}
                <div className="flex flex-col rounded-2xl border border-border bg-card p-5 space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      {t("pricing.pro.name")}
                    </p>
                    <p className="text-xs text-muted-foreground">{t("pricing.pro.tagline")}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-3xl font-semibold text-foreground">
                      {t("pricing.pro.priceMonthly")}
                      <span className="text-base font-medium text-muted-foreground">{t("pricing.pro.perMo")}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">{t("pricing.pro.yearly")}</p>
                  </div>
                  <div className="mt-1 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3 text-primary" />
                      {t("pricing.pro.aiBadge")}
                    </p>
                    <ul className="space-y-1.5 text-sm text-foreground">
                      {pricingProFeatures.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>

              {/* Enterprise */}
              <div className="mt-6">
                <div className="flex flex-col rounded-2xl border border-border bg-background p-6 space-y-4 w-full">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      {t("pricing.enterprise.name")}
                    </p>
                    <p className="text-xs text-muted-foreground">{t("pricing.enterprise.tagline")}</p>
                  </div>
                  <p className="text-xl font-bold text-foreground">{t("pricing.enterprise.price")}</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    {pricingEnterpriseFeatures.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Section>

            {/* Why Indiegogo */}
            <Section className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-foreground">
                  <Sparkles className="h-3 w-3 text-primary" />
                  {t("indiegogo.eyebrow")}
                </div>
                <h2 className="text-2xl md:text-3xl font-semibold">
                  {t("indiegogo.title")}
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  {t("indiegogo.intro")}
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                  <p className="text-sm md:text-base font-medium text-foreground">
                    {t("indiegogo.raisingTitle")}
                  </p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                    {indiegogoRaisingItems.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                  <p className="text-sm md:text-base text-muted-foreground">
                    {t("indiegogo.supportersIntro")}
                  </p>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground">
                    {indiegogoSupportersBenefits.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground pt-2 list-disc list-inside">
                    {indiegogoDisclaimer.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <ul className="space-y-1.5 text-sm md:text-base text-foreground">
                    {indiegogoContributionItems.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground pt-2 list-disc list-inside">
                    {indiegogoClosing.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Section>

            {/* Community-powered launch acceleration */}
            <Section>

              <div className="relative space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-foreground">
                  <Sparkles className="h-3 w-3 text-primary" />
                  {t("communityLaunch.eyebrow")}
                </div>

                <h2 className="text-2xl md:text-3xl font-semibold">
                  {t("communityLaunch.title")}
                </h2>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-border bg-muted/30 p-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      {t("communityLaunch.unlocksLabel")}
                    </p>
                    <p className="text-lg md:text-xl font-bold text-foreground">{t("communityLaunch.unlocksAmount")}</p>
                    <p className="text-sm md:text-base text-muted-foreground">
                      {t("communityLaunch.unlocksBody")}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                      {t("communityLaunch.nextLabel")}
                    </p>
                    <p className="text-lg md:text-xl font-bold text-foreground">{t("communityLaunch.nextAmount")}</p>
                    <p className="text-sm md:text-base text-foreground/90">
                      {t("communityLaunch.nextBody")}
                    </p>
                  </div>
                </div>

                <p className="text-sm md:text-base text-foreground leading-relaxed">
                  {t("communityLaunch.backing")}
                </p>
              </div>
            </Section>

            {/* Rewards & Support */}
            <Section>

              <div className="relative space-y-6">
                <div className="space-y-3 text-center">
                  <div className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-foreground">
                    <Sparkles className="h-3 w-3 text-primary" />
                    {t("rewards.eyebrow")}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-semibold">
                    {t("rewards.title")}
                  </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-border bg-muted/30 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Gift className="h-5 w-5 text-primary" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                        {t("rewards.earlyPlus15.title")}
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-foreground">{t("rewards.earlyPlus15.description")}</p>
                  </div>

                  <div className="rounded-2xl border border-border bg-muted/30 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-primary" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                        {t("rewards.plusBird100.title")}
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-foreground">{t("rewards.plusBird100.description")}</p>
                  </div>

                  <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                        {t("rewards.lifetimePlus350.title")}
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-foreground">{t("rewards.lifetimePlus350.description")}</p>
                  </div>

                  <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                        {t("rewards.lifetimePlus500.title")}
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-foreground">{t("rewards.lifetimePlus500.description")}</p>
                  </div>

                  <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Gift className="h-5 w-5 text-primary" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                        {t("rewards.earlyPro100.title")}
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-foreground">{t("rewards.earlyPro100.description")}</p>
                  </div>

                  <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-primary" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                        {t("rewards.proBird550.title")}
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-foreground">{t("rewards.proBird550.description")}</p>
                  </div>

                  <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-foreground" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                        {t("rewards.smallTeam2500.title")}
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                      {rewardsSmallTeamItems.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-foreground" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                        {t("rewards.largeTeam5000.title")}
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                      {rewardsLargeTeamItems.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-primary/25 bg-card p-4 space-y-2 md:col-span-2">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-foreground" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                        {t("rewards.strategic5500.title")}
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                      {rewardsStrategicItems.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Section>
      </CampaignContent>
      <Footer />
    </CampaignShell>
  );
};

export default CampaignV2;

