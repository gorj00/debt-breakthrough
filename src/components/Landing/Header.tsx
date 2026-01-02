import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import owinoLogo from "@/assets/owino-logo.png";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleHashNavigation = (hash: string) => {
    if (location.pathname === "/") {
      // Already on home page, just scroll
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      // Navigate to home page with hash
      navigate(`/${hash}`);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={owinoLogo} alt="Owino" className="h-8" />
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/plans" className="text-muted-foreground hover:text-primary transition-colors">
              Plans
            </Link>
            <Link to="/features" className="text-muted-foreground hover:text-primary transition-colors">
              Features
            </Link>
            <button
              onClick={() => handleHashNavigation("#how-it-works")}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              How It Works
            </button>
            <Link to="/pricing" className="text-muted-foreground hover:text-primary transition-colors">
              Pricing
            </Link>
            <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
              Contact
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost" className="hidden sm:inline-flex">
                Sign In
              </Button>
            </Link>
            <Link to="/pricing">
              <Button variant="hero">
                Get Started
              </Button>
            </Link>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;