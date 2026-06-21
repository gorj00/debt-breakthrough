import { Quote, Building2, Briefcase } from "lucide-react";
import { useTranslation } from "react-i18next";
import SplitPane from "@/components/Landing/SplitPane";
import testimonialSarah from "@/assets/testimonial-sarah.jpg";
import testimonialMarcusLisa from "@/assets/testimonial-marcus-lisa.jpg";
import testimonialAdvisor from "@/assets/testimonial-advisor.jpg";
import testimonialEnterprise from "@/assets/testimonial-enterprise.jpg";

const StoryCard = ({
  image,
  name,
  location,
  quote,
  metric,
  metricLabel,
  accent = "primary",
}: {
  image: string;
  name: string;
  location: string;
  quote: string;
  metric: string;
  metricLabel: string;
  accent?: "primary" | "budget";
}) => {
  const borderClass =
    accent === "budget" ? "border-budget-accent/20" : "border-primary/20";
  const metricClass = accent === "budget" ? "text-budget-accent" : "text-primary";
  const quoteIconClass = accent === "budget" ? "text-budget-accent" : "text-primary";

  return (
    <div className={`relative rounded-xl border bg-card/80 p-5 backdrop-blur-sm ${borderClass}`}>
      <Quote className={`absolute right-4 top-4 h-6 w-6 opacity-20 ${quoteIconClass}`} />
      <div className="mb-3 flex items-center gap-3">
        <img src={image} alt={name} className="h-11 w-11 rounded-full border-2 border-border object-cover" />
        <div>
          <h4 className="font-semibold text-foreground">{name}</h4>
          <p className="text-xs text-muted-foreground">{location}</p>
        </div>
      </div>
      <p className="mb-3 text-sm italic leading-relaxed text-muted-foreground">&ldquo;{quote}&rdquo;</p>
      <div className="border-t border-border pt-3">
        <p className={`text-lg font-bold ${metricClass}`}>{metric}</p>
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{metricLabel}</p>
      </div>
    </div>
  );
};

const SuccessStories = () => {
  const { t } = useTranslation("landing");

  return (
    <>
      <SplitPane
        bridge="none"
        minHeight="min-h-0"
        budgetContent={
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-foreground lg:text-2xl">{t("budgeting.stories.title")}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{t("budgeting.stories.subtitle")}</p>
            </div>
            <StoryCard
              image={testimonialMarcusLisa}
              name={t("budgeting.stories.emma.name")}
              location={t("budgeting.stories.emma.location")}
              quote={t("budgeting.stories.emma.quote")}
              metric={t("budgeting.stories.emma.metric")}
              metricLabel={t("budgeting.stories.emma.metricLabel")}
              accent="budget"
            />
          </div>
        }
        debtContent={
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-foreground lg:text-2xl">{t("successStories.title")}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{t("successStories.subtitle")}</p>
            </div>
            <StoryCard
              image={testimonialSarah}
              name={t("successStories.individuals.sarah.name")}
              location={t("successStories.individuals.sarah.location")}
              quote={t("successStories.individuals.sarah.quote")}
              metric={t("successStories.individuals.sarah.amount")}
              metricLabel={t("successStories.paidOff")}
              accent="primary"
            />
            <div className="rounded-xl border border-primary/15 bg-primary/5 p-4">
              <div className="mb-3 flex items-center gap-3">
                <img src={testimonialAdvisor} alt="" className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <h4 className="text-sm font-semibold">{t("successStories.professionals.advisor.name")}</h4>
                  <p className="text-xs text-primary">{t("successStories.professionals.advisor.role")}</p>
                </div>
                <Briefcase className="ml-auto h-4 w-4 text-primary/40" />
              </div>
              <p className="text-sm italic text-muted-foreground">
                &ldquo;{t("successStories.professionals.advisor.quote")}&rdquo;
              </p>
            </div>
          </div>
        }
      />

      <section className="border-t border-border/60 bg-muted/20 py-10">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2 text-xs font-medium uppercase tracking-widest text-primary">{t("successStories.trustedBy")}</p>
          <h3 className="mb-6 text-lg font-bold text-foreground">{t("successStories.professionalsTitle")}</h3>
          <div className="mx-auto max-w-md">
            <div className="rounded-xl border border-border bg-card p-4 text-left">
              <div className="flex items-center gap-3">
                <img src={testimonialEnterprise} alt="" className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold">{t("successStories.professionals.enterprise.name")}</p>
                  <p className="text-xs text-muted-foreground">{t("successStories.professionals.enterprise.company")}</p>
                </div>
                <Building2 className="ml-auto h-4 w-4 text-primary/40" />
              </div>
            </div>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            <em>{t("successStories.disclaimer")}</em>
          </p>
        </div>
      </section>
    </>
  );
};

export default SuccessStories;
