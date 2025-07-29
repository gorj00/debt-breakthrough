import { 
  Calculator, 
  PieChart, 
  Zap, 
  Shield, 
  Target, 
  TrendingDown,
  Calendar,
  Bell,
  BarChart3
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Target,
      title: "Debt Snowball",
      description: "Start small and build momentum - like a snowball rolling downhill, but way more satisfying than winter sports.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: TrendingDown,
      title: "Debt Avalanche",
      description: "Attack high-interest debt first - like Marie Kondo, but for your finances. Does this debt spark joy? No? Gone!",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: PieChart,
      title: "Progress Eye Candy",
      description: "Charts so pretty, you'll actually want to check your debt progress. Yes, we made math look good.",
      color: "bg-green-50 text-green-600"
    },
    {
      icon: Calculator,
      title: "Smart Calculator",
      description: "Does the math so you don't have to. Because let's be honest, you came here to escape numbers, not embrace them.",
      color: "bg-orange-50 text-orange-600"
    },
    {
      icon: Calendar,
      title: "Never Miss a Beat",
      description: "Automated reminders that are actually helpful, not like those 47 notifications from that fitness app you ignore.",
      color: "bg-red-50 text-red-600"
    },
    {
      icon: BarChart3,
      title: "Nerdy Analytics",
      description: "Deep insights for the data lovers and simple summaries for everyone else. We don't judge your preference.",
      color: "bg-indigo-50 text-indigo-600"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Tools That Actually Work
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            No boring financial jargon here. Just simple, effective tools that help you 
            kick debt to the curb faster than you can say "financial freedom."
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className="group p-6 bg-card rounded-2xl border border-border hover:shadow-elegant transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`inline-flex p-3 rounded-xl ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional Feature Highlight */}
        <div className="mt-16 bg-gradient-primary rounded-3xl p-8 lg:p-12 text-center">
          <div className="max-w-4xl mx-auto">
            <Zap className="h-16 w-16 text-primary-foreground mx-auto mb-6" />
            <h3 className="text-3xl font-bold text-primary-foreground mb-4">
              The Magic Happens Here
            </h3>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Sit back, relax, and let our system do the heavy lifting. You focus on living your best life 
              while we crunch the numbers and keep you on track.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-primary-foreground">
              <div className="flex items-center justify-center gap-3">
                <Bell className="h-6 w-6" />
                <span className="font-medium">Gentle Nudges</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Shield className="h-6 w-6" />
                <span className="font-medium">Fort Knox Level Security</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Zap className="h-6 w-6" />
                <span className="font-medium">Real-time Updates</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;