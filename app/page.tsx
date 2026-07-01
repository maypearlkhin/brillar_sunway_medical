import AboutUsSection from "@/components/about/AboutUsSection";
import WhyChooseSection from "@/components/about/WhyChooseSection";
import BlogSection from "@/components/blog/BlogSection";
import HeroSection from "@/components/hero/HeroSection";
import InternationalSection from "@/components/international/InternationalSection";
import ComprehensiveCareSection from "@/components/services/ComprehensiveCareSection";
import ServicesAccreditationsSection from "@/components/services/ServicesAccreditationsSection";
import TechnologySection from "@/components/technology/TechnologySection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <TechnologySection />
      <ServicesAccreditationsSection />
      <ComprehensiveCareSection />
      <AboutUsSection />
      <WhyChooseSection />
      <InternationalSection />
      <BlogSection />
    </main>
  );
}
