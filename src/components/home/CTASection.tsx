import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="relative bg-background py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 hero-rays opacity-50" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Heading */}
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-foreground mb-6 leading-tight">
            Ready to <span className="text-gold italic">Transform</span> Your Home?
          </h2>
          <p className="text-foreground-muted text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Schedule your complimentary consultation today and discover how our expert team 
            can bring your vision to life—beautifully and on budget.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button asChild variant="gold" size="xl" className="rounded-full px-10 shadow-lg shadow-gold/30">
              <Link to="/quote" className="flex items-center gap-2">
                REQUEST FREE ESTIMATE
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <a 
              href="tel:+14708338890"
              className="inline-flex items-center gap-2 text-foreground hover:text-gold transition-colors font-medium"
            >
              <Phone className="w-5 h-5" />
              +1 (470) 833-8890
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-8 text-foreground-muted text-sm">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-gold rounded-full" />
              Licensed & Insured
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-gold rounded-full" />
              Free Consultations
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-gold rounded-full" />
              100% Satisfaction Guarantee
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
