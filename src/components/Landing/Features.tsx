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
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Features = () => {
  const features = [
    {
      icon: Target,
      title: "Snowball Method",
      description: "Pay off smallest debts first for psychological wins and momentum building.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: TrendingDown,
      title: "Avalanche Strategy",
      description: "Tackle highest interest rates first to minimize total interest paid.",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: PieChart,
      title: "Visual Progress Tracking",
      description: "Beautiful charts and graphs to visualize your debt elimination journey.",
      color: "bg-green-50 text-green-600"
    },
    {
      icon: Calculator,
      title: "Payment Calculator",
      description: "Smart calculations showing interest vs principal for each payment.",
      color: "bg-orange-50 text-orange-600"
    },
    {
      icon: Calendar,
      title: "Automated Scheduling",
      description: "Set up automatic payment reminders and due date tracking.",
      color: "bg-red-50 text-red-600"
    },
    {
      icon: BarChart3,
      title: "Detailed Analytics",
      description: "Comprehensive reports on your payment history and projections.",
      color: "bg-indigo-50 text-indigo-600"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Powerful Tools for Debt Freedom
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our comprehensive suite of features helps you create, track, and optimize 
            your debt payment strategy for maximum efficiency.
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

        {/* All Features Button */}
        <div className="flex justify-center mt-12">
          <Link to="/features">
            <Button variant="hero" size="lg" className="group text-lg">
              Explore All Features
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        {/* Additional Feature Highlight */}
        <div className="mt-16 bg-gradient-primary rounded-3xl p-8 lg:p-12 text-center">
          <div className="max-w-4xl mx-auto">
            <Zap className="h-16 w-16 text-primary-foreground mx-auto mb-6" />
            <h3 className="text-3xl font-bold text-primary-foreground mb-4">
              Smart Automation Features
            </h3>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Let our intelligent system handle the calculations and tracking while you focus 
              on achieving your financial goals.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-primary-foreground">
              <div className="flex items-center justify-center gap-3">
                <Bell className="h-6 w-6" />
                <span className="font-medium">Payment Reminders</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Shield className="h-6 w-6" />
                <span className="font-medium">Secure & Private</span>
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