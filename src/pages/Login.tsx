import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Link } from "react-router-dom";
import owinoLogo from "@/assets/owino-logo.png";
import loginBgOption3 from "@/assets/login-bg-option3.jpg";
import loginBgOption4 from "@/assets/login-bg-option4.jpg";
import loginBgOption5 from "@/assets/login-bg-option5.jpg";
import loginBgOption6 from "@/assets/login-bg-option6.jpg";

// BACKGROUND OPTION: Set to 1, 2, 3, 4, 5, or 6 to change background image
// Option 1: Original - older professionals in conversation
// Option 2: Young professionals collaborating (flipped)
// Option 3: Male and female colleagues communicating in office
// Option 4: Person using financial calculator planning savings
// Option 5: Couple stressed about unpaid bills
// Option 6: Couple facing financial troubles in kitchen
const BACKGROUND_OPTION: number = 6;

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

const Login = () => {
  const handleGoogleLogin = () => {
    console.log("Google login clicked");
    // TODO: Implement Google OAuth
  };

  const handleFacebookLogin = () => {
    console.log("Facebook login clicked");
    // TODO: Implement Facebook OAuth
  };

  const handleXLogin = () => {
    console.log("X login clicked");
    // TODO: Implement X OAuth
  };

  const currentBg = backgroundImages[BACKGROUND_OPTION] || backgroundImages[3];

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

      {/* Login Card */}
      <Card className="relative z-10 w-full max-w-md mx-4 bg-white/95 backdrop-blur-xl shadow-2xl border-0 overflow-hidden">
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-[hsl(145,70%,50%)] to-primary" />

        <CardHeader className="text-center pt-10 pb-6">
          {/* Logo */}
          <Link to="/" className="inline-flex justify-center mb-6 group">
            <img src={owinoLogo} alt="Owino" className="h-10 transition-transform duration-300 group-hover:scale-105" />
          </Link>

          <h1 className="text-2xl font-bold text-foreground mb-2">Welcome Back</h1>
          <p className="text-muted-foreground text-sm">Sign in to continue your debt-free journey</p>
        </CardHeader>

        <CardContent className="pb-10 px-8">
          {/* SSO Buttons */}
          <div className="space-y-4">
            {/* Google */}
            <Button
              onClick={handleGoogleLogin}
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
              <span className="font-medium">Continue with Google</span>
            </Button>

            {/* Facebook */}
            <Button
              onClick={handleFacebookLogin}
              variant="outline"
              className="w-full h-12 text-foreground bg-white hover:bg-gray-50 border-gray-200 hover:border-gray-300 shadow-sm hover:shadow transition-all duration-200 group"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span className="font-medium">Continue with Facebook</span>
            </Button>

            {/* X (Twitter) */}
            <Button
              onClick={handleXLogin}
              variant="outline"
              className="w-full h-12 text-foreground bg-white hover:bg-gray-50 border-gray-200 hover:border-gray-300 shadow-sm hover:shadow transition-all duration-200 group"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span className="font-medium">Continue with X</span>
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

export default Login;
