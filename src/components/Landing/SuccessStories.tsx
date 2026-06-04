import { Quote, Building2, Briefcase } from "lucide-react";
import { useTranslation } from "react-i18next";
import testimonialSarah from "@/assets/testimonial-sarah.jpg";
import testimonialMarcusLisa from "@/assets/testimonial-marcus-lisa.jpg";
import testimonialJennifer from "@/assets/testimonial-jennifer.jpg";
import testimonialAdvisor from "@/assets/testimonial-advisor.jpg";
import testimonialEnterprise from "@/assets/testimonial-enterprise.jpg";
import testimonialEnterprise2 from "@/assets/testimonial-enterprise-2.jpg";

const SuccessStories = () => {
  const { t } = useTranslation("landing");

  const individualStories = [
    {
      key: "sarah",
      image: testimonialSarah,
    },
    {
      key: "marcusLisa",
      image: testimonialMarcusLisa,
    },
    {
      key: "jennifer",
      image: testimonialJennifer,
    },
  ] as const;

  const professionalStories = [
    { key: "advisor", image: testimonialAdvisor, icon: Briefcase },
    { key: "enterprise", image: testimonialEnterprise, icon: Building2 },
    { key: "enterpriseEu", image: testimonialEnterprise2, icon: Building2 },
  ] as const;

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">{t("successStories.title")}</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{t("successStories.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {individualStories.map((story) => (
            <div
              key={story.key}
              className="group bg-card rounded-2xl border border-border p-8 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 relative"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/20" />

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={story.image}
                  alt={t(`successStories.individuals.${story.key}.name`)}
                  className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                />
                <div>
                  <h4 className="font-semibold text-card-foreground">
                    {t(`successStories.individuals.${story.key}.name`)}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {t(`successStories.individuals.${story.key}.location`)}
                  </p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6 italic">
                &ldquo;{t(`successStories.individuals.${story.key}.quote`)}&rdquo;
              </p>

              <div className="flex items-center gap-6 pt-4 border-t border-border">
                <div>
                  <p className="text-2xl font-bold text-primary">
                    {t(`successStories.individuals.${story.key}.amount`)}
                  </p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">{t("successStories.paidOff")}</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {t(`successStories.individuals.${story.key}.timeframe`)}
                  </p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">{t("successStories.duration")}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mb-10">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">
            {t("successStories.trustedBy")}
          </p>
          <h3 className="text-2xl font-bold text-foreground">{t("successStories.professionalsTitle")}</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {professionalStories.map((story) => (
            <div
              key={story.key}
              className="group bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl border-2 border-primary/20 p-8 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 relative"
            >
              <story.icon className="absolute top-6 right-6 h-6 w-6 text-primary/40" />

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={story.image}
                  alt={t(`successStories.professionals.${story.key}.name`)}
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary/30 shadow-md"
                />
                <div>
                  <h4 className="font-semibold text-card-foreground">
                    {t(`successStories.professionals.${story.key}.name`)}
                  </h4>
                  <p className="text-sm text-primary font-medium">
                    {t(`successStories.professionals.${story.key}.role`)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t(`successStories.professionals.${story.key}.company`)}
                  </p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6 italic text-sm">
                &ldquo;{t(`successStories.professionals.${story.key}.quote`)}&rdquo;
              </p>

              <div className="pt-4 border-t border-primary/20">
                <p className="text-lg font-bold text-primary">
                  {t(`successStories.professionals.${story.key}.metric`)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-12">
          <em>{t("successStories.disclaimer")}</em>
        </p>
      </div>
    </section>
  );
};

export default SuccessStories;
