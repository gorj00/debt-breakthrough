import { Button } from "@/components/ui/button";
import { ArrowRight, CreditCard, TrendingDown, Target } from "lucide-react";
import { useNavigate } from "react-router-dom";
const heroImage = "/lovable-uploads/41de47ed-b46e-4405-af99-a79202a87dde.png";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-subtle overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop")',
          mask: 'linear-gradient(135deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.1) 25%, rgba(0,0,0,0) 50%)',
          WebkitMask: 'linear-gradient(135deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.1) 25%, rgba(0,0,0,0) 50%)'
        }}
      ></div>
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
                End the stress of overwhelming bills with proven debt management strategies. 
                Track your progress, optimize payments, and build lasting financial confidence.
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
                alt="Woman stressed about debt and bills"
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

    </section>
  );
};

export default Hero;