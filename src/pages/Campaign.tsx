import Header from "@/components/Landing/Header";
import Footer from "@/components/Landing/Footer";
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

const Campaign = () => {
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
    <div className="min-h-screen bg-gradient-subtle text-foreground">
      <Header />
      <main className="py-16">
        <div className="container mx-auto px-4 flex justify-center">
          <div className="relative max-w-[804px] w-full space-y-10 overflow-hidden">
            <div className="pointer-events-none absolute -inset-x-20 -top-10 h-64 bg-gradient-radial from-emerald-300/35 via-emerald-100/0 to-transparent blur-3xl" />

            <section className="relative rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 px-10 py-12 shadow-elegant overflow-hidden">
              <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-emerald-200/60 blur-3xl" />
              <div className="absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-cyan-200/50 blur-3xl" />

              <div className="relative grid gap-10 md:grid-cols-[minmax(0,1.4fr),minmax(0,1fr)] items-stretch">
                <div className="space-y-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-800">
                    <Sparkles className="h-3 w-3 text-emerald-500" />
                    {t("hero.eyebrow")}
                  </div>

                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
                    <span className="block text-slate-900">{t("hero.titleLine1")}</span>
                    <span className="block text-slate-900">{t("hero.titleLine2")}</span>
                    <span className="mt-2 inline-block bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
                      {t("hero.titleHighlight")}
                    </span>
                  </h1>

                  <div className="space-y-2 text-base md:text-lg text-slate-700 leading-relaxed">
                    {heroParagraphs.slice(0, -1).map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                    <p className="font-semibold text-slate-900">{t("hero.balanceBarelyMovesEmphasis")}</p>
                  </div>
                </div>

                <div className="flex items-stretch">
                  <div className="relative w-full rounded-3xl bg-emerald-50 border border-emerald-200 px-6 pt-8 pb-6 text-sm md:text-base text-slate-900 shadow-elegant overflow-hidden">
                    <div className="absolute top-4 left-6 h-10 w-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg">
                      <Target className="h-5 w-5 text-white" />
                    </div>
                    <div className="mt-10 space-y-3">
                      <p className="font-semibold tracking-wide text-emerald-900 uppercase text-xs md:text-[11px]">
                        {t("hero.questionsTitle")}
                      </p>
                      <ul className="space-y-2">
                        {heroQuestions.map((q, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                            </div>
                            <span className="font-bold">{q}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="pt-2 text-slate-800">
                        {t("hero.uncertainty")}
                      </p>

                      <div className="mt-14 rounded-2xl bg-gradient-to-t from-emerald-100 via-emerald-50/60 to-transparent border border-emerald-200 overflow-hidden">
                        <img
                          src="https://owino.app/lovable-uploads/41de47ed-b46e-4405-af99-a79202a87dde.png"
                          alt={t("hero.imageAlt")}
                          className="w-full h-40 md:h-48 object-cover opacity-90"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* System is rigged / Why Owino exists */}
            <section className="relative grid gap-8 rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50 via-white to-rose-50 px-8 py-10 shadow-elegant md:grid-cols-[1.2fr,0.8fr]">
              <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-600">
                  {t("debtTrap.eyebrow")}
                </p>
                <p>
                  <span className="font-semibold text-slate-900">{t("debtTrap.millionsTrapped")}</span>
                  <span>{t("debtTrap.trapBody")}</span>
                </p>
                <img
                  src="/man-in-debt.jpg"
                  alt={t("debtTrap.imageAlt")}
                  className="mt-6 mx-auto w-2/3 h-auto object-contain object-center rounded-2xl"
                />
                <p>{t("debtTrap.owinoExists")}</p>
              </div>
              <div className="space-y-3 rounded-2xl bg-rose-50/95 border border-rose-200 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">
                  {t("whyOwino.eyebrow")}
                </p>
                <p className="text-sm md:text-base text-foreground leading-relaxed">
                  {t("whyOwino.purpose")}
                </p>
                <ul className="space-y-1.5 text-sm md:text-base text-slate-800 list-disc list-inside">
                  {whyOwinoNotList.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <p className="text-sm md:text-base text-rose-900 leading-relaxed font-medium">
                  {t("whyOwino.neverHad")}
                </p>
                <p className="text-sm md:text-base font-semibold text-rose-800 leading-relaxed">
                  {t("whyOwino.path")}
                </p>
                <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                  {whyOwinoLackList.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* What Makes Owino Different */}
            <section className="relative rounded-3xl border border-blue-500/25 bg-gradient-to-b from-background via-background to-blue-50/10 px-8 py-6 shadow-elegant">
              <div className="grid gap-8 md:grid-cols-[1.2fr,0.8fr] items-start">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                    <Target className="h-3 w-3 text-blue-600" />
                    {t("whatMakesDifferent.eyebrow")}
                  </div>
                  <ul className="space-y-1.5 text-base md:text-lg text-slate-800 leading-relaxed list-disc list-inside">
                    {whatMakesDifferentNotList.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs md:text-sm font-semibold tracking-wide text-blue-700">
                    <Sparkles className="h-3 w-3 text-blue-500" />
                    <span>{t("whatMakesDifferent.engineBadge")}</span>
                  </div>
                  <ul className="space-y-2 text-sm md:text-base text-foreground">
                    {whatMakesDifferentFeatures.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-blue-500/10 border border-blue-500/30 px-5 py-4 space-y-3">
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                    {whatMakesDifferentSidebarList.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 border border-emerald-200 text-sm md:text-base text-emerald-800">
                    <Heart className="h-4 w-4 text-emerald-500" />
                    <span className="font-semibold">{t("whatMakesDifferent.hope")}</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Desktop View Mockups */}
            <section className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50 px-6 py-10 shadow-elegant">
              <div className="mx-auto max-w-5xl">
                <div className="mb-6 text-center space-y-2">
                  <p className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1 text-[11px] md:text-xs font-semibold tracking-[0.3em] uppercase text-emerald-700">
                    <Sparkles className="h-3 w-3 text-emerald-500" />
                    {t("mockups.planOverview.v1Eyebrow")}
                  </p>
                  <p className="text-sm md:text-base font-semibold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-500 bg-clip-text text-transparent">
                    {t("mockups.planOverview.v1Tagline")}
                  </p>
                </div>
                <div className="max-w-4xl mx-auto">
                  <div className="relative">
                    {/* Browser Chrome */}
                    <div className="rounded-t-xl bg-slate-100 border border-slate-200 px-3 py-1.5 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      </div>
                      <div className="flex-1 mx-2 bg-white rounded-md px-3 py-0.5 text-[10px] text-slate-500 text-center truncate">
                        owino.app
                      </div>
                    </div>
                    {/* Screen Content */}
                    <div className="border-x border-b border-slate-200 rounded-b-xl overflow-hidden bg-white">
                      <img src="/screen1.png" alt={t("mockups.planOverview.alt")} className="w-full h-auto" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-slate-600 text-center">
                    {t("mockups.planOverview.caption")}
                  </p>
                </div>
              </div>
            </section>

            {/* It Tells You - Highlighted Section */}
            <section className="relative rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 px-8 py-12 shadow-elegant overflow-hidden">
              <div className="absolute top-6 left-8 h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div className="absolute top-6 right-8 my-[30px] mx-[20px] w-64 md:w-80 rounded-2xl overflow-hidden">
                <img
                  src="/couple-budgeting.webp"
                  alt={t("itTellsYou.imageAlt")}
                  className="w-full h-auto rounded-2xl opacity-90 border-2 border-emerald-200/60 shadow-[0_8px_24px_rgba(16,185,129,0.25),0_4px_12px_rgba(20,184,166,0.15)] scale-125 origin-top-left object-top"
                />
              </div>
              <div className="mt-16 space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent leading-tight">
                  {t("itTellsYou.titleColon")}
                </h2>
                <ul className="space-y-3 text-lg md:text-xl font-bold text-slate-900">
                  {itTellsYouItems.map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      {i === 0 ? (
                        <DollarSign className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                      ) : i === 1 ? (
                        <Clock className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                      ) : (
                        <Coins className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                      )}
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xl md:text-2xl font-bold text-emerald-900 pt-2">
                  {t("itTellsYou.adaptsTitle")}
                </p>
                <div className="space-y-3 pt-2">
                  {itTellsYouAdaptItems.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 text-lg md:text-xl font-bold text-emerald-800">
                      <CheckCircle2 className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Core Feature: Smart Execution */}
            <section className="relative rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 px-8 py-10 shadow-elegant space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                <Target className="h-3 w-3 text-emerald-500" />
                {t("smartExecution.eyebrow")}
              </div>
              <h2 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">{t("smartExecution.title")}</h2>
              <p className="text-sm md:text-base text-muted-foreground max-w-2xl">
                {t("smartExecution.subtitle")}
              </p>
              <ul className="mt-4 space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                {smartExecutionItems.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            {/* Desktop View Mockup – Progress & Savings */}
            <section className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50 px-6 py-8 shadow-elegant">
              <div className="mx-auto max-w-5xl">
                <div className="max-w-4xl mx-auto">
                  <div className="relative">
                    {/* Browser Chrome */}
                    <div className="rounded-t-xl bg-slate-100 border border-slate-200 px-3 py-1 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      </div>
                      <div className="flex-1 mx-2 bg-white rounded-md px-3 py-0.5 text-[10px] text-slate-500 text-center truncate">
                        owino.app
                      </div>
                    </div>
                    {/* Screen Content */}
                    <div className="border-x border-b border-slate-200 rounded-b-xl overflow-hidden bg-white">
                      <img src="/screen3.png" alt={t("mockups.progressSavings.alt")} className="w-full h-auto" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-slate-600 text-center">
                    {t("mockups.progressSavings.caption")}
                  </p>
                </div>
              </div>
            </section>

            {/* The Three Strategies That Change Everything */}
            <section className="relative rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 px-8 py-10 shadow-elegant space-y-8">
              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-semibold flex items-center gap-2 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  <Sparkles className="h-5 w-5 text-emerald-500" />
                  <span>{t("strategiesOverview.title")}</span>
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  {t("strategiesOverview.subtitle")}
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-1">
                <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-500" />
                    <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 bg-clip-text text-transparent">{t("strategiesOverview.snowball.title")}</span>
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

                <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-purple-500" />
                    <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-700 bg-clip-text text-transparent">{t("strategiesOverview.avalanche.title")}</span>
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

              <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-emerald-500" />
                  <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">{t("strategiesOverview.aiHybrid.title")}</span>
                </h3>
                <ul className="space-y-1.5 text-sm md:text-base text-foreground list-disc list-inside">
                  {aiHybridItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Desktop View Mockup – Strategy Overview */}
            <section className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50 px-6 py-8 shadow-elegant">
              <div className="mx-auto max-w-5xl">
                <div className="max-w-4xl mx-auto">
                  <div className="relative">
                    <div className="rounded-t-xl bg-slate-100 border border-slate-200 px-3 py-1 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      </div>
                      <div className="flex-1 mx-2 bg-white rounded-md px-3 py-0.5 text-[10px] text-slate-500 text-center truncate">
                        owino.app
                      </div>
                    </div>
                    <div className="border-x border-b border-slate-200 rounded-b-xl overflow-hidden bg-white">
                      <img src="/screen2.png" alt={t("mockups.strategyHelper.alt")} className="w-full h-auto" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-slate-600 text-center">{t("mockups.strategyHelper.caption")}</p>
                </div>
              </div>
            </section>

            {/* Snowball Strategy – full expandable section from Features */}
            <section className="relative rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-8 py-10 shadow-elegant overflow-hidden">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[360px] h-[360px] bg-blue-200/40 rounded-full blur-3xl" />

              <div className="relative space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 mb-6">
                    <Target className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-700">{t("snowballDetail.badge")}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 bg-clip-text text-transparent mb-4">{t("snowballDetail.title")}</h2>
                  <p className="text-sm md:text-base text-muted-foreground mb-6 leading-relaxed">
                    {t("snowballDetail.intro")}
                  </p>
                  <div className="space-y-3 mb-6">
                    {snowballBenefits.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                          <CheckCircle2 className="h-4 w-4 text-blue-600" />
                        </div>
                        <span className="text-foreground text-sm md:text-base">{item}</span>
                      </div>
                    ))}
                  </div>

                  <Collapsible open={isSnowballOpen} onOpenChange={setIsSnowballOpen}>
                    <CollapsibleTrigger className="w-full">
                      <div className="flex items-center justify-between p-4 bg-blue-100/60 rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                          <Info className="h-5 w-5 text-blue-600" />
                          <span className="font-medium text-blue-800">{t("snowballDetail.howItWorks")}</span>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 text-blue-600 transition-transform duration-300 ${isSnowballOpen ? "rotate-180" : ""}`}
                        />
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-4">
                      <div className="p-6 bg-card border border-border rounded-2xl shadow-sm space-y-6">
                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                            1
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <ArrowDownUp className="h-4 w-4 text-blue-600" />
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
                                    <span className="text-blue-600 font-semibold">{example.amount}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                            2
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <DollarSign className="h-4 w-4 text-blue-600" />
                              {t("snowballDetail.step2.title")}
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {t("snowballDetail.step2.body")}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                            3
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <Zap className="h-4 w-4 text-blue-600" />
                              {t("snowballDetail.step3.title")}
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {t("snowballDetail.step3.body")}
                            </p>
                            <div className="mt-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200/50">
                              <p className="text-sm text-blue-800 font-medium mb-2">{t("snowballDetail.step3.exampleTitle")}</p>
                              <div className="space-y-2 text-sm">
                                {snowballStep3Examples.map((line, i) => (
                                  <div key={i} className="flex items-center gap-2">
                                    <div
                                      className="rounded-full bg-blue-400"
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
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                            4
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <LineChart className="h-4 w-4 text-blue-600" />
                              {t("snowballDetail.step4.title")}
                            </h4>
                            <ul className="text-muted-foreground text-sm leading-relaxed space-y-2">
                              {snowballStep4Items.map((item, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="p-4 bg-amber-50 rounded-xl border border-amber-200/50">
                          <p className="text-sm text-amber-800">{t("snowballDetail.note")}</p>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </div>
            </section>

            {/* Desktop View Mockup – Snowball Detail */}
            <section className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50 px-6 py-8 shadow-elegant">
              <div className="mx-auto max-w-5xl">
                <div className="max-w-4xl mx-auto">
                  <div className="relative">
                    <div className="rounded-t-xl bg-slate-100 border border-slate-200 px-3 py-1 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      </div>
                      <div className="flex-1 mx-2 bg-white rounded-md px-3 py-0.5 text-[10px] text-slate-500 text-center truncate">
                        owino.app
                      </div>
                    </div>
                    <div className="border-x border-b border-slate-200 rounded-b-xl overflow-hidden bg-white">
                      <img src="/screen4.png" alt={t("mockups.mergedTimeline.alt")} className="w-full h-auto" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-slate-600 text-center">{t("mockups.mergedTimeline.caption")}</p>
                </div>
              </div>
            </section>

            {/* Avalanche Strategy – full expandable section from Features */}
            <section className="relative rounded-3xl border border-purple-200 bg-gradient-to-br from-purple-50 via-white to-pink-50 px-8 py-10 shadow-elegant overflow-hidden">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[360px] h-[360px] bg-purple-200/40 rounded-full blur-3xl" />

              <div className="relative space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-100 mb-6">
                    <TrendingDown className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium text-purple-700">{t("avalancheDetail.badge")}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-purple-700 bg-clip-text text-transparent mb-4">{t("avalancheDetail.title")}</h2>
                  <p className="text-sm md:text-base text-muted-foreground mb-6 leading-relaxed">
                    {t("avalancheDetail.intro")}
                  </p>
                  <div className="space-y-3 mb-6">
                    {avalancheBenefits.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center">
                          <CheckCircle2 className="h-4 w-4 text-purple-600" />
                        </div>
                        <span className="text-foreground text-sm md:text-base">{item}</span>
                      </div>
                    ))}
                  </div>

                  <Collapsible open={isAvalancheOpen} onOpenChange={setIsAvalancheOpen}>
                    <CollapsibleTrigger className="w-full">
                      <div className="flex items-center justify-between p-4 bg-purple-100/60 rounded-xl border border-purple-200 hover:bg-purple-100 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                          <Info className="h-5 w-5 text-purple-600" />
                          <span className="font-medium text-purple-800">{t("avalancheDetail.howItWorks")}</span>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 text-purple-600 transition-transform duration-300 ${isAvalancheOpen ? "rotate-180" : ""}`}
                        />
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-4">
                      <div className="p-6 bg-card border border-border rounded-2xl shadow-sm space-y-6">
                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold">
                            1
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <Percent className="h-4 w-4 text-purple-600" />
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
                                    <span className="text-purple-600 font-semibold">{example.apr}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold">
                            2
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <DollarSign className="h-4 w-4 text-purple-600" />
                              {t("avalancheDetail.step2.title")}
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {t("avalancheDetail.step2.body")}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold">
                            3
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <TrendingDown className="h-4 w-4 text-purple-600" />
                              {t("avalancheDetail.step3.title")}
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {t("avalancheDetail.step3.body")}
                            </p>
                            <div className="mt-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200/50">
                              <p className="text-sm text-purple-800 font-medium mb-2">{t("avalancheDetail.step3.whyTitle")}</p>
                              <div className="space-y-2 text-sm text-muted-foreground">
                                <p>{t("avalancheDetail.step3.highAprExample")}</p>
                                <p>{t("avalancheDetail.step3.lowAprExample")}</p>
                                <p className="pt-2 text-foreground font-medium">{t("avalancheDetail.step3.conclusion")}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold">
                            4
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                              <LineChart className="h-4 w-4 text-purple-600" />
                              {t("avalancheDetail.step4.title")}
                            </h4>
                            <ul className="text-muted-foreground text-sm leading-relaxed space-y-2">
                              {avalancheStep4Items.map((item, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="p-4 bg-amber-50 rounded-xl border border-amber-200/50">
                          <p className="text-sm text-amber-800">{t("avalancheDetail.note")}</p>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </div>
            </section>

            {/* Desktop View Mockup – Avalanche Detail */}
            <section className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50 px-6 py-8 shadow-elegant">
              <div className="mx-auto max-w-5xl">
                <div className="max-w-4xl mx-auto">
                  <div className="relative">
                    <div className="rounded-t-xl bg-slate-100 border border-slate-200 px-3 py-1 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      </div>
                      <div className="flex-1 mx-2 bg-white rounded-md px-3 py-0.5 text-[10px] text-slate-500 text-center truncate">
                        owino.app
                      </div>
                    </div>
                    <div className="border-x border-b border-slate-200 rounded-b-xl overflow-hidden bg-white">
                      <img src="/screen5.png" alt={t("mockups.debtTimeline.alt")} className="w-full h-auto" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-slate-600 text-center">{t("mockups.debtTimeline.caption")}</p>
                </div>
              </div>
            </section>

            {/* Calendar & Amortization & Tracking */}
            <section className="relative rounded-3xl border border-emerald-500/20 bg-background px-8 py-10 shadow-elegant space-y-8">
              <div className="grid gap-8 md:grid-cols-[1.1fr,0.9fr] items-start">
                <div className="space-y-4">
                  <h2 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
                    <CalendarDays className="h-5 w-5 text-emerald-500" />
                    <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">{t("calendarAmortizationTracking.calendar.title")}</span>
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
                    <Table2 className="h-5 w-5 text-emerald-500" />
                    <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">{t("calendarAmortizationTracking.amortization.title")}</span>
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
                  <LineChart className="h-5 w-5 text-emerald-500" />
                  <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">{t("calendarAmortizationTracking.tracking.title")}</span>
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
            </section>

            {/* Desktop View Mockup – Full Journey */}
            <section className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50 px-6 py-8 shadow-elegant">
              <div className="mx-auto max-w-5xl">
                <div className="max-w-4xl mx-auto">
                  <div className="relative">
                    <div className="rounded-t-xl bg-slate-100 border border-slate-200 px-3 py-1 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      </div>
                      <div className="flex-1 mx-2 bg-white rounded-md px-3 py-0.5 text-[10px] text-slate-500 text-center truncate">
                        owino.app
                      </div>
                    </div>
                    <div className="border-x border-b border-slate-200 rounded-b-xl overflow-hidden bg-white">
                      <img src="/screen6.png" alt={t("mockups.calendarPayments.alt")} className="w-full h-auto" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-slate-600 text-center">{t("mockups.calendarPayments.caption")}</p>
                </div>
              </div>
            </section>

            {/* Why now / Banks / Pays for itself */}
            <section className="relative rounded-3xl border border-emerald-500/20 bg-gradient-to-b from-background via-background to-emerald-50/10 px-8 py-10 shadow-elegant space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-800">
                  <Sparkles className="h-3 w-3 text-emerald-500" />
                  {t("whyNow.eyebrow")}
                </div>
                <h2 className="text-2xl font-semibold bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 bg-clip-text text-transparent">
                  {t("whyNow.title")}
                </h2>
                <div className="rounded-2xl border border-emerald-100 bg-white/70 p-4 space-y-2">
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
                    <Shield className="h-5 w-5 text-rose-500" />
                    <span className="bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 bg-clip-text text-transparent">{t("whyNow.banksTitle")}</span>
                  </h3>
                  <ul className="space-y-1.5 text-sm md:text-base text-muted-foreground list-disc list-inside">
                    {whyNowBanksItems.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 p-6 space-y-3 shadow-elegant">
                <h3 className="text-lg font-semibold text-amber-900">{t("whyNow.paysForItselfTitle")}</h3>
                <ul className="space-y-1.5 text-sm md:text-base text-amber-900 list-disc list-inside">
                  {whyNowPaysForItselfItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Pricing Strategy & Revenue Model */}
            <section className="relative rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-50 via-white to-slate-50 px-8 py-10 shadow-elegant space-y-8">
              <div className="space-y-2 text-center">
                <h2 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-slate-800 via-slate-900 to-emerald-700 bg-clip-text text-transparent">
                  {t("pricing.title")}
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  {t("pricing.subtitle")}
                </p>
              </div>

              <div className="grid gap-4 md:gap-6 md:grid-cols-3">
                {/* Free */}
                <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                      {t("pricing.free.name")}
                    </p>
                    <p className="text-xs text-slate-500">{t("pricing.free.tagline")}</p>
                  </div>
                  <p className="text-3xl font-bold text-slate-900">{t("pricing.free.price")}</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                    {pricingFreeFeatures.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Plus */}
                <div className="relative flex flex-col rounded-2xl border border-emerald-400 bg-gradient-to-b from-emerald-50 via-white to-emerald-50 p-5 space-y-4 shadow-md">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                    {t("pricing.plus.mostPopular")}
                  </div>
                  <div className="space-y-1 pt-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700">
                      {t("pricing.plus.name")}
                    </p>
                    <p className="text-xs text-slate-500">{t("pricing.plus.tagline")}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-3xl font-extrabold text-slate-900">
                      {t("pricing.plus.priceMonthly")}
                      <span className="text-base font-semibold text-slate-500">{t("pricing.plus.perMo")}</span>
                    </p>
                    <p className="text-xs font-semibold text-emerald-700">{t("pricing.plus.yearly")}</p>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-800">
                    {pricingPlusFeatures.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pro */}
                <div className="flex flex-col rounded-2xl border border-emerald-900 bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-800 p-5 space-y-4 text-emerald-50">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200">
                      {t("pricing.pro.name")}
                    </p>
                    <p className="text-xs text-emerald-200/80">{t("pricing.pro.tagline")}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-3xl font-extrabold text-white">
                      {t("pricing.pro.priceMonthly")}
                      <span className="text-base font-semibold text-emerald-200">{t("pricing.pro.perMo")}</span>
                    </p>
                    <p className="text-xs text-emerald-200/90">{t("pricing.pro.yearly")}</p>
                  </div>
                  <div className="mt-1 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200 flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3 text-amber-200" />
                      {t("pricing.pro.aiBadge")}
                    </p>
                    <ul className="space-y-1.5 text-sm text-emerald-50">
                      {pricingProFeatures.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>

              {/* Enterprise */}
              <div className="mt-6">
                <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 space-y-4 w-full">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                      {t("pricing.enterprise.name")}
                    </p>
                    <p className="text-xs text-slate-500">{t("pricing.enterprise.tagline")}</p>
                  </div>
                  <p className="text-xl font-bold text-slate-900">{t("pricing.enterprise.price")}</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                    {pricingEnterpriseFeatures.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Why Indiegogo */}
            <section className="relative rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-background via-white to-emerald-50/20 px-8 py-10 shadow-elegant space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-800">
                  <Sparkles className="h-3 w-3 text-emerald-500" />
                  {t("indiegogo.eyebrow")}
                </div>
                <h2 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 bg-clip-text text-transparent">
                  {t("indiegogo.title")}
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  {t("indiegogo.intro")}
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                  <p className="text-sm md:text-base font-medium text-slate-800">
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
            </section>

            {/* Community-powered launch acceleration */}
            <section className="relative rounded-3xl border border-violet-300/60 bg-gradient-to-br from-violet-50 via-white to-emerald-50 px-8 py-8 shadow-elegant overflow-hidden">
              <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-violet-300/40 blur-3xl" />
              <div className="pointer-events-none absolute -left-24 bottom-0 h-48 w-48 rounded-full bg-emerald-300/35 blur-3xl" />

              <div className="relative space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-violet-700">
                  <Sparkles className="h-3 w-3 text-violet-500" />
                  {t("communityLaunch.eyebrow")}
                </div>

                <h2 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-violet-700 via-emerald-700 to-teal-600 bg-clip-text text-transparent">
                  {t("communityLaunch.title")}
                </h2>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-violet-200 bg-white/70 p-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600">
                      {t("communityLaunch.unlocksLabel")}
                    </p>
                    <p className="text-lg md:text-xl font-bold text-violet-800">{t("communityLaunch.unlocksAmount")}</p>
                    <p className="text-sm md:text-base text-slate-700">
                      {t("communityLaunch.unlocksBody")}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                      {t("communityLaunch.nextLabel")}
                    </p>
                    <p className="text-lg md:text-xl font-bold text-emerald-900">{t("communityLaunch.nextAmount")}</p>
                    <p className="text-sm md:text-base text-emerald-900/90">
                      {t("communityLaunch.nextBody")}
                    </p>
                  </div>
                </div>

                <p className="text-sm md:text-base text-slate-800 leading-relaxed">
                  {t("communityLaunch.backing")}
                </p>
              </div>
            </section>

            {/* Rewards & Support */}
            <section className="relative rounded-3xl border border-amber-300/70 bg-gradient-to-br from-amber-50 via-white to-amber-50 px-8 py-10 shadow-elegant overflow-hidden">
              <div className="pointer-events-none absolute -right-24 -top-16 h-40 w-40 rounded-full bg-amber-300/40 blur-3xl" />
              <div className="pointer-events-none absolute -left-24 bottom-0 h-40 w-40 rounded-full bg-emerald-200/30 blur-3xl" />

              <div className="relative space-y-6">
                <div className="space-y-3 text-center">
                  <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-800">
                    <Sparkles className="h-3 w-3 text-amber-500" />
                    {t("rewards.eyebrow")}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-amber-700 via-rose-700 to-emerald-700 bg-clip-text text-transparent">
                    {t("rewards.title")}
                  </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-amber-200 bg-white/80 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Gift className="h-5 w-5 text-amber-500" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                        {t("rewards.earlyPlus15.title")}
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-slate-800">{t("rewards.earlyPlus15.description")}</p>
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-white/80 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-amber-500" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                        {t("rewards.plusBird100.title")}
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-slate-800">{t("rewards.plusBird100.description")}</p>
                  </div>

                  <div className="rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 via-white to-amber-50 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-amber-600" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
                        {t("rewards.lifetimePlus350.title")}
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-slate-800">{t("rewards.lifetimePlus350.description")}</p>
                  </div>

                  <div className="rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 via-white to-amber-50 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-amber-600" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
                        {t("rewards.lifetimePlus500.title")}
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-slate-800">{t("rewards.lifetimePlus500.description")}</p>
                  </div>

                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Gift className="h-5 w-5 text-emerald-600" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
                        {t("rewards.earlyPro100.title")}
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-slate-800">{t("rewards.earlyPro100.description")}</p>
                  </div>

                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-emerald-600" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
                        {t("rewards.proBird550.title")}
                      </p>
                    </div>
                    <p className="text-sm md:text-base text-slate-800">{t("rewards.proBird550.description")}</p>
                  </div>

                  <div className="rounded-2xl border border-emerald-300 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-emerald-700" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
                        {t("rewards.smallTeam2500.title")}
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-sm md:text-base text-slate-800 list-disc list-inside">
                      {rewardsSmallTeamItems.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-emerald-300 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-emerald-700" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
                        {t("rewards.largeTeam5000.title")}
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-sm md:text-base text-slate-800 list-disc list-inside">
                      {rewardsLargeTeamItems.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-amber-400 bg-gradient-to-br from-amber-100 via-amber-50 to-emerald-50 p-4 space-y-2 md:col-span-2">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-amber-700" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-900">
                        {t("rewards.strategic5500.title")}
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-sm md:text-base text-slate-900 list-disc list-inside">
                      {rewardsStrategicItems.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Campaign;

