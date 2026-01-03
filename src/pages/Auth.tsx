import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";
import owinoLogo from "@/assets/owino-logo.png";
import loginBgOption3 from "@/assets/login-bg-option3.jpg";
import loginBgOption4 from "@/assets/login-bg-option4.jpg";
import loginBgOption5 from "@/assets/login-bg-option5.jpg";
import loginBgOption6 from "@/assets/login-bg-option6.jpg";

// BACKGROUND OPTION: Set to 1, 2, 3, 4, 5, or 6 to change background image
const BACKGROUND_OPTION: number = 1;

const backgroundImages: Record<number, { url: string; flip: boolean; isImport?: boolean }> = {
  1: {
    url: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070",
    flip: false,
  },
  2: {
    url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070",
    flip: true,
  },
  3: {
    url: loginBgOption3,
    flip: false,
    isImport: true,
  },
  4: {
    url: loginBgOption4,
    flip: false,
    isImport: true,
  },
  5: {
    url: loginBgOption5,
    flip: false,
    isImport: true,
  },
  6: {
    url: loginBgOption6,
    flip: false,
    isImport: true,
  },
};

const Auth = () => {
  const { isAuthenticated } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  // Get tier and period from query params
  const tier = searchParams.get("tier")?.toUpperCase() || "FREE";
  const period = searchParams.get("period")?.toUpperCase() || "MONTH";
  const error = searchParams.get("error");

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/plans');
    }
  }, [isAuthenticated, navigate]);

  const handleSSOLogin = (provider: "google" | "facebook" | "x") => {
    // If no tier/period params, assume FREE for new users or login for existing
    const tierParam = tier || "FREE";
    const periodParam = period || "MONTH";
    
    // Redirect to backend OAuth endpoint with tier and period
    // Currently only Google is implemented
    if (provider === "google") {
      window.location.href = `${import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"}/api/auth/login/google?tier=${tierParam}&period=${periodParam}`;
    } else {
      // TODO: Implement Facebook and X OAuth
      console.log(`${provider} login not yet implemented`);
    }
  };

  const currentBg = backgroundImages[BACKGROUND_OPTION] || backgroundImages[3];
  
  // Determine if this is a signup (has tier/period) or login (no params)
  const isSignup = searchParams.has("tier") || searchParams.has("period");
  const pageTitle = isSignup ? "Create Your Account" : "Welcome Back";
  const pageDescription = isSignup 
    ? "Choose your sign-in method to get started" 
    : "Sign in to continue your debt-free journey";

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background with green overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className={`absolute inset-0 bg-cover bg-center ${currentBg.flip ? "scale-x-[-1]" : ""}`}
          style={{
            backgroundImage: `url('${currentBg.url}')`,
          }}
        />
        {/* Green gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(145,65%,42%)]/85 via-[hsl(145,55%,38%)]/80 to-[hsl(145,50%,35%)]/85" />

        {/* Decorative elements */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/4 w-40 h-40 bg-white/3 rounded-full blur-2xl" />
      </div>

      {/* Auth Card */}
      <Card className="relative z-10 w-full max-w-md mx-4 bg-white/95 backdrop-blur-xl shadow-2xl border-0 overflow-hidden">
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-[hsl(145,70%,50%)] to-primary" />

        <CardHeader className="text-center pt-10 pb-6">
          {/* Logo */}
          <Link to="/" className="inline-flex justify-center mb-6 group">
            <img src={owinoLogo} alt="Owino" className="h-10 transition-transform duration-300 group-hover:scale-105" />
          </Link>

          <h1 className="text-2xl font-bold text-foreground mb-2">{pageTitle}</h1>
          <p className="text-muted-foreground text-sm">{pageDescription}</p>
          
          {/* Show selected plan info if signup */}
          {isSignup && (
            <div className="mt-6 relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 rounded-xl blur-sm opacity-50"></div>
              <div className="relative p-5 bg-gradient-to-br from-white via-primary/5 to-background border border-primary/30 rounded-xl shadow-lg backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-[hsl(145,60%,30%)] flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/30">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="text-base font-bold text-foreground">
                        {tier} Plan Selected
                      </span>
                      <span className="text-xs font-semibold text-primary bg-primary/15 px-2.5 py-1 rounded-full border border-primary/20">
                        {period === "YEAR" ? "Yearly" : "Monthly"}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-sm text-foreground font-medium leading-snug">
                        {tier === "FREE" 
                          ? "You'll be registered with a free account"
                          : "You'll be registered and redirected to our secure payment gateway"}
                      </p>
                      {tier !== "FREE" && (
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <svg className="h-3.5 w-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                          <span>Secure payment processing via Stripe</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardHeader>

        <CardContent className="pb-10 px-8">
          {/* Error message */}
          {error && (
            <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
              <p className="text-sm text-destructive">
                {error === 'authentication_failed' && 'Authentication failed. Please try again.'}
                {error === 'missing_tokens' && 'Authentication incomplete. Please try again.'}
                {!error.includes('_') && error}
              </p>
            </div>
          )}
          
          {/* SSO Buttons */}
          <div className="space-y-4">
            {/* Google */}
            <Button
              onClick={() => handleSSOLogin("google")}
              variant="outline"
              className="w-full h-12 text-foreground bg-white hover:bg-gray-50 border-gray-200 hover:border-gray-300 shadow-sm hover:shadow transition-all duration-200 group"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="font-medium relative z-10">Continue with Google</span>
              {isSignup && tier !== "FREE" && (
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              )}
            </Button>

            {/* Facebook */}
            <Button
              onClick={() => handleSSOLogin("facebook")}
              variant="outline"
              disabled
              className="w-full h-12 text-foreground bg-white hover:bg-gray-50 border-gray-200 hover:border-gray-300 shadow-sm hover:shadow transition-all duration-200 group opacity-50 cursor-not-allowed"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span className="font-medium">Continue with Facebook</span>
              <span className="ml-2 text-xs text-muted-foreground">(Coming Soon)</span>
            </Button>

            {/* X (Twitter) */}
            <Button
              onClick={() => handleSSOLogin("x")}
              variant="outline"
              disabled
              className="w-full h-12 text-foreground bg-white border-gray-200 shadow-sm transition-all duration-200 opacity-50 cursor-not-allowed"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span className="font-medium">Continue with X</span>
              <span className="ml-2 text-xs text-muted-foreground">(Coming Soon)</span>
            </Button>
          </div>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-4 text-muted-foreground">Secure authentication</span>
            </div>
          </div>

          {/* Footer text */}
          <p className="text-center text-xs text-muted-foreground leading-relaxed">
            By continuing, you agree to our{" "}
            <a href="#" className="text-primary hover:underline font-medium">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-primary hover:underline font-medium">
              Privacy Policy
            </a>
          </p>

          {/* Back to home link */}
          <div className="mt-8 text-center">
            <Link
              to="/"
              className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to home
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Bottom attribution */}
      <div className="absolute bottom-6 left-0 right-0 text-center z-10">
        <p className="text-white/60 text-xs">© 2024 Owino. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Auth;

