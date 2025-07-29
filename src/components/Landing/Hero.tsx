import { Button } from "@/components/ui/button";
import { ArrowRight, CreditCard, TrendingDown, Target } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-professional.jpg";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-subtle overflow-hidden">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Take Control of Your
                <span className="text-primary block">Debt Journey</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Master your finances with intelligent debt payment strategies. 
                Track progress, optimize payments, and achieve financial freedom faster.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-accent px-4 py-2 rounded-full">
                <Target className="h-4 w-4 text-accent-foreground" />
                <span className="text-sm font-medium text-accent-foreground">Snowball Method</span>
              </div>
              <div className="flex items-center gap-2 bg-accent px-4 py-2 rounded-full">
                <TrendingDown className="h-4 w-4 text-accent-foreground" />
                <span className="text-sm font-medium text-accent-foreground">Avalanche Strategy</span>
              </div>
              <div className="flex items-center gap-2 bg-accent px-4 py-2 rounded-full">
                <CreditCard className="h-4 w-4 text-accent-foreground" />
                <span className="text-sm font-medium text-accent-foreground">Smart Tracking</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="group" onClick={() => navigate('/payment-plan/1')}>
                Start Your Journey
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">$500K+</div>
                <div className="text-sm text-muted-foreground">Debt Eliminated</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">1,000+</div>
                <div className="text-sm text-muted-foreground">Success Stories</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">85%</div>
                <div className="text-sm text-muted-foreground">Faster Payoff</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative animate-float">
              <img
                src={heroImage}
                alt="Debt Management Dashboard"
                className="w-full h-auto rounded-2xl shadow-elegant"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-2xl"></div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 bg-card p-4 rounded-xl shadow-elegant animate-float" style={{ animationDelay: '1s' }}>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 bg-primary-light rounded-lg flex items-center justify-center">
                  <TrendingDown className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Interest Saved</div>
                  <div className="text-lg font-bold text-primary">$2,340</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-elegant animate-float" style={{ animationDelay: '2s' }}>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 bg-primary-light rounded-lg flex items-center justify-center">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Progress</div>
                  <div className="text-lg font-bold text-primary">67%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Large Background Animations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large floating currency symbols */}
        <div className="absolute top-20 -left-20 text-[200px] text-primary/8 animate-drift font-bold select-none">$</div>
        <div className="absolute bottom-20 -right-20 text-[180px] text-primary-glow/6 animate-drift font-bold select-none" style={{ animationDelay: '10s' }}>$</div>
        
        {/* Large animated progress rings */}
        <div className="absolute top-1/3 left-1/4 w-80 h-80 animate-rotate-slow opacity-10">
          <div className="w-full h-full border-4 border-primary/20 border-dashed rounded-full"></div>
          <div className="absolute inset-8 border-2 border-primary-glow/15 rounded-full"></div>
          <div className="absolute inset-16 border border-primary-light/10 rounded-full"></div>
        </div>
        
        {/* Large credit card shape */}
        <div className="absolute bottom-1/4 right-1/4 w-96 h-56 bg-gradient-to-r from-primary/5 to-primary-glow/5 rounded-2xl animate-float shadow-2xl border border-primary/10" style={{ animationDelay: '2s' }}>
          <div className="absolute top-4 left-4 w-12 h-8 bg-primary/20 rounded"></div>
          <div className="absolute bottom-4 left-4 space-y-1">
            <div className="w-48 h-1 bg-primary/15 rounded"></div>
            <div className="w-32 h-1 bg-primary/10 rounded"></div>
          </div>
        </div>
        
        {/* Large flowing wave */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5">
          <svg className="w-full h-full animate-pulse-slow" viewBox="0 0 1200 800" style={{ animationDelay: '1s' }}>
            <path d="M0,400 Q300,200 600,400 T1200,400 L1200,800 L0,800 Z" fill="url(#waveGradient)" />
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(145 63% 49%)" />
                <stop offset="50%" stopColor="hsl(145 63% 65%)" />
                <stop offset="100%" stopColor="hsl(145 48% 85%)" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        {/* Large geometric shapes suggesting growth */}
        <div className="absolute top-1/2 right-16 w-64 h-64 animate-pulse-slow opacity-8" style={{ animationDelay: '3s' }}>
          <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary-glow/5 transform rotate-45 rounded-lg"></div>
        </div>
        
        {/* Large chart bars suggesting progress */}
        <div className="absolute bottom-32 left-16 flex items-end space-x-4 animate-pulse-slow opacity-10" style={{ animationDelay: '4s' }}>
          <div className="w-8 h-24 bg-primary/20 rounded-t"></div>
          <div className="w-8 h-32 bg-primary-glow/20 rounded-t"></div>
          <div className="w-8 h-40 bg-primary/25 rounded-t"></div>
          <div className="w-8 h-48 bg-primary-light/20 rounded-t"></div>
          <div className="w-8 h-56 bg-primary/30 rounded-t"></div>
        </div>
        
        {/* Large target/goal symbol */}
        <div className="absolute top-16 right-1/3 w-48 h-48 animate-rotate-slow opacity-8">
          <div className="w-full h-full border-8 border-primary/15 rounded-full relative">
            <div className="absolute inset-8 border-4 border-primary-glow/15 rounded-full">
              <div className="absolute inset-8 border-2 border-primary/20 rounded-full">
                <div className="absolute inset-8 w-4 h-4 bg-primary/30 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;