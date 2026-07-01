import HeroSection from "@/components/hero/HeroSection";
import ServicesAccreditationsSection from "@/components/services/ServicesAccreditationsSection";
import TechnologySection from "@/components/technology/TechnologySection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <TechnologySection />
      <ServicesAccreditationsSection />
    </main>
  );
}
