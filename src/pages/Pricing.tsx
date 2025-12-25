import Header from "@/components/Landing/Header";
import Footer from "@/components/Landing/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Check, X, Sparkles, Mail, Trophy } from "lucide-react";

// Features that should show progress bars with percentage values for visual display
const progressFeatures: Record<string, { free: number; plus: number; pro: number }> = {
  "Lifetime Plans": { free: 20, plus: 50, pro: 100 },
  "Debts per Plan": { free: 25, plus: 55, pro: 100 },
  "Max Plan Size": { free: 30, plus: 60, pro: 100 },
};

interface PricingFeature {
  name: string;
  free: string | boolean;
  plus: string | boolean;
  pro: string | boolean;
}

const features: PricingFeature[] = [
  { name: "Snowball and Avalanche Strategy", free: true, plus: true, pro: true },
  { name: "Lifetime Plans", free: "1", plus: "3", pro: "Unlimited - 20/month" },
  { name: "Debts per Plan", free: "3", plus: "7", pro: "40" },
  { name: "Max Plan Size", free: "$25,000", plus: "$150,000", pro: "Unlimited" },
  { name: "Export", free: false, plus: "CSV, PDF", pro: "CSV, PDF, Excel, Google Sheet" },
  { name: "Auto-payment", free: false, plus: true, pro: true },
  { name: "Changing Plan Strategy", free: false, plus: true, pro: true },
  { name: "Custom Payments", free: false, plus: true, pro: true },
  { name: "Plan Snapshots", free: false, plus: true, pro: true },
  { name: "Calendar Sync", free: false, plus: true, pro: true },
  { name: "Individual Debt Amortization", free: false, plus: true, pro: true },
  { name: "Email notifications", free: false, plus: true, pro: true },
  { name: "SMS/Whatsapp notifications", free: false, plus: false, pro: true },
  { name: "Multi-currency plan", free: false, plus: false, pro: true },
  { name: "Milestone Rewards", free: false, plus: false, pro: true },
  { name: "Share plan via password", free: false, plus: false, pro: true },
  { name: "Monthly expert consultation", free: false, plus: false, pro: true },
  { name: "Milestone Rewards", free: false, plus: false, pro: true },
  { name: "AI Dynamic Strategy", free: false, plus: false, pro: true },
];

const PricingTier = ({
  name,
  price,
  description,
  tierKey,
  popular = false,
}: {
  name: string;
  price: string;
  description: string;
  tierKey: "free" | "plus" | "pro";
  popular?: boolean;
}) => {
  return (
    <Card
      className={`relative flex flex-col h-full transition-all duration-300 hover:shadow-xl bg-white/95 backdrop-blur-md ${
        popular ? "border-primary shadow-elegant ring-2 ring-primary/20" : "border-white/50 hover:border-primary/50"
      }`}
    >
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-gradient-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
            Most Popular
          </span>
        </div>
      )}
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-xl font-bold text-foreground">{name}</CardTitle>
        <div className="mt-4">
          <span className="text-4xl font-bold text-foreground">{price}</span>
          {price !== "Free" && <span className="text-muted-foreground ml-1">/month</span>}
        </div>
        <CardDescription className="mt-2">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <ul className="space-y-3 flex-1">
          {features.map((feature) => {
            const value = feature[tierKey];
            const isIncluded = value === true || (typeof value === "string" && value !== "false");
            const isBoolean = typeof value === "boolean";

            return (
              <li key={feature.name} className="flex items-start gap-3">
                {isIncluded ? (
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                ) : (
                  <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="h-3 w-3 text-muted-foreground" />
                  </div>
                )}
                <div className="flex-1">
                  <span className={`text-sm ${isIncluded ? "text-foreground" : "text-muted-foreground"}`}>
                    {feature.name}
                    {!isBoolean && typeof value === "string" && (
                      <span className="ml-1 font-medium text-primary">({value})</span>
                    )}
                  </span>
                  {progressFeatures[feature.name] && (
                    <div className="mt-1.5">
                      <Progress value={progressFeatures[feature.name][tierKey]} className="h-2" />
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <Button
          className={`w-full mt-6 ${popular ? "bg-gradient-primary hover:opacity-90" : ""}`}
          variant={popular ? "default" : "outline"}
        >
          {tierKey === "free" ? "Get Started Free" : "Subscribe Now"}
        </Button>
      </CardContent>
    </Card>
  );
};

const Pricing = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Main content with background */}
      <div className="flex-1 relative">
        {/* Background Image with Green Filter */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070')`,
            }}
          />
          {/* Green gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-[hsl(145,63%,32%)]/80 via-[hsl(145,50%,30%)]/75 to-[hsl(145,40%,25%)]/80" />
        </div>

        <main className="pt-24 pb-16 relative z-10">
          {/* Hero Section */}
          <section className="container mx-auto px-4 text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-6 border border-white/20">
              <Sparkles className="h-4 w-4" />
              Simple, Transparent Pricing
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Choose Your Path to{" "}
              <span className="text-[hsl(145,70%,70%)]">Financial Freedom</span>
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Start for free and upgrade as you grow. All plans include our core debt management features.
            </p>
          </section>

          {/* Pricing Cards */}
          <section className="container mx-auto px-4 mb-20">
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <PricingTier
                name="Free"
                price="Free"
                description="Perfect for getting started with debt management"
                tierKey="free"
              />
              <PricingTier
                name="Plus"
                price="$15"
                description="For those serious about paying off larger debt faster"
                tierKey="plus"
                popular
              />
              <PricingTier
                name="Pro"
                price="$100"
                description="Complex financial situations or for financial advisors creating many plans for others"
                tierKey="pro"
              />
            </div>
          </section>

          {/* Pro AI Feature Highlight */}
          <section className="container mx-auto px-4 mb-20">
            <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-md rounded-2xl p-8 border border-primary/20 shadow-xl">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 bg-gradient-to-br from-[hsl(145,60%,50%)] to-[hsl(145,60%,35%)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">AI-Powered Dynamic Strategy</h3>
                  <p className="text-muted-foreground">
                    Pro subscribers get access to our advanced AI that creates personalized debt payoff strategies that
                    surpass traditional snowball and avalanche methods. Our algorithm analyzes your unique financial
                    situation to optimize your payoff timeline and save you more money.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Milestone Rewards Highlight */}
          <section className="container mx-auto px-4 mb-20">
            <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-md rounded-2xl p-8 border border-amber-500/30 shadow-xl">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Milestone Rewards</h3>
                  <p className="text-muted-foreground mb-4">
                    Pro subscribers are eligible for cash rewards as they hit key milestones on their debt-free journey.
                    Simply prove you're following your plan by submitting payment confirmations to claim your rewards.
                  </p>
                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="bg-amber-50 rounded-lg px-4 py-2 border border-amber-200">
                      <span className="text-sm text-muted-foreground">6 months</span>
                      <p className="font-bold text-amber-600">$50 USD</p>
                    </div>
                    <div className="bg-amber-50 rounded-lg px-4 py-2 border border-amber-200">
                      <span className="text-sm text-muted-foreground">9 months</span>
                      <p className="font-bold text-amber-600">$100 USD</p>
                    </div>
                    <div className="bg-amber-50 rounded-lg px-4 py-2 border border-amber-200">
                      <span className="text-sm text-muted-foreground">12 months</span>
                      <p className="font-bold text-amber-600">$150 USD</p>
                    </div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4 border border-border">
                    <p className="text-sm font-medium text-foreground mb-2">Requirements</p>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-amber-600" />
                        Active Pro subscription for at least 12 months
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-amber-600" />
                        Applicable each year
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-amber-600" />
                        Minimum of 2 debts in your payoff plan
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-amber-600" />
                        Original plan size of at least $50,000
                      </li>
                    </ul>
                  </div>
                  <p className="text-muted-foreground text-sm mt-4">
                    <em>
                      In case of financial advisors, milestone rewards are applied in a form of Owino subscription
                      discount.
                    </em>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Enterprise/Custom Section */}
          <section className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white/90 backdrop-blur-md rounded-2xl border-2 border-dashed border-primary/30 p-8 text-center shadow-xl">
                <h3 className="text-2xl font-bold text-foreground mb-3">Need a Custom Solution?</h3>
                <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                  For financial advisors needing more than 20 new plans monthly, enterprises, or unique requirements
                  (auto-sync with banks, enrolling employees, handling the actual monetary transactions, etc.), we offer
                  tailored plans with custom limits, dedicated support, and advanced integrations.
                </p>
                <Button variant="outline" size="lg" className="gap-2">
                  <Mail className="h-4 w-4" />
                  Contact Us
                </Button>
              </div>
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Pricing;
