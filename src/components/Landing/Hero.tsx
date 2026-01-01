import { Button } from "@/components/ui/button";
import { ArrowRight, CreditCard, TrendingDown, Target, Sparkles, Zap, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
const heroImage = "/lovable-uploads/41de47ed-b46e-4405-af99-a79202a87dde.png";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Bold gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-primary/30 to-emerald-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-purple-500/20 to-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-blue-500/10 via-transparent to-indigo-500/10 rounded-full blur-3xl" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-white/80">Smart Debt Management</span>
            </div>

            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-bold text-white leading-[1.1]">
                Take Control of Your
                <span className="block mt-2 bg-gradient-to-r from-primary via-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Debt Journey
                </span>
              </h1>
              <p className="text-xl text-white/60 leading-relaxed max-w-lg">
                End the stress of overwhelming bills with proven debt management strategies. Track your progress,
                optimize payments, and build lasting financial confidence.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Target, label: "Snowball Method", gradient: "from-blue-500 to-indigo-600" },
                { icon: TrendingDown, label: "Avalanche Strategy", gradient: "from-purple-500 to-pink-600" },
                { icon: Zap, label: "AI Dynamic", gradient: "from-emerald-500 to-teal-600" }
              ].map((feature, i) => (
                <div key={i} className="group flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2.5 rounded-full border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                  <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${feature.gradient} flex items-center justify-center`}>
                    <feature.icon className="h-3.5 w-3.5 text-white" />
                  </div>
                  <span className="text-sm font-medium text-white/80">{feature.label}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                className="group bg-gradient-to-r from-primary to-emerald-500 hover:from-primary/90 hover:to-emerald-500/90 text-white border-0 px-8 py-6 text-lg rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
                onClick={() => navigate("/payment-plan/1")}
              >
                Start Your Journey
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white px-8 py-6 text-lg rounded-xl backdrop-blur-sm"
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {[
                { value: "$500K+", label: "Debt Eliminated", gradient: "from-primary to-emerald-400" },
                { value: "1,000+", label: "Success Stories", gradient: "from-purple-400 to-pink-400" },
                { value: "85%", label: "Faster Payoff", gradient: "from-blue-400 to-indigo-400" }
              ].map((stat, i) => (
                <div key={i} className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                  <div className={`text-2xl lg:text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/50 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            {/* Glow behind image */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-emerald-500/20 rounded-3xl blur-2xl scale-95" />
            
            <div className="relative">
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm p-3 rounded-3xl border border-white/10 shadow-2xl">
                <img
                  src={heroImage}
                  alt="Woman managing finances with confidence"
                  className="w-full h-auto rounded-2xl"
                />
                <div className="absolute inset-3 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent rounded-2xl pointer-events-none"></div>
              </div>

              {/* Floating Cards */}
              <div
                className="absolute -top-6 -right-6 bg-card/90 backdrop-blur-md p-5 rounded-2xl shadow-2xl border border-border animate-float"
                style={{ animationDelay: "1s" }}
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                    <TrendingDown className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Interest Saved</div>
                    <div className="text-2xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">+$2,340</div>
                  </div>
                </div>
              </div>

              <div
                className="absolute -bottom-6 -left-6 bg-card/90 backdrop-blur-md p-5 rounded-2xl shadow-2xl border border-border animate-float"
                style={{ animationDelay: "2s" }}
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
                    <Target className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Progress</div>
                    <div className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-600 bg-clip-text text-transparent">67%</div>
                  </div>
                </div>
              </div>

              {/* New floating card - top left */}
              <div
                className="absolute top-1/4 -left-12 bg-card/90 backdrop-blur-md p-4 rounded-xl shadow-2xl border border-border animate-float hidden lg:block"
                style={{ animationDelay: "0.5s" }}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">Card paid off!</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
