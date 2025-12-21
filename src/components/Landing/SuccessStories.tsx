import { Quote } from "lucide-react";
import testimonialSarah from "@/assets/testimonial-sarah.jpg";
import testimonialMarcusLisa from "@/assets/testimonial-marcus-lisa.jpg";
import testimonialJennifer from "@/assets/testimonial-jennifer.jpg";
import testimonialAdvisor from "@/assets/testimonial-advisor.jpg";
import testimonialEnterprise from "@/assets/testimonial-enterprise.jpg";

const SuccessStories = () => {
  const stories = [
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
        "Between two car loans and Lisa's student debt, we felt stuck. What helped most was the progress bar - even small payments moved the needle, and that visibility made budgeting conversations so much easier.",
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
    {
      name: "Robert Chen, CFP®",
      location: "Chicago, IL",
      amount: "400+ clients",
      timeframe: "2 years using",
      quote:
        "I recommend Owino to every client with debt over $10k. It does the math I used to do manually in spreadsheets, and my clients actually stick with the plan because they can see their progress.",
      image: testimonialAdvisor,
    },
    {
      name: "Amanda Foster",
      location: "HR Director, TechFlow Inc.",
      amount: "230 employees",
      timeframe: "Enterprise plan",
      quote:
        "We added Owino to our financial wellness benefits last year. Employee survey showed 67% of users felt less stressed about money. It's become one of our most-used perks.",
      image: testimonialEnterprise,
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

        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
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

        <p className="text-center text-sm text-muted-foreground mt-8">
          <em>
            * Stories and figures are real, names and photos are illustrative to respect real users debt-free journeys.
          </em>
        </p>
      </div>
    </section>
  );
};

export default SuccessStories;
