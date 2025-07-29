import { CheckCircle, Plus, BarChart3, Target } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      step: "01",
      icon: Plus,
      title: "Dump Your Debt Data",
      description: "Spill the tea on all your debts. Don't worry, we've seen worse - no judgment here!",
      details: ["Credit cards", "Student loans", "Personal loans", "Medical debt"]
    },
    {
      step: "02",
      icon: Target,
      title: "Pick Your Fighter",
      description: "Snowball or avalanche? Or let our AI be your financial wingman and pick the best strategy for you.",
      details: ["Snowball method", "Avalanche strategy", "Custom approach", "AI recommendations"]
    },
    {
      step: "03",
      icon: BarChart3,
      title: "Watch the Magic",
      description: "See your debt shrink in real-time with charts prettier than your Instagram feed. Seriously.",
      details: ["Payment tracking", "Progress charts", "Interest savings", "Completion timeline"]
    },
    {
      step: "04",
      icon: CheckCircle,
      title: "Pop the Champagne",
      description: "Celebrate being debt-free! Time to update your relationship status from 'complicated with debt' to 'single and ready to invest.'",
      details: ["Milestone rewards", "Freedom date", "Total savings", "Success celebration"]
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            How We Make Debt Disappear
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Four simple steps to financial freedom. No magic wands required, 
            but we can't promise you won't feel like a wizard afterward.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Steps */}
          <div className="space-y-8">
            {steps.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="flex gap-6 group">
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="h-16 w-16 bg-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="h-8 w-8 text-primary-foreground" />
                      </div>
                      <div className="absolute -top-2 -right-2 h-8 w-8 bg-accent rounded-full flex items-center justify-center border-2 border-background">
                        <span className="text-xs font-bold text-accent-foreground">{item.step}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-3">
                    <h3 className="text-2xl font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {item.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="h-1.5 w-1.5 bg-primary rounded-full"></div>
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Visual Flow */}
          <div className="relative">
            <div className="bg-card rounded-3xl p-8 shadow-elegant">
              <div className="space-y-6">
                <div className="text-center">
                  <h4 className="text-lg font-semibold text-card-foreground mb-2">
                    Your Debt-Free Countdown
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    Watch your progress like it's the New Year's Eve ball drop
                  </p>
                </div>

                {/* Mock Progress Bars */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-card-foreground">Credit Card 1</span>
                      <span className="text-primary">85%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-[85%] bg-gradient-primary rounded-full"></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-card-foreground">Student Loan</span>
                      <span className="text-primary">42%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-[42%] bg-gradient-primary rounded-full"></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-card-foreground">Personal Loan</span>
                      <span className="text-primary">18%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-[18%] bg-gradient-primary rounded-full"></div>
                    </div>
                  </div>
                </div>

                <div className="bg-primary-light p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold text-primary">8 months</div>
                  <div className="text-sm text-primary">until freedom party!</div>
                </div>
              </div>
            </div>

            {/* Floating Benefit Cards */}
            <div className="absolute -top-4 -right-4 bg-card p-3 rounded-xl shadow-elegant animate-float">
              <div className="text-xs text-muted-foreground">Money Saved</div>
              <div className="text-lg font-bold text-primary">$3,240</div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-card p-3 rounded-xl shadow-elegant animate-float" style={{ animationDelay: '1s' }}>
              <div className="text-xs text-muted-foreground">Time Saved</div>
              <div className="text-lg font-bold text-primary">2.3 years</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;