import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="relative py-28 overflow-hidden" style={{ background: "hsl(215, 45%, 8%)" }}>
      {/* Gold ray accents */}
      <div className="absolute inset-0 hero-rays opacity-30 pointer-events-none" />

      {/* Center gold glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: "hsl(var(--gold))" }}
      />

      {/* Top gold border line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.4), transparent)" }}
      />

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Eyebrow */}
          <span
            className="text-xs font-semibold tracking-[0.3em] uppercase block mb-6"
            style={{ color: "hsl(var(--gold) / 0.7)" }}
          >
            Start Your Project Today
          </span>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground mb-6 leading-tight">
            Ready to Transform Your{" "}
            <span
              className="italic font-normal block mt-1"
              style={{ color: "hsl(var(--gold))" }}
            >
              Kitchen or Bathroom?
            </span>
          </h2>

          <p className="text-lg mb-10 max-w-xl mx-auto" style={{ color: "hsl(var(--foreground) / 0.6)" }}>
            Our team handles everything — design, coordination, and delivery. Let's build something beautiful together.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              asChild
              variant="gold"
              size="xl"
              className="rounded-none px-10 py-6 text-sm tracking-widest uppercase font-semibold shadow-2xl"
              style={{ boxShadow: "0 8px 40px hsl(var(--gold) / 0.35)" }}
            >
              <Link to="/remodel" className="flex items-center gap-3">
                Schedule Your Free Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <a
              href="tel:+14708338890"
              className="inline-flex items-center gap-2 font-medium transition-colors"
              style={{ color: "hsl(var(--foreground) / 0.7)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "hsl(var(--gold))")}
              onMouseLeave={e => (e.currentTarget.style.color = "hsl(var(--foreground) / 0.7)")}
            >
              <Phone className="w-5 h-5" />
              +1 (470) 833-8890
            </a>
          </div>

          {/* Trust badges */}
          <div
            className="flex flex-wrap justify-center gap-8 text-sm pt-8"
            style={{
              borderTop: "1px solid hsl(var(--gold) / 0.1)",
              color: "hsl(var(--foreground) / 0.45)",
            }}
          >
            {["Licensed & Insured", "Free Consultations", "Fixed-Price Estimates", "100% Satisfaction"].map(t => (
              <span key={t} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "hsl(var(--gold))" }} />
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
