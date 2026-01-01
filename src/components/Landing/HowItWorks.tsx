import { CheckCircle, Plus, BarChart3, Target, ArrowRight, Sparkles } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      step: "01",
      icon: Plus,
      title: "Add Your Debts",
      description: "Enter all your debts with current balances, interest rates, and minimum payments.",
      details: ["Credit cards", "Student loans", "Personal loans", "Medical debt"],
      gradient: "from-blue-500 to-indigo-600",
      bgGlow: "bg-blue-500/20"
    },
    {
      step: "02",
      icon: Target,
      title: "Choose Your Strategy",
      description: "Select between snowball and avalanche methods, or let our AI recommend the best approach.",
      details: ["Snowball method", "Avalanche strategy", "Custom approach", "AI recommendations"],
      gradient: "from-purple-500 to-pink-600",
      bgGlow: "bg-purple-500/20"
    },
    {
      step: "03",
      icon: BarChart3,
      title: "Track Progress",
      description: "Monitor your payments, visualize progress, and stay motivated with detailed analytics.",
      details: ["Payment tracking", "Progress charts", "Interest savings", "Completion timeline"],
      gradient: "from-emerald-500 to-teal-600",
      bgGlow: "bg-emerald-500/20"
    },
    {
      step: "04",
      icon: CheckCircle,
      title: "Achieve Freedom",
      description: "Celebrate milestones and enjoy financial freedom as you eliminate debt systematically.",
      details: ["Milestone rewards", "Freedom date", "Total savings", "Success celebration"],
      gradient: "from-orange-500 to-amber-600",
      bgGlow: "bg-orange-500/20"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Bold gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50/50 to-pink-50/30 dark:from-indigo-950/30 dark:via-purple-950/20 dark:to-pink-950/10" />
      
      {/* Decorative elements */}
      <div className="absolute right-0 top-0 w-[600px] h-[600px] bg-purple-200/40 dark:bg-purple-800/10 rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-0 w-[500px] h-[500px] bg-indigo-200/30 dark:bg-indigo-800/10 rounded-full blur-3xl" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-100/20 dark:bg-pink-900/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 mb-6">
            <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">Simple Process</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get started on your debt-free journey in just four simple steps. 
            Our proven process has helped thousands achieve financial freedom.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Steps */}
          <div className="space-y-6">
            {steps.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="group relative">
                  {/* Connection line */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-8 top-20 w-0.5 h-16 bg-gradient-to-b from-border to-transparent" />
                  )}
                  
                  <div className="flex gap-6 p-6 bg-card/80 backdrop-blur-sm rounded-3xl border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="flex-shrink-0">
                      <div className="relative">
                        <div className={`absolute inset-0 ${item.bgGlow} rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity`} />
                        <div className={`relative h-16 w-16 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <IconComponent className="h-8 w-8 text-white" />
                        </div>
                        <div className={`absolute -top-2 -right-2 h-8 w-8 bg-card rounded-full flex items-center justify-center border-2 border-border shadow-md`}>
                          <span className="text-xs font-bold text-foreground">{item.step}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-1 space-y-3">
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {item.details.map((detail, detailIndex) => (
                          <div key={detailIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className={`h-1.5 w-1.5 bg-gradient-to-r ${item.gradient} rounded-full`}></div>
                            {detail}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Visual Flow */}
          <div className="relative">
            {/* Glow effect behind card */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl" />
            
            <div className="relative bg-card/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-border">
              <div className="space-y-6">
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 mb-4">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-sm font-medium text-primary">Live Preview</span>
                  </div>
                  <h4 className="text-xl font-semibold text-card-foreground mb-2">
                    Your Debt Freedom Timeline
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    Visualize your progress every step of the way
                  </p>
                </div>

                {/* Mock Progress Bars */}
                <div className="space-y-5">
                  {[
                    { name: "Credit Card 1", progress: 85, color: "from-blue-500 to-indigo-500" },
                    { name: "Student Loan", progress: 42, color: "from-purple-500 to-pink-500" },
                    { name: "Personal Loan", progress: 18, color: "from-emerald-500 to-teal-500" }
                  ].map((debt, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-card-foreground font-medium">{debt.name}</span>
                        <span className="text-primary font-bold">{debt.progress}%</span>
                      </div>
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${debt.color} rounded-full transition-all duration-1000`}
                          style={{ width: `${debt.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-r from-primary/10 to-emerald-500/10 p-5 rounded-2xl text-center border border-primary/20">
                  <div className="text-3xl font-bold bg-gradient-to-r from-primary to-emerald-600 bg-clip-text text-transparent">8 months</div>
                  <div className="text-sm text-muted-foreground mt-1">Until debt-free</div>
                </div>
              </div>
            </div>

            {/* Floating Benefit Cards */}
            <div className="absolute -top-6 -right-6 bg-card p-4 rounded-2xl shadow-xl border border-border animate-float">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                  <ArrowRight className="h-5 w-5 text-white rotate-[-45deg]" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Interest Saved</div>
                  <div className="text-lg font-bold text-primary">$3,240</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-2xl shadow-xl border border-border animate-float" style={{ animationDelay: '1s' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Time Saved</div>
                  <div className="text-lg font-bold text-primary">2.3 years</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
