import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Landing/Header";
import Footer from "@/components/Landing/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Check, X, Sparkles, Mail, Trophy, Info, ChevronDown, AlertCircle, TrendingUp, Shield } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

import {
  features,
  progressFeatures,
  plans,
  formatPlanPriceAmount,
  getPlanPricing,
  getPrice as getPriceFromData,
  formatPricingFeatureValue,
  translatePricingFeature,
  translatePlanCardDescription,
  translatePlanName,
} from "@/lib/pricing-data";
import { useTranslation, Trans } from "react-i18next";

const PricingTier = ({
  name,
  price,
  description,
  tierKey,
  yearlyPerMonthLabel,
  popular = false,
  isYearly = false,
  showYearlyDiscount = false,
  onSubscribe,
}: {
  name: string;
  price: string;
  description: string;
  tierKey: "free" | "plus" | "pro";
  yearlyPerMonthLabel?: string;
  popular?: boolean;
  isYearly?: boolean;
  showYearlyDiscount?: boolean;
  onSubscribe: (tier: "free" | "plus" | "pro") => void;
}) => {
  const { t, i18n } = useTranslation("pricing");
  return (
    <Card
      className={`relative flex flex-col h-full transition-all duration-300 hover:shadow-xl bg-white/95 dark:bg-zinc-950/90 backdrop-blur-md ${
        popular ? "border-primary shadow-elegant ring-2 ring-primary/20" : "border-white/50 dark:border-zinc-800/30 hover:border-primary/50"
      }`}
    >
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-gradient-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
            {t("mostPopular")}
          </span>
        </div>
      )}
      {showYearlyDiscount && isYearly && (
        <div className="absolute -top-3 right-4">
          <span className="bg-amber-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-md">
            {t("twentyPercentOff")}
          </span>
        </div>
      )}
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-xl font-bold text-foreground">{name}</CardTitle>
        <div className="mt-4 relative">
          <span className="text-4xl font-bold text-foreground">{price}</span>
          {price !== t("priceFree") && (
            <span className="text-muted-foreground ml-1">{isYearly ? t("perYear") : t("perMonth")}</span>
          )}
        </div>
        {yearlyPerMonthLabel && (
          <p className="text-sm text-muted-foreground mt-1">{yearlyPerMonthLabel}</p>
        )}
        <CardDescription className="mt-2">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <ul className="space-y-3 flex-1">
          {features.map((feature) => {
            const value = feature[tierKey];
            const isIncluded = value === true || (typeof value === "string" && value !== "false");
            const isBoolean = typeof value === "boolean";

            return (
              <li
                key={feature.nameKey}
                className={`flex items-start gap-3 ${
                  feature.nameKey === "aiDynamic" && tierKey === "pro"
                    ? "bg-primary/10 -mx-2 px-2 py-1.5 rounded-lg"
                    : ""
                }`}
              >
                {isIncluded ? (
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                ) : (
                  <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="h-3 w-3 text-muted-foreground" />
                  </div>
                )}
                <div className="flex-1">
                  <span
                    className={`text-sm ${
                      feature.nameKey === "aiDynamic" && tierKey === "pro"
                        ? "font-semibold text-primary"
                        : isIncluded
                          ? "text-foreground"
                          : "text-muted-foreground"
                    }`}
                  >
                    {translatePricingFeature(t, feature.nameKey)}
                    {!isBoolean && typeof value === "string" && (
                      <span className="ml-1 font-medium text-primary">
                        ({formatPricingFeatureValue(t, value, feature.nameKey, tierKey, i18n.language)})
                      </span>
                    )}
                  </span>
                  {progressFeatures[feature.nameKey] && (
                    <div className="mt-1.5">
                      <Progress value={progressFeatures[feature.nameKey]![tierKey]} className="h-2" />
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <Button
          className={`w-full mt-6 ${popular ? "bg-gradient-primary hover:opacity-90" : ""}`}
          variant={popular ? "default" : "outline"}
          onClick={() => onSubscribe(tierKey)}
        >
          {tierKey === "free" ? t("getStartedFree") : t("subscribeNow")}
        </Button>
      </CardContent>
    </Card>
  );
};

// BACKGROUND OPTION: Set to 1 for image background, 2 for clean white + graphics
// (typed as number to keep TS happy while you toggle it manually)
const BACKGROUND_OPTION: number = 2;

const BackgroundOption1 = () => (
  <div className="absolute inset-0 z-0">
    <div
      className="absolute inset-0 bg-cover bg-center opacity-60"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070')`,
      }}
    />
    {/* Green gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-br from-[hsl(145,65%,42%)]/80 via-[hsl(145,55%,38%)]/75 to-[hsl(145,50%,35%)]/80" />
  </div>
);

const BackgroundOption2 = () => (
  <div className="absolute inset-0 z-0 overflow-hidden bg-background pointer-events-none">
    {/* Clean base (like the original white version), with a subtle green wash */}
    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />

    {/* Soft “brand glow” orbs */}
    <div className="absolute -top-40 -left-40 h-[560px] w-[560px] rounded-full bg-primary/10 blur-3xl" />
    <div className="absolute -bottom-56 -right-40 h-[720px] w-[720px] rounded-full bg-primary/10 blur-3xl" />
    <div className="absolute top-24 right-[10%] h-[420px] w-[420px] rounded-full bg-primary/5 blur-3xl" />

    {/* Sophisticated line art overlay */}
    <svg
      className="absolute inset-0 h-full w-full opacity-[0.35]"
      viewBox="0 0 1200 700"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,160 C240,110 360,260 600,210 C840,160 960,40 1200,90"
        fill="none"
        stroke="hsl(var(--primary) / 0.16)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M0,260 C220,210 410,340 640,290 C860,240 980,150 1200,200"
        fill="none"
        stroke="hsl(var(--primary) / 0.12)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M0,380 C240,330 420,470 660,420 C900,370 980,260 1200,320"
        fill="none"
        stroke="hsl(var(--primary) / 0.10)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M0,520 C260,470 420,610 680,560 C940,510 980,410 1200,460"
        fill="none"
        stroke="hsl(var(--primary) / 0.08)"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>

    {/* Subtle rings (keep it modern + simple) */}
    <div className="absolute -top-24 right-[-140px] h-[520px] w-[520px] rounded-full border border-primary/20 opacity-30" />
    <div className="absolute bottom-[-160px] left-[8%] h-[520px] w-[520px] rounded-full border border-primary/20 opacity-25" />

    {/* Tiny highlight line at the very top */}
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
  </div>
);

const Pricing = () => {
  const { t, i18n } = useTranslation("pricing");
  const [isYearly, setIsYearly] = useState(false);
  const [isConcernOpen, setIsConcernOpen] = useState(false);
  const navigate = useNavigate();

  const yearlyPerMonthLabel = (tierKey: "plus" | "pro") => {
    if (!isYearly) return undefined;
    const { yearlyPrice } = getPlanPricing(t, tierKey);
    const monthly = yearlyPrice / 12;
    return t("yearlyMonthlyEquivalent", {
      amount: formatPlanPriceAmount(monthly, i18n.language),
      perMonth: t("perMonth"),
    });
  };

  // Check if user is authenticated (simple check, can be improved)
  const isAuthenticated = localStorage.getItem("accessToken") !== null;

  const handleSubscribe = (tier: "free" | "plus" | "pro") => {
    // If user is already authenticated, redirect to dashboard
    if (isAuthenticated) {
      navigate("/plans");
      return;
    }

    // Convert tier to uppercase for backend
    const tierUpper = tier.toUpperCase() as "FREE" | "PLUS" | "PRO";

    // For FREE tier, don't include billing period (it's free, no billing)
    if (tier === "free") {
      navigate(`/auth?tier=${tierUpper}`);
    } else {
      // Convert isYearly boolean to period string for paid tiers
      const period = isYearly ? "YEAR" : "MONTH";
      navigate(`/auth?tier=${tierUpper}&period=${period}`);
    }
  };

  // Use shared pricing data
  const getPrice = (tierKey: "free" | "plus" | "pro") => getPriceFromData(t, tierKey, isYearly);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Main content with background */}
      <div className="flex-1 relative">
        {/* Background - Toggle between options */}
        {BACKGROUND_OPTION === 1 ? <BackgroundOption1 /> : <BackgroundOption2 />}

        <main className="pt-24 pb-16 relative z-10">
          {/* Hero Section */}
          <section className="container mx-auto px-4 text-center mb-16">
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 border ${
                BACKGROUND_OPTION === 1
                  ? "bg-white/10 backdrop-blur-sm text-white border-white/20"
                  : "bg-background/70 backdrop-blur-sm text-primary border-primary/20 shadow-sm"
              }`}
            >
              <Sparkles className="h-4 w-4" />
              {t("badge")}
            </div>
            <h1
              className={`text-4xl md:text-5xl font-bold mb-4 ${
                BACKGROUND_OPTION === 1 ? "text-white" : "text-foreground"
              }`}
            >
              {t("title")}{" "}
              <span className={BACKGROUND_OPTION === 1 ? "text-[hsl(145,70%,70%)]" : "text-primary"}>
                {t("titleHighlight")}
              </span>
            </h1>
            <p
              className={`text-lg max-w-2xl mx-auto mb-10 ${
                BACKGROUND_OPTION === 1 ? "text-white/80" : "text-muted-foreground"
              }`}
            >
              {t("subtitle")}
            </p>

            {/* Hero testimonial */}
            <div className="max-w-4xl mx-auto mb-12 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 text-left">
              <div className="relative flex-shrink-0">
                <div
                  className={`absolute -inset-2 rounded-full blur-md opacity-60 ${
                    BACKGROUND_OPTION === 1 ? "bg-primary/40" : "bg-primary/25"
                  }`}
                  aria-hidden
                />
                <img
                  src="/images/pricing-testimonial-woman.png"
                  alt={t("heroTestimonial.name")}
                  className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-full object-cover object-center ring-4 ring-primary/30 shadow-2xl"
                />
              </div>
              <div className="relative flex-1 max-w-xl">
                <div
                  className={`relative rounded-2xl px-6 py-5 shadow-xl border ${
                    BACKGROUND_OPTION === 1
                      ? "bg-white/95 text-foreground border-white/40"
                      : "bg-card text-foreground border-primary/15"
                  }`}
                >
                  <div
                    className={`hidden md:block absolute left-0 top-1/2 -translate-x-full -translate-y-1/2 w-0 h-0 border-t-[14px] border-t-transparent border-b-[14px] border-b-transparent border-r-[18px] ${
                      BACKGROUND_OPTION === 1 ? "border-r-white/95" : "border-r-card"
                    }`}
                    aria-hidden
                  />
                  <p className="text-[0.9375rem] sm:text-[1.0625rem] font-medium leading-relaxed text-foreground/90">
                    &ldquo;
                    <Trans
                      i18nKey="heroTestimonial.quote"
                      ns="pricing"
                      components={{
                        highlight: (
                          <span className="font-bold text-primary bg-primary/10 px-1 py-0.5 rounded-sm" />
                        ),
                      }}
                    />
                    &rdquo;
                  </p>
                  <p className="mt-4 text-sm font-semibold text-primary">{t("heroTestimonial.name")}</p>
                  <p className="text-xs text-muted-foreground">{t("heroTestimonial.role")}</p>
                </div>
              </div>
            </div>

            {/* Concern Expandable */}
            <div className="max-w-[33.6rem] mx-auto mb-12">
              <Collapsible open={isConcernOpen} onOpenChange={setIsConcernOpen}>
                <CollapsibleTrigger className="w-full">
                  <div
                    className={`flex items-center justify-between px-4 py-3 rounded-lg border transition-colors cursor-pointer group ${
                      BACKGROUND_OPTION === 1
                        ? "bg-white/5 backdrop-blur-sm border-white/20 hover:bg-white/7"
                        : "bg-primary/5 border-primary/20 hover:bg-primary/7"
                    }`}
                  >
                    <Info
                      className={`h-5 w-5 flex-shrink-0 ${BACKGROUND_OPTION === 1 ? "text-white" : "text-primary"}`}
                    />
                    <span
                      className={`font-medium text-center flex-1 ${
                        BACKGROUND_OPTION === 1 ? "text-white" : "text-[#00c150]"
                      }`}
                    >
                      {t("concernTrigger")}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-300 flex-shrink-0 ${
                        isConcernOpen ? "rotate-180" : ""
                      } ${BACKGROUND_OPTION === 1 ? "text-white" : "text-primary"}`}
                    />
                  </div>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-4 -mx-[3.36rem]">
                  <div
                    className={`p-6 rounded-2xl shadow-sm space-y-4 max-w-[40.32rem] mx-auto ${
                      BACKGROUND_OPTION === 1
                        ? "bg-white/10 backdrop-blur-sm border border-white/20"
                        : "bg-card border border-border"
                    }`}
                  >
                    <div>
                      <h3
                        className={`font-semibold mb-2 flex items-center justify-center gap-2 ${
                          BACKGROUND_OPTION === 1 ? "text-white" : "text-foreground"
                        }`}
                      >
                        <Shield className="h-5 w-5 text-primary" />
                        {t("concern.guaranteeTitle")}
                      </h3>
                      <p
                        className={`text-sm leading-relaxed ${
                          BACKGROUND_OPTION === 1 ? "text-white/90" : "text-muted-foreground"
                        }`}
                      >
                        {t("concern.guaranteeParagraph")}
                      </p>
                    </div>
                    <div>
                      <h3
                        className={`font-semibold mb-2 flex items-center justify-center gap-2 ${
                          BACKGROUND_OPTION === 1 ? "text-white" : "text-foreground"
                        }`}
                      >
                        <AlertCircle className="h-5 w-5 text-primary" />
                        {t("concern.banksTitle")}
                      </h3>
                      <p
                        className={`text-sm leading-relaxed ${
                          BACKGROUND_OPTION === 1 ? "text-white/90" : "text-muted-foreground"
                        }`}
                      >
                        {t("concern.banksParagraph1")}
                      </p>
                      <p
                        className={`text-sm leading-relaxed mt-3 ${
                          BACKGROUND_OPTION === 1 ? "text-white/90" : "text-muted-foreground"
                        }`}
                      >
                        {t("concern.banksParagraph2")}
                      </p>
                    </div>
                    <div>
                      <h3
                        className={`font-semibold mb-2 flex items-center justify-center gap-2 ${
                          BACKGROUND_OPTION === 1 ? "text-white" : "text-foreground"
                        }`}
                      >
                        <TrendingUp className="h-5 w-5 text-primary" />
                        {t("concern.paysForItselfTitle")}
                      </h3>
                      <p
                        className={`text-sm leading-relaxed ${
                          BACKGROUND_OPTION === 1 ? "text-white/90" : "text-muted-foreground"
                        }`}
                      >
                        {t("concern.paysForItselfParagraph")}
                      </p>
                    </div>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>

            {/* Billing Toggle - Only for Plus and Pro */}
            <div className="flex items-center justify-center mb-12">
              <div
                className={`inline-flex items-center gap-1 p-1 rounded-lg ${
                  BACKGROUND_OPTION === 1
                    ? "bg-white/10 backdrop-blur-sm shadow-lg shadow-[hsl(145,65%,35%)]/40"
                    : "bg-card shadow-lg shadow-[hsl(145,65%,35%)]/40"
                }`}
              >
                <button
                  onClick={() => setIsYearly(false)}
                  className={`px-6 py-2.5 rounded-md font-semibold text-sm transition-all duration-200 ${
                    !isYearly
                      ? "bg-gradient-primary text-primary-foreground shadow-sm"
                      : BACKGROUND_OPTION === 1
                        ? "text-white/70 hover:text-white"
                        : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t("billingPeriod.monthly")}
                </button>
                <button
                  onClick={() => setIsYearly(true)}
                  className={`relative px-6 py-2.5 pr-8 rounded-md font-semibold text-sm transition-all duration-200 ${
                    isYearly
                      ? "bg-gradient-primary text-primary-foreground shadow-sm"
                      : BACKGROUND_OPTION === 1
                        ? "text-white/70 hover:text-white"
                        : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t("billingPeriod.yearly")}
                  {!isYearly && (
                    <span className="absolute -top-3 -right-3 bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-md whitespace-nowrap">
                      {t("twentyPercentOff")}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* Pricing Cards */}
          <section className="container mx-auto px-4 mb-20">
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <PricingTier
                name={translatePlanName(t, "free")}
                price={getPrice("free")}
                description={translatePlanCardDescription(t, "free")}
                tierKey="free"
                isYearly={isYearly}
                onSubscribe={handleSubscribe}
              />
              <PricingTier
                name={translatePlanName(t, "plus")}
                price={getPrice("plus")}
                description={translatePlanCardDescription(t, "plus")}
                tierKey="plus"
                yearlyPerMonthLabel={yearlyPerMonthLabel("plus")}
                popular
                isYearly={isYearly}
                showYearlyDiscount={isYearly}
                onSubscribe={handleSubscribe}
              />
              <PricingTier
                name={translatePlanName(t, "pro")}
                price={getPrice("pro")}
                description={translatePlanCardDescription(t, "pro")}
                tierKey="pro"
                yearlyPerMonthLabel={yearlyPerMonthLabel("pro")}
                isYearly={isYearly}
                showYearlyDiscount={isYearly}
                onSubscribe={handleSubscribe}
              />
            </div>
          </section>

          {/* Pro AI Feature Highlight */}
          <section className="container mx-auto px-4 mb-20">
            <div className="max-w-3xl mx-auto relative group">
              {/* Gradient border effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-r from-slate-300 via-slate-400 to-slate-300 dark:from-zinc-700 dark:via-zinc-600 dark:to-zinc-700 rounded-2xl opacity-30 dark:opacity-20 blur-sm group-hover:opacity-50 dark:group-hover:opacity-30 transition-opacity" />
              <div className="relative bg-gradient-to-br from-white via-white to-primary/5 dark:from-zinc-950 dark:via-zinc-950 dark:to-primary/20 rounded-2xl p-8 shadow-2xl overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent dark:from-primary/20 dark:to-transparent rounded-bl-full" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-primary/5 to-transparent dark:from-primary/10 dark:to-transparent rounded-tr-full" />

                <div className="flex items-start gap-5 relative z-10">
                  <div className="h-14 w-14 bg-gradient-to-br from-primary to-[hsl(145,60%,30%)] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/30">
                    <Sparkles className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-3">{t("highlights.aiTitle")}</h3>
                    <p className="text-muted-foreground leading-relaxed">{t("highlights.aiDescription")}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Milestone Rewards Highlight */}
          <section className="container mx-auto px-4 mb-20">
            <div className="max-w-3xl mx-auto relative group">
              {/* Gradient border effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 dark:from-amber-800 dark:via-amber-700 dark:to-amber-800 rounded-2xl opacity-30 dark:opacity-20 blur-sm group-hover:opacity-50 dark:group-hover:opacity-30 transition-opacity" />
              <div className="relative bg-gradient-to-br from-white via-white to-amber-50 dark:from-zinc-950 dark:via-zinc-950 dark:to-amber-950/40 rounded-2xl p-8 shadow-xl overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-amber-100/50 to-transparent dark:from-amber-900/30 dark:to-transparent rounded-bl-full" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-amber-50 to-transparent dark:from-amber-950/20 dark:to-transparent rounded-tr-full" />

                <div className="flex items-start gap-5 relative z-10">
                  <div className="h-14 w-14 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-amber-500/30">
                    <Trophy className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-3">{t("highlights.milestoneTitle")}</h3>
                    <p className="text-muted-foreground mb-5 leading-relaxed">{t("highlights.milestoneDescription")}</p>
                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/60 rounded-xl px-5 py-3 border border-amber-200/50 dark:border-amber-800/40 shadow-sm">
                        <span className="text-xs uppercase tracking-wide text-amber-700/70 dark:text-amber-300/70 font-medium">
                          {t("highlights.milestone6mo")}
                        </span>
                        <p className="font-bold text-xl text-amber-600 dark:text-amber-400">{t("highlights.milestone50")}</p>
                      </div>
                      <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/60 rounded-xl px-5 py-3 border border-amber-200/50 dark:border-amber-800/40 shadow-sm">
                        <span className="text-xs uppercase tracking-wide text-amber-700/70 dark:text-amber-300/70 font-medium">
                          {t("highlights.milestone9mo")}
                        </span>
                        <p className="font-bold text-xl text-amber-600 dark:text-amber-400">{t("highlights.milestone100")}</p>
                      </div>
                      <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/60 rounded-xl px-5 py-3 border border-amber-200/50 dark:border-amber-800/40 shadow-sm">
                        <span className="text-xs uppercase tracking-wide text-amber-700/70 dark:text-amber-300/70 font-medium">
                          {t("highlights.milestone12mo")}
                        </span>
                        <p className="font-bold text-xl text-amber-600 dark:text-amber-400">{t("highlights.milestone150")}</p>
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-slate-50 to-slate-100/50 dark:from-zinc-900/60 dark:to-zinc-950/70 rounded-xl p-5 border border-slate-200/50 dark:border-zinc-800/40">
                      <p className="text-sm font-semibold text-foreground mb-3">{t("highlights.requirements")}</p>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-center gap-3">
                          <div className="h-5 w-5 rounded-full bg-amber-100 dark:bg-amber-950/40 flex items-center justify-center">
                            <Check className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                          </div>
                          {t("highlights.requirementPro12mo")}
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="h-5 w-5 rounded-full bg-amber-100 dark:bg-amber-950/40 flex items-center justify-center">
                            <Check className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                          </div>
                          {t("highlights.requirementYearly")}
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="h-5 w-5 rounded-full bg-amber-100 dark:bg-amber-950/40 flex items-center justify-center">
                            <Check className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                          </div>
                          {t("highlights.requirementMinDebts")}
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="h-5 w-5 rounded-full bg-amber-100 dark:bg-amber-950/40 flex items-center justify-center">
                            <Check className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                          </div>
                          {t("highlights.requirementMinPlanSize")}
                        </li>
                      </ul>
                    </div>
                    <p className="text-muted-foreground text-sm mt-4 italic">{t("highlights.advisorNote")}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Enterprise/Custom Section */}
          <section className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto relative group">
              {/* Gradient border effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-r from-slate-300 via-slate-400 to-slate-300 dark:from-zinc-700 dark:via-zinc-600 dark:to-zinc-700 rounded-2xl opacity-50 dark:opacity-20 blur-sm group-hover:opacity-70 dark:group-hover:opacity-30 transition-opacity" />
              <div className="relative bg-gradient-to-br from-white via-slate-50/50 to-slate-100/30 dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-900/60 rounded-2xl p-10 shadow-2xl overflow-hidden text-center">
                {/* Decorative elements */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-gradient-to-b from-primary/5 to-transparent dark:from-primary/10 dark:to-transparent rounded-b-full" />
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-tl from-slate-100 to-transparent dark:from-zinc-800 to-transparent rounded-full" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-tr from-slate-100 to-transparent dark:from-zinc-800 to-transparent rounded-full" />

                <div className="relative z-10">
                  <div className="h-16 w-16 bg-gradient-to-br from-slate-600 to-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Mail className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{t("highlights.customSolutionTitle")}</h3>
                  <p className="text-muted-foreground mb-8 max-w-lg mx-auto leading-relaxed">
                    {t("highlights.customSolutionDescription")}
                  </p>
                  <Button
                    size="lg"
                    className="gap-2 bg-gradient-to-r from-slate-700 to-slate-900 hover:from-slate-800 hover:to-slate-950 text-white shadow-lg shadow-slate-500/20"
                  >
                    <Mail className="h-4 w-4" />
                    {t("highlights.contactUs")}
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Pricing;
