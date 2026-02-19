import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { ProjectShowcaseSection } from "@/components/home/ProjectShowcaseSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { AdditionalServicesSection } from "@/components/home/AdditionalServicesSection";
import { ServiceAreaSection } from "@/components/home/ServiceAreaSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";
import { ContactSection } from "@/components/home/ContactSection";
import { FloatingAvatar } from "@/components/home/FloatingAvatar";

const Index = () => {
  return (
    <Layout>
      <FloatingAvatar />

      {/* SECTION 1 — Hero */}
      <HeroSection />

      {/* SECTION 2 — Project Showcase */}
      <ProjectShowcaseSection />

      {/* SECTION 3 — Why Choose CasaLuma */}
      <WhyChooseSection />

      {/* SECTION 4 — Additional Services */}
      <AdditionalServicesSection />

      {/* Service Area */}
      <ServiceAreaSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* SECTION 5 — Final CTA */}
      <CTASection />

      {/* SECTION 6 — Contact Form */}
      <ContactSection />

      {/* SEO Text Block */}
      <section className="py-10" style={{ background: "hsl(var(--background-deep))", borderTop: "1px solid hsl(var(--gold) / 0.08)" }}>
        <div className="container mx-auto px-4">
          <p className="text-xs text-center max-w-3xl mx-auto leading-relaxed" style={{ color: "hsl(var(--foreground) / 0.3)" }}>
            CasaLuma Group provides luxury kitchen and bathroom remodeling services across Atlanta, GA and surrounding areas including Sandy Springs, Buckhead, Alpharetta, Marietta, Roswell, and Duluth. Additional services include flooring installation, painting, junk removal, and home maintenance across Georgia, North Carolina, South Carolina, and Tennessee.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
