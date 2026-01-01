import { 
  Calculator, 
  PieChart, 
  Zap, 
  Shield, 
  Target, 
  TrendingDown,
  Calendar,
  Bell,
  BarChart3,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Features = () => {
  const features = [
    {
      icon: Target,
      title: "Snowball Method",
      description: "Pay off smallest debts first for psychological wins and momentum building.",
      color: "from-blue-500 to-indigo-600",
      bgLight: "bg-blue-50 dark:bg-blue-950/30",
      textColor: "text-blue-600 dark:text-blue-400"
    },
    {
      icon: TrendingDown,
      title: "Avalanche Strategy",
      description: "Tackle highest interest rates first to minimize total interest paid.",
      color: "from-purple-500 to-pink-600",
      bgLight: "bg-purple-50 dark:bg-purple-950/30",
      textColor: "text-purple-600 dark:text-purple-400"
    },
    {
      icon: Zap,
      title: "AI Dynamic",
      description: "Advanced algorithm finds the optimal path by analyzing all combinations.",
      color: "from-emerald-500 to-teal-600",
      bgLight: "bg-emerald-50 dark:bg-emerald-950/30",
      textColor: "text-emerald-600 dark:text-emerald-400"
    },
    {
      icon: PieChart,
      title: "Visual Progress Tracking",
      description: "Beautiful charts and graphs to visualize your debt elimination journey.",
      color: "from-green-500 to-emerald-600",
      bgLight: "bg-green-50 dark:bg-green-950/30",
      textColor: "text-green-600 dark:text-green-400"
    },
    {
      icon: Calculator,
      title: "Payment Calculator",
      description: "Smart calculations showing interest vs principal for each payment.",
      color: "from-orange-500 to-amber-600",
      bgLight: "bg-orange-50 dark:bg-orange-950/30",
      textColor: "text-orange-600 dark:text-orange-400"
    },
    {
      icon: Calendar,
      title: "Automated Scheduling",
      description: "Set up automatic payment reminders and due date tracking.",
      color: "from-red-500 to-rose-600",
      bgLight: "bg-red-50 dark:bg-red-950/30",
      textColor: "text-red-600 dark:text-red-400"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50/80 to-gray-100/50 dark:from-slate-950/50 dark:to-gray-950/30 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute right-0 top-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-blue-200/20 dark:bg-blue-800/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Powerful Tools</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Everything You Need for Debt Freedom
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our comprehensive suite of features helps you create, track, and optimize 
            your debt payment strategy for maximum efficiency.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-3xl" 
                  style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }} />
                <div className="relative bg-card rounded-3xl border border-border p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.color} mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Learn more</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA to Features Page */}
        <div className="text-center">
          <Link to="/features">
            <Button size="lg" className="bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90 text-primary-foreground px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              Explore All Features
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>

        {/* Additional Feature Highlight */}
        <div className="mt-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-emerald-500/20 rounded-3xl blur-xl" />
          <div className="relative bg-gradient-to-r from-primary to-emerald-600 rounded-3xl p-10 lg:p-14 overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
            </div>
            
            <div className="relative z-10 max-w-4xl mx-auto text-center">
              <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Zap className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Smart Automation Features
              </h3>
              <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                Let our intelligent system handle the calculations and tracking while you focus 
                on achieving your financial goals.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { icon: Bell, label: "Payment Reminders" },
                  { icon: Shield, label: "Secure & Private" },
                  { icon: BarChart3, label: "Real-time Updates" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-center gap-3 p-4 bg-white/10 backdrop-blur-sm rounded-xl">
                    <item.icon className="h-6 w-6 text-white" />
                    <span className="font-medium text-white">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
