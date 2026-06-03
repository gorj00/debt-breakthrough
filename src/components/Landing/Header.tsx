import { Button } from "@/components/ui/button";
import { Menu, User, Settings, LogOut, ChevronDown, Sun, Moon } from "lucide-react";
import { SiGoogle, SiFacebook, SiX } from "react-icons/si";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import owinoLogo from "@/assets/owino-logo.png";

const headerNavVisible = {
  wiki: false,
  contact: false,
};

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleHashNavigation = (hash: string) => {
    if (location.pathname === "/") {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      navigate(`/${hash}`);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  // Generate initials from user's name
  const getInitials = (firstName?: string, lastName?: string): string => {
    if (!firstName && !lastName) return "U";
    const first = firstName?.charAt(0).toUpperCase() || "";
    const last = lastName?.charAt(0).toUpperCase() || "";
    return first + last || "U";
  };

  // Get full name
  const getFullName = (): string => {
    if (!user) return "User";
    const parts = [user.firstName, user.lastName].filter(Boolean);
    return parts.length > 0 ? parts.join(" ") : user.email || "User";
  };

  // Get SSO icon component
  const getSSOIcon = () => {
    if (!user?.ssoType) return null;
    
    const iconClass = "h-3.5 w-3.5";
    switch (user.ssoType) {
      case 'GOOGLE':
        return <SiGoogle className={iconClass} />;
      case 'FACEBOOK':
        return <SiFacebook className={iconClass} />;
      case 'X_TWITTER':
        return <SiX className={iconClass} />;
      default:
        return null;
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
            {isAuthenticated && (
              <Link to="/plans" className="text-muted-foreground hover:text-primary transition-colors">
                Plans
              </Link>
            )}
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
            {headerNavVisible.wiki && (
              <Link to="/wiki" className="text-muted-foreground hover:text-primary transition-colors">
                Wiki
              </Link>
            )}
            {headerNavVisible.contact && (
              <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
                Contact
              </a>
            )}
          </nav>

          {/* CTA Buttons or User Menu */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="h-9 w-9 rounded-lg hover:bg-muted/50 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Sun className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="flex items-center gap-2 px-2 py-1.5 h-auto hover:bg-muted/50 rounded-full transition-all duration-200"
                  >
                    <Avatar className="h-8 w-8 border-2 border-primary/20">
                      <AvatarFallback className="bg-gradient-to-br from-primary/20 to-primary/5 text-primary font-medium text-sm">
                        {getInitials(user.firstName, user.lastName)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:block text-sm font-medium text-foreground">
                      {getFullName()}
                    </span>
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent 
                  align="end" 
                  className="w-56 p-2 bg-popover border border-border shadow-xl rounded-xl"
                  sideOffset={8}
                >
                  {/* User info */}
                  <div className="px-3 py-2 mb-1">
                    <p className="text-sm font-medium text-foreground">{getFullName()}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      {getSSOIcon() && (
                        <span className="text-muted-foreground/60">
                          {getSSOIcon()}
                        </span>
                      )}
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem 
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer focus:bg-muted transition-colors"
                    onClick={() => navigate("/settings/profile")}
                  >
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                      <User className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Profile</p>
                      <p className="text-xs text-muted-foreground">Manage your account</p>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer focus:bg-muted transition-colors"
                    onClick={() => navigate("/settings/billing")}
                  >
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                      <Settings className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Settings</p>
                      <p className="text-xs text-muted-foreground">Billing & preferences</p>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-border my-1" />
                  <DropdownMenuItem 
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer focus:bg-destructive/10 text-destructive transition-colors"
                    onClick={handleLogout}
                  >
                    <div className="h-8 w-8 rounded-full bg-destructive/10 flex items-center justify-center">
                      <LogOut className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Log out</p>
                      <p className="text-xs opacity-70">Sign out of your account</p>
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link to="/auth">
                  <Button variant="ghost" className="hidden sm:inline-flex">
                    Sign In
                  </Button>
                </Link>
                <Link to="/pricing">
                  <Button variant="hero">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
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