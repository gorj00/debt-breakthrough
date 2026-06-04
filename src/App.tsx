import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import Features from "./pages/Features";
import NotFound from "./pages/NotFound";
import PaymentPlanDetail from "./pages/PaymentPlanDetail";
import Pricing from "./pages/Pricing";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import AuthCallback from "./pages/AuthCallback";
import AuthError from "./pages/AuthError";
import EmailPreview from "./email-templates/EmailPreview";
import Billing from "./pages/settings/Billing";
import Profile from "./pages/settings/Profile";
import Security from "./pages/settings/Security";
import TermsOfService from "./pages/TermsOfService";
import Wiki from "./pages/Wiki";
import Marketing from "./pages/Marketing";
import Campaign from "./pages/Campaign";
import CampaignV2 from "./pages/CampaignV2";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/features" element={<Features />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
              <Route path="/auth/error" element={<AuthError />} />
              <Route path="/plans" element={<Dashboard />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/wiki/*" element={<Wiki />} />
              <Route path="/marketing" element={<Marketing />} />
              <Route path="/campaign" element={<Campaign />} />
              <Route path="/campaign/v2" element={<CampaignV2 />} />
              <Route path="/email-preview" element={<EmailPreview />} />
              <Route path="/payment-plan/:id" element={<PaymentPlanDetail />} />
              <Route path="/settings/billing" element={<Billing />} />
              <Route path="/settings/profile" element={<Profile />} />
              <Route path="/settings/security" element={<Security />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
