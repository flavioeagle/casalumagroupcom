import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="card-premium rounded-3xl p-12 md:p-16 border-gold/30 animate-gold-pulse">
            <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
              Ready to Start?
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Ready to Upgrade<br />
              <span className="text-gold-gradient">Your Home?</span>
            </h2>
            <p className="text-foreground-muted text-lg max-w-2xl mx-auto mb-10">
              Request your free quote today and discover how CasaLuma Group can transform 
              your home with premium craftsmanship and exceptional service.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="gold" size="xl">
                <Link to="/quote" className="flex items-center gap-2">
                  Get Free Quote
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <a href="tel:+14045551234" className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  (404) 555-1234
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
