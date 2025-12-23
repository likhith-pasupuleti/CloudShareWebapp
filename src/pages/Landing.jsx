import HeroSection from "../components/landing/HeroSection.jsx";
import FeaturesSection from "../components/landing/FeaturesSection.jsx";
import PricingSection from "../components/landing/PricingSection.jsx";
import TestimonialsSection from "../components/landing/TestimonialsSection.jsx";
import CTASection from "../components/landing/CTASection.jsx";
import FooterSection from "../components/landing/FooterSection.jsx";
import { features, pricingPlans, testimonials } from "../assets/data.js";

const Landing = () => {
  return (
    <div className="landing-page bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section*/}
      <HeroSection />

      {/* Features section*/}
      <FeaturesSection features={features} />

      {/* Pricing section*/}
      <PricingSection pricingPlans={pricingPlans} />

      {/* Testimonials section*/}
      <TestimonialsSection testimonials={testimonials} />

      {/* CTA section*/}
      <CTASection />

      {/* Footer section*/}
      <FooterSection />
    </div>
  );
};

export default Landing;
