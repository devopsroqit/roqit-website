import Navigation from "@/components/navigation";
import NewsBanner from "@/components/news-banner";
import HeroSection from "@/components/hero-section";
import FeaturesSection from "@/components/features-section";
import PlatformModulesSection from "@/components/platform-modules-section";
import IndustriesSection from "@/components/industries-section";
import AnalyticsShowcase from "@/components/analytics-showcase";
import Testimonials from "@/components/testimonials";
import CtaSection from "@/components/cta-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Navigation />
      <NewsBanner />
      <HeroSection />
      <FeaturesSection />
      <PlatformModulesSection />
      <IndustriesSection />
      <AnalyticsShowcase />
      <Testimonials />
      <CtaSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
