import { Quote, Building2, Briefcase } from "lucide-react";
import testimonialSarah from "@/assets/testimonial-sarah.jpg";
import testimonialMarcusLisa from "@/assets/testimonial-marcus-lisa.jpg";
import testimonialJennifer from "@/assets/testimonial-jennifer.jpg";
import testimonialAdvisor from "@/assets/testimonial-advisor.jpg";
import testimonialEnterprise from "@/assets/testimonial-enterprise.jpg";
import testimonialEnterprise2 from "@/assets/testimonial-enterprise-2.jpg";

const SuccessStories = () => {
  const individualStories = [
    {
      name: "Sarah M.",
      location: "Denver, CO",
      amount: "$47,000",
      timeframe: "18 months",
      quote:
        "When I started, I had no idea which card to pay first. Owino showed me exactly how much I'd save by targeting my 24% APR card first. Seeing that interest savings number grow each month kept me going.",
      image: testimonialSarah,
    },
    {
      name: "Marcus & Lisa T.",
      location: "Austin, TX",
      amount: "$82,500",
      timeframe: "3 years",
      quote:
        "We tried budgeting apps before but always fell off after a month. What made the difference was the automatic payment scheduling - we set it once and stopped arguing about who forgot to pay what. Three years later, we're debt-free and actually talking about buying a house.",
      image: testimonialMarcusLisa,
    },
    {
      name: "Jennifer K.",
      location: "Seattle, WA",
      amount: "$31,200",
      timeframe: "14 months",
      quote:
        "I kept forgetting payment dates and getting hit with late fees. The calendar sync and reminders solved that completely. Haven't missed one in 14 months.",
      image: testimonialJennifer,
    },
  ];

  const professionalStories = [
    {
      name: "Robert Chen, CFP®",
      role: "Certified Financial Planner",
      company: "Chen Wealth Advisors",
      metric: "120+ client plans created",
      quote:
        "I build debt payoff plans with my clients right in our sessions, then share them so they can track progress between meetings. It's replaced my spreadsheets entirely and clients actually follow through because they own the plan.",
      image: testimonialAdvisor,
      icon: Briefcase,
    },
    {
      name: "Amanda Foster",
      role: "HR Director",
      company: "TechFlow Inc.",
      metric: "230 employees enrolled",
      quote:
        "We added Owino to our financial wellness benefits last year. Employee survey showed 67% of users felt less stressed about money. It's become one of our most-used perks.",
      image: testimonialEnterprise,
      icon: Building2,
    },
    {
      name: "Daniel Müller",
      role: "CFO",
      company: "NovaTech GmbH",
      metric: "€4.2M liabilities managed",
      quote:
        "Managing vendor payments across 12 countries with different currencies was a nightmare. Owino's multi-currency tracking and priority scheduling helped us reduce our outstanding liabilities by 34% in the first year while avoiding late payment penalties.",
      image: testimonialEnterprise2,
      icon: Building2,
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Real People, Real Results</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands who have transformed their financial lives with Owino's proven debt elimination strategies.
          </p>
        </div>

        {/* Individual Stories */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {individualStories.map((story, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl border border-border p-8 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 relative"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/20" />

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                />
                <div>
                  <h4 className="font-semibold text-card-foreground">{story.name}</h4>
                  <p className="text-sm text-muted-foreground">{story.location}</p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6 italic">"{story.quote}"</p>

              <div className="flex items-center gap-6 pt-4 border-t border-border">
                <div>
                  <p className="text-2xl font-bold text-primary">{story.amount}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Paid Off</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{story.timeframe}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Duration</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Professional & Enterprise Stories */}
        <div className="text-center mb-10">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-2">Trusted by Professionals</p>
          <h3 className="text-2xl font-bold text-foreground">Financial Advisors & Enterprise Teams</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {professionalStories.map((story, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl border-2 border-primary/20 p-8 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 relative"
            >
              <story.icon className="absolute top-6 right-6 h-6 w-6 text-primary/40" />

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary/30 shadow-md"
                />
                <div>
                  <h4 className="font-semibold text-card-foreground">{story.name}</h4>
                  <p className="text-sm text-primary font-medium">{story.role}</p>
                  <p className="text-xs text-muted-foreground">{story.company}</p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6 italic text-sm">"{story.quote}"</p>

              <div className="pt-4 border-t border-primary/20">
                <p className="text-lg font-bold text-primary">{story.metric}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-12">
          <em>
            * Stories and figures are real, names and photos are illustrative to respect real users debt-free journeys
            and privacy.
          </em>
        </p>
      </div>
    </section>
  );
};

export default SuccessStories;
