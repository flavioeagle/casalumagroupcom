import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { BadgesSection } from "@/components/home/BadgesSection";
import { AboutSection } from "@/components/home/AboutSection";
import { DivisionsSection } from "@/components/home/DivisionsSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { ServiceAreaSection } from "@/components/home/ServiceAreaSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <BadgesSection />
      <AboutSection />
      <DivisionsSection />
      <WhyChooseSection />
      <ServiceAreaSection />
      <TestimonialsSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
