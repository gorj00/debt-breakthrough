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

      {/* Enhanced Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Primary gradient orbs - more visible */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/15 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/12 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        
        {/* Drifting orbs - more visible */}
        <div className="absolute top-1/3 right-1/3 w-32 h-32 bg-primary-glow/20 rounded-full blur-2xl animate-drift"></div>
        <div className="absolute bottom-1/3 left-1/2 w-48 h-48 bg-primary-light/15 rounded-full blur-3xl animate-drift" style={{ animationDelay: '10s' }}></div>
        
        {/* Additional colorful orbs */}
        <div className="absolute top-16 right-16 w-24 h-24 bg-blue-400/10 rounded-full blur-xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-16 left-16 w-36 h-36 bg-purple-400/8 rounded-full blur-2xl animate-pulse-slow" style={{ animationDelay: '3s' }}></div>
        
        {/* Rotating ring - more visible */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-20">
          <div className="w-full h-full border border-primary/20 rounded-full animate-rotate-slow"></div>
        </div>
        
        {/* Floating particles - larger and more visible */}
        <div className="absolute top-20 left-20 w-3 h-3 bg-primary/60 rounded-full animate-float" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-40 right-32 w-2 h-2 bg-primary-glow/80 rounded-full animate-float" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute bottom-32 left-1/3 w-2.5 h-2.5 bg-primary/70 rounded-full animate-float" style={{ animationDelay: '3s' }}></div>
        <div className="absolute bottom-20 right-20 w-3 h-3 bg-primary-light/60 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-1/2 left-16 w-2 h-2 bg-blue-400/60 rounded-full animate-float" style={{ animationDelay: '2.5s' }}></div>
        <div className="absolute top-3/4 right-1/3 w-2 h-2 bg-purple-400/60 rounded-full animate-float" style={{ animationDelay: '5s' }}></div>
      </div>
    </section>
  );
};

export default Hero;