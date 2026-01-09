import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Landing/Header";
import Hero from "@/components/Landing/Hero";
import Features from "@/components/Landing/Features";
import HowItWorks from "@/components/Landing/HowItWorks";
import PayoffComparison from "@/components/Landing/PayoffComparison";
import SuccessStories from "@/components/Landing/SuccessStories";
import Footer from "@/components/Landing/Footer";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    // Log API base URL for debugging
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
    console.log('API_BASE_URL:', apiBaseUrl);
    
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [location]);

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <PayoffComparison />
      <SuccessStories />
      <Footer />
    </div>
  );
};

export default Index;
