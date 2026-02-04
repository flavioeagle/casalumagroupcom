import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { BadgesSection } from "@/components/home/BadgesSection";
import { AboutSection } from "@/components/home/AboutSection";
import { LeadFormSection } from "@/components/home/LeadFormSection";
import { DivisionsSection } from "@/components/home/DivisionsSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { ServiceAreaSection } from "@/components/home/ServiceAreaSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";
import { FloatingAvatar } from "@/components/home/FloatingAvatar";

const Index = () => {
  return (
    <Layout>
      <FloatingAvatar />
      <HeroSection />
      <LeadFormSection />
      <BadgesSection />
      <AboutSection />
      <DivisionsSection />
      <WhyChooseSection />
      <ServiceAreaSection />
      <TestimonialsSection />
      <CTASection />
      
      {/* SEO Text Block */}
      <section className="py-12 bg-background-deep border-t border-gold/10">
        <div className="container mx-auto px-4">
          <p className="text-foreground-muted/60 text-sm text-center max-w-3xl mx-auto leading-relaxed">
            We serve residents across Georgia, North Carolina, South Carolina, and Tennessee with premium home services including cleaning, remodeling, windows &amp; doors, and home repair.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
