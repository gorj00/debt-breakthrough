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

// BACKGROUND OPTION: Set to 1 for image background, 2 for graphics background
const BACKGROUND_OPTION = 1 as number;

const BackgroundOption1 = () => (
  <div className="absolute inset-0 z-0">
    <div 
      className="absolute inset-0 bg-cover bg-center opacity-60"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070')`,
      }}
    />
    {/* Green gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-br from-[hsl(145,65%,42%)]/80 via-[hsl(145,55%,38%)]/75 to-[hsl(145,50%,35%)]/80" />
  </div>
);

const BackgroundOption2 = () => (
  <div className="absolute inset-0 z-0 overflow-hidden">
    {/* Base gradient - rich green tones */}
    <div className="absolute inset-0 bg-gradient-to-br from-[hsl(145,45%,25%)] via-[hsl(150,40%,22%)] to-[hsl(155,35%,18%)]" />
    
    {/* Mesh gradient orbs for depth */}
    <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-[hsl(145,50%,35%)]/40 rounded-full blur-[120px]" />
    <div className="absolute -bottom-60 -right-40 w-[700px] h-[700px] bg-[hsl(155,45%,28%)]/50 rounded-full blur-[140px]" />
    <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[hsl(140,55%,40%)]/20 rounded-full blur-[100px]" />
    
    {/* Subtle noise texture overlay */}
    <div 
      className="absolute inset-0 opacity-[0.15]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }}
    />
    
    {/* Elegant thin lines pattern */}
    <div 
      className="absolute inset-0 opacity-[0.04]"
      style={{
        backgroundImage: `
          linear-gradient(135deg, transparent 45%, hsl(145,60%,60%) 45%, hsl(145,60%,60%) 46%, transparent 46%),
          linear-gradient(45deg, transparent 45%, hsl(145,60%,60%) 45%, hsl(145,60%,60%) 46%, transparent 46%)
        `,
        backgroundSize: '80px 80px'
      }}
    />
    
    {/* Floating geometric elements */}
    <div className="absolute top-[15%] left-[8%] w-1 h-32 bg-gradient-to-b from-[hsl(145,60%,55%)]/30 to-transparent rounded-full" />
    <div className="absolute top-[25%] right-[12%] w-1 h-48 bg-gradient-to-b from-[hsl(145,60%,55%)]/20 to-transparent rounded-full" />
    <div className="absolute bottom-[20%] left-[15%] w-1 h-40 bg-gradient-to-t from-[hsl(145,60%,55%)]/25 to-transparent rounded-full" />
    
    {/* Subtle ring accents */}
    <div className="absolute top-[20%] right-[20%] w-64 h-64 border border-[hsl(145,50%,50%)]/10 rounded-full" />
    <div className="absolute bottom-[25%] left-[10%] w-48 h-48 border border-[hsl(145,50%,50%)]/8 rounded-full" />
    <div className="absolute top-[60%] right-[8%] w-32 h-32 border border-[hsl(145,50%,50%)]/12 rounded-full" />
    
    {/* Corner accent gradients */}
    <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-[hsl(145,55%,45%)]/15 to-transparent" />
    <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-[hsl(150,50%,30%)]/20 to-transparent" />
    
    {/* Subtle highlight line at top */}
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[hsl(145,60%,60%)]/30 to-transparent" />
  </div>
);

const Pricing = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Main content with background */}
      <div className="flex-1 relative">
        {/* Background - Toggle between options */}
        {BACKGROUND_OPTION === 1 ? <BackgroundOption1 /> : <BackgroundOption2 />}

        <main className="pt-24 pb-16 relative z-10">
          {/* Hero Section */}
          <section className="container mx-auto px-4 text-center mb-16">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 border ${
              BACKGROUND_OPTION === 1 
                ? "bg-white/10 backdrop-blur-sm text-white border-white/20" 
                : "bg-[hsl(145,50%,35%)]/10 text-[hsl(145,50%,30%)] border-[hsl(145,50%,35%)]/20"
            }`}>
              <Sparkles className="h-4 w-4" />
              Simple, Transparent Pricing
            </div>
            <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${
              BACKGROUND_OPTION === 1 ? "text-white" : "text-foreground"
            }`}>
              Choose Your Path to{" "}
              <span className={BACKGROUND_OPTION === 1 ? "text-[hsl(145,70%,70%)]" : "text-primary"}>Financial Freedom</span>
            </h1>
            <p className={`text-lg max-w-2xl mx-auto ${
              BACKGROUND_OPTION === 1 ? "text-white/80" : "text-muted-foreground"
            }`}>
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
            <div className="max-w-3xl mx-auto relative group">
              {/* Gradient border effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-r from-slate-300 via-slate-400 to-slate-300 rounded-2xl opacity-30 blur-sm group-hover:opacity-50 transition-opacity" />
              <div className="relative bg-gradient-to-br from-white via-white to-primary/5 rounded-2xl p-8 shadow-2xl overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-primary/5 to-transparent rounded-tr-full" />
                
                <div className="flex items-start gap-5 relative z-10">
                  <div className="h-14 w-14 bg-gradient-to-br from-primary to-[hsl(145,60%,30%)] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/30">
                    <Sparkles className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-3">AI-Powered Dynamic Strategy</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Pro subscribers get access to our advanced AI that creates personalized debt payoff strategies that
                      surpass traditional snowball and avalanche methods. Our algorithm analyzes your unique financial
                      situation to optimize your payoff timeline and save you more money.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Milestone Rewards Highlight */}
          <section className="container mx-auto px-4 mb-20">
            <div className="max-w-3xl mx-auto relative group">
              {/* Gradient border effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 rounded-2xl opacity-70 blur-sm group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-gradient-to-br from-white via-white to-amber-50 rounded-2xl p-8 shadow-2xl overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-amber-100/50 to-transparent rounded-bl-full" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-amber-50 to-transparent rounded-tr-full" />
                
                <div className="flex items-start gap-5 relative z-10">
                  <div className="h-14 w-14 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-amber-500/30">
                    <Trophy className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-3">Milestone Rewards</h3>
                    <p className="text-muted-foreground mb-5 leading-relaxed">
                      Pro subscribers are eligible for cash rewards as they hit key milestones on their debt-free journey.
                      Simply prove you're following your plan by submitting payment confirmations to claim your rewards.
                    </p>
                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-xl px-5 py-3 border border-amber-200/50 shadow-sm">
                        <span className="text-xs uppercase tracking-wide text-amber-700/70 font-medium">6 months</span>
                        <p className="font-bold text-xl text-amber-600">$50 USD</p>
                      </div>
                      <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-xl px-5 py-3 border border-amber-200/50 shadow-sm">
                        <span className="text-xs uppercase tracking-wide text-amber-700/70 font-medium">9 months</span>
                        <p className="font-bold text-xl text-amber-600">$100 USD</p>
                      </div>
                      <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-xl px-5 py-3 border border-amber-200/50 shadow-sm">
                        <span className="text-xs uppercase tracking-wide text-amber-700/70 font-medium">12 months</span>
                        <p className="font-bold text-xl text-amber-600">$150 USD</p>
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-xl p-5 border border-slate-200/50">
                      <p className="text-sm font-semibold text-foreground mb-3">Requirements</p>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-center gap-3">
                          <div className="h-5 w-5 rounded-full bg-amber-100 flex items-center justify-center">
                            <Check className="h-3 w-3 text-amber-600" />
                          </div>
                          Active Pro subscription for at least 12 months
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="h-5 w-5 rounded-full bg-amber-100 flex items-center justify-center">
                            <Check className="h-3 w-3 text-amber-600" />
                          </div>
                          Applicable each year
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="h-5 w-5 rounded-full bg-amber-100 flex items-center justify-center">
                            <Check className="h-3 w-3 text-amber-600" />
                          </div>
                          Minimum of 2 debts in your payoff plan
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="h-5 w-5 rounded-full bg-amber-100 flex items-center justify-center">
                            <Check className="h-3 w-3 text-amber-600" />
                          </div>
                          Original plan size of at least $50,000
                        </li>
                      </ul>
                    </div>
                    <p className="text-muted-foreground text-sm mt-4 italic">
                      In case of financial advisors, milestone rewards are applied in a form of Owino subscription discount.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Enterprise/Custom Section */}
          <section className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto relative group">
              {/* Gradient border effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-r from-slate-300 via-slate-400 to-slate-300 rounded-2xl opacity-50 blur-sm group-hover:opacity-70 transition-opacity" />
              <div className="relative bg-gradient-to-br from-white via-slate-50/50 to-slate-100/30 rounded-2xl p-10 shadow-2xl overflow-hidden text-center">
                {/* Decorative elements */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-gradient-to-b from-primary/5 to-transparent rounded-b-full" />
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-tl from-slate-100 to-transparent rounded-full" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-tr from-slate-100 to-transparent rounded-full" />
                
                <div className="relative z-10">
                  <div className="h-16 w-16 bg-gradient-to-br from-slate-600 to-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Mail className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Need a Custom Solution?</h3>
                  <p className="text-muted-foreground mb-8 max-w-lg mx-auto leading-relaxed">
                    For financial advisors needing more than 20 new plans monthly, enterprises, or unique requirements
                    (auto-sync with banks, enrolling employees, handling the actual monetary transactions, etc.), we offer
                    tailored plans with custom limits, dedicated support, and advanced integrations.
                  </p>
                  <Button size="lg" className="gap-2 bg-gradient-to-r from-slate-700 to-slate-900 hover:from-slate-800 hover:to-slate-950 text-white shadow-lg shadow-slate-500/20">
                    <Mail className="h-4 w-4" />
                    Contact Us
                  </Button>
                </div>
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
