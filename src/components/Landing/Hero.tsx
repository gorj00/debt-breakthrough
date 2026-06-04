import { Button } from "@/components/ui/button";
import { ArrowRight, CreditCard, TrendingDown, Target } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
const heroImage = "/lovable-uploads/41de47ed-b46e-4405-af99-a79202a87dde.png";

const Hero = () => {
  const { t } = useTranslation("landing");
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-subtle overflow-hidden">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                {t("hero.titleLine1")}
                <span className="text-primary block">{t("hero.titleLine2")}</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">{t("hero.subtitle")}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-accent px-4 py-2 rounded-full">
                <Target className="h-4 w-4 text-accent-foreground" />
                <span className="text-sm font-medium text-accent-foreground">{t("hero.pillSnowball")}</span>
              </div>
              <div className="flex items-center gap-2 bg-accent px-4 py-2 rounded-full">
                <TrendingDown className="h-4 w-4 text-accent-foreground" />
                <span className="text-sm font-medium text-accent-foreground">{t("hero.pillAvalanche")}</span>
              </div>
              <div className="flex items-center gap-2 bg-accent px-4 py-2 rounded-full">
                <CreditCard className="h-4 w-4 text-accent-foreground" />
                <span className="text-sm font-medium text-accent-foreground">{t("hero.pillTracking")}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="group" onClick={() => navigate("/payment-plan/1")}>
                {t("hero.ctaStart")}
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                {t("hero.ctaLearnMore")}
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{t("hero.statDebtEliminatedValue")}</div>
                <div className="text-sm text-muted-foreground">{t("hero.statDebtEliminated")}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{t("hero.statSuccessStoriesValue")}</div>
                <div className="text-sm text-muted-foreground">{t("hero.statSuccessStories")}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{t("hero.statFasterPayoffValue")}</div>
                <div className="text-sm text-muted-foreground">{t("hero.statFasterPayoff")}</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative animate-float">
              <img
                src={heroImage}
                alt={t("hero.heroImageAlt")}
                className="w-full h-auto rounded-2xl shadow-elegant"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-2xl"></div>
            </div>

            <div
              className="absolute -top-6 -right-6 bg-card p-4 rounded-xl shadow-elegant animate-float"
              style={{ animationDelay: "1s" }}
            >
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 bg-primary-light rounded-lg flex items-center justify-center">
                  <TrendingDown className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-semibold">{t("hero.saveOnInterest")}</div>
                  <div className="text-lg font-bold text-primary">{t("hero.saveOnInterestValue")}</div>
                </div>
              </div>
            </div>

            <div
              className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-elegant animate-float"
              style={{ animationDelay: "2s" }}
            >
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 bg-primary-light rounded-lg flex items-center justify-center">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-semibold">{t("hero.trackProgress")}</div>
                  <div className="text-lg font-bold text-primary">{t("hero.trackProgressValue")}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
