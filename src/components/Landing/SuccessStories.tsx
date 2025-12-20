import { Quote } from "lucide-react";

const SuccessStories = () => {
  const stories = [
    {
      name: "Sarah M.",
      location: "Denver, CO",
      amount: "$47,000",
      timeframe: "18 months",
      quote: "Owino's avalanche method helped me prioritize my high-interest credit cards. I saved over $8,000 in interest alone!",
      avatar: "SM"
    },
    {
      name: "Marcus & Lisa T.",
      location: "Austin, TX",
      amount: "$82,500",
      timeframe: "3 years",
      quote: "We were drowning in student loans and car payments. The visual progress tracking kept us motivated every single day.",
      avatar: "MT"
    },
    {
      name: "Jennifer K.",
      location: "Seattle, WA",
      amount: "$31,200",
      timeframe: "14 months",
      quote: "The payment reminders and automated scheduling made it impossible to miss a payment. I'm finally debt-free!",
      avatar: "JK"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Real People, Real Results
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands who have transformed their financial lives with Owino's 
            proven debt elimination strategies.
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
                <div className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                  {story.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-card-foreground">{story.name}</h4>
                  <p className="text-sm text-muted-foreground">{story.location}</p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6 italic">
                "{story.quote}"
              </p>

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
      </div>
    </section>
  );
};

export default SuccessStories;
