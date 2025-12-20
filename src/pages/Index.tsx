import Header from "@/components/Landing/Header";
import Hero from "@/components/Landing/Hero";
import Features from "@/components/Landing/Features";
import HowItWorks from "@/components/Landing/HowItWorks";
import PayoffComparison from "@/components/Landing/PayoffComparison";
import SuccessStories from "@/components/Landing/SuccessStories";
import Footer from "@/components/Landing/Footer";

const Index = () => {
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
