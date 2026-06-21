import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, TrendingDown, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SplitPane from "@/components/Landing/SplitPane";
import HeroVisual from "@/components/Landing/HeroVisual";
import heroBudgeting from "@/assets/hero-budgeting.jpg";

const heroDebtImage = "/lovable-uploads/41de47ed-b46e-4405-af99-a79202a87dde.png";

const Hero = () => {
  const { t } = useTranslation("landing");
  const navigate = useNavigate();

  const budgetBullets = [t("budgeting.heroBullet1"), t("budgeting.heroBullet2"), t("budgeting.heroBullet3")];
  const debtBullets = [t("hero.heroBullet1"), t("hero.heroBullet2"), t("hero.heroBullet3")];

  return (
    <SplitPane
      bridge="floating"
      minHeight="min-h-0 lg:min-h-[calc(100vh-4rem)]"
      budgetContent={
        <div className="flex flex-col justify-center space-y-6 pt-8 lg:min-h-[32rem] lg:items-end lg:space-y-7 lg:pt-16 lg:pr-6 lg:text-right">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-budget-accent/20 bg-budget-accent/10 px-3.5 py-1.5 text-xs font-semibold text-budget-accent shadow-sm">
            <Wallet className="h-3.5 w-3.5" />
            {t("dualProduct.budgetLabel")}
          </div>

          <div className="space-y-3 lg:max-w-lg">
            <h1 className="text-3xl font-bold leading-snug tracking-tight text-foreground lg:text-4xl xl:text-[2.75rem]">
              {t("budgeting.heroTitleLine1")}
              <span className="mt-1 block bg-gradient-to-r from-budget-accent to-indigo-500 bg-clip-text pb-1 leading-snug text-transparent">
                {t("budgeting.heroTitleLine2")}
              </span>
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">{t("budgeting.heroSubtitleShort")}</p>
          </div>

          <ul className="space-y-2.5 text-sm text-muted-foreground lg:max-w-md">
            {budgetBullets.map((item) => (
              <li key={item} className="flex items-center gap-2.5 lg:flex-row-reverse lg:justify-start">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-budget-accent/12 text-[10px] text-budget-accent">
                  ✦
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <HeroVisual
            src={heroBudgeting}
            alt={t("budgeting.heroImageAlt")}
            accent="budget"
            badgeLabel={t("budgeting.heroBadgeLabel")}
            badgeValue={t("budgeting.heroBadgeValue")}
            align="right"
            className="lg:mt-2"
          />
        </div>
      }
      debtContent={
        <div className="flex flex-col justify-center space-y-6 pt-4 lg:min-h-[32rem] lg:space-y-7 lg:pt-16 lg:pl-6">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary shadow-sm">
            <TrendingDown className="h-3.5 w-3.5" />
            {t("dualProduct.debtLabel")}
          </div>

          <div className="space-y-3 lg:max-w-lg">
            <h1 className="text-3xl font-bold leading-snug tracking-tight text-foreground lg:text-4xl xl:text-[2.75rem]">
              {t("hero.titleLine1")}
              <span className="mt-1 block bg-gradient-to-r from-primary to-emerald-400 bg-clip-text pb-1 leading-snug text-transparent">
                {t("hero.titleLine2")}
              </span>
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">{t("hero.subtitleShort")}</p>
          </div>

          <HeroVisual
            src={heroDebtImage}
            alt={t("hero.heroImageAlt")}
            accent="debt"
            badgeLabel={t("hero.saveOnInterest")}
            badgeValue={t("hero.saveOnInterestValue")}
            align="left"
          />

          <ul className="space-y-2.5 text-sm text-muted-foreground lg:max-w-md lg:pl-24">
            {debtBullets.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/12 text-[10px] text-primary">
                  ✦
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      }
      footerContent={
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/80 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            {t("dualProduct.footerKicker")}
          </div>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{t("dualProduct.unifiedPitch")}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              variant="hero"
              size="lg"
              className="group min-w-[220px] shadow-elegant"
              onClick={() => navigate("/pricing")}
            >
              {t("dualProduct.ctaPrimary")}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="lg" className="min-w-[160px] bg-background/80 backdrop-blur-sm" onClick={() => navigate("/features")}>
              {t("hero.ctaLearnMore")}
            </Button>
          </div>
        </div>
      }
    />
  );
};

export default Hero;
