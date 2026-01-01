import { Quote, Building2, Briefcase, Star, Users, TrendingUp } from "lucide-react";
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
      gradient: "from-blue-500 to-indigo-600"
    },
    {
      name: "Marcus & Lisa T.",
      location: "Austin, TX",
      amount: "$82,500",
      timeframe: "3 years",
      quote:
        "We tried budgeting apps before but always fell off after a month. What made the difference was the automatic payment scheduling - we set it once and stopped arguing about who forgot to pay what. Three years later, we're debt-free and actually talking about buying a house.",
      image: testimonialMarcusLisa,
      gradient: "from-purple-500 to-pink-600"
    },
    {
      name: "Jennifer K.",
      location: "Seattle, WA",
      amount: "$31,200",
      timeframe: "14 months",
      quote:
        "I kept forgetting payment dates and getting hit with late fees. The calendar sync and reminders solved that completely. Haven't missed one in 14 months.",
      image: testimonialJennifer,
      gradient: "from-emerald-500 to-teal-600"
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
      gradient: "from-amber-500 to-orange-600"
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
      gradient: "from-cyan-500 to-blue-600"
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
      gradient: "from-violet-500 to-purple-600"
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Bold gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50/50 to-cyan-50/30 dark:from-emerald-950/30 dark:via-teal-950/20 dark:to-cyan-950/10" />
      
      {/* Decorative elements */}
      <div className="absolute right-0 top-0 w-[600px] h-[600px] bg-emerald-200/40 dark:bg-emerald-800/10 rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-0 w-[500px] h-[500px] bg-teal-200/30 dark:bg-teal-800/10 rounded-full blur-3xl" />
      <div className="absolute right-1/4 bottom-1/4 w-[400px] h-[400px] bg-cyan-100/30 dark:bg-cyan-900/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/30 dark:to-teal-900/30 mb-6">
            <Star className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">Success Stories</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Real People, Real Results</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands who have transformed their financial lives with Owino's proven debt elimination strategies.
          </p>
        </div>

        {/* Individual Stories */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {individualStories.map((story, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${story.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
              
              <div className="relative bg-card/90 backdrop-blur-sm rounded-3xl border border-border p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
                {/* Quote icon */}
                <div className={`absolute top-6 right-6 w-10 h-10 rounded-xl bg-gradient-to-br ${story.gradient} flex items-center justify-center opacity-20 group-hover:opacity-100 transition-opacity`}>
                  <Quote className="h-5 w-5 text-white" />
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-br ${story.gradient} rounded-full blur-md opacity-50`} />
                    <img
                      src={story.image}
                      alt={story.name}
                      className="relative w-16 h-16 rounded-full object-cover border-3 border-card shadow-lg"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-card-foreground">{story.name}</h4>
                    <p className="text-sm text-muted-foreground">{story.location}</p>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6 italic flex-grow">"{story.quote}"</p>

                <div className="flex items-center gap-6 pt-6 border-t border-border">
                  <div>
                    <p className={`text-2xl font-bold bg-gradient-to-r ${story.gradient} bg-clip-text text-transparent`}>{story.amount}</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Paid Off</p>
                  </div>
                  <div className="h-10 w-px bg-border" />
                  <div>
                    <p className="text-2xl font-bold text-foreground">{story.timeframe}</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Duration</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Professional & Enterprise Stories */}
        <div className="relative">
          {/* Section divider */}
          <div className="flex items-center gap-4 mb-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            <div className="flex items-center gap-3 px-6 py-3 bg-card rounded-full border border-border shadow-lg">
              <Users className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-foreground">Trusted by Professionals</span>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          </div>

          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">Financial Advisors & Enterprise Teams</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {professionalStories.map((story, index) => (
              <div
                key={index}
                className="group relative"
              >
                {/* Glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${story.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                
                <div className="relative bg-gradient-to-br from-card to-card/80 backdrop-blur-sm rounded-3xl border-2 border-primary/20 p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
                  {/* Icon badge */}
                  <div className={`absolute top-6 right-6 w-10 h-10 rounded-xl bg-gradient-to-br ${story.gradient} flex items-center justify-center shadow-lg`}>
                    <story.icon className="h-5 w-5 text-white" />
                  </div>

                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      <div className={`absolute inset-0 bg-gradient-to-br ${story.gradient} rounded-full blur-md opacity-50`} />
                      <img
                        src={story.image}
                        alt={story.name}
                        className="relative w-16 h-16 rounded-full object-cover border-3 border-card shadow-lg"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-card-foreground">{story.name}</h4>
                      <p className={`text-sm font-medium bg-gradient-to-r ${story.gradient} bg-clip-text text-transparent`}>{story.role}</p>
                      <p className="text-xs text-muted-foreground">{story.company}</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-6 italic text-sm flex-grow">"{story.quote}"</p>

                  <div className={`pt-5 border-t border-primary/20`}>
                    <div className="flex items-center gap-2">
                      <TrendingUp className={`h-4 w-4`} style={{ color: 'hsl(var(--primary))' }} />
                      <p className={`text-lg font-bold bg-gradient-to-r ${story.gradient} bg-clip-text text-transparent`}>{story.metric}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-16 px-4 py-3 bg-card/50 backdrop-blur-sm rounded-full border border-border inline-block mx-auto">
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
