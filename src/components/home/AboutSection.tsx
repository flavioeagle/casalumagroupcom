import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const AboutSection = () => {
  return (
    <section className="bg-background py-24" id="about">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold text-sm font-medium tracking-widest uppercase mb-4 block">
              About CasaLuma Group
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6 leading-tight">
              Your Vision, <span className="text-gold italic">Flawlessly Executed</span>
            </h2>
            <div className="space-y-4 text-foreground-muted text-lg leading-relaxed">
              <p>
                CasaLuma Group is Atlanta's most trusted name in comprehensive home services. 
                We've built our reputation by bringing together elite professionals across 
                cleaning, maintenance, windows & doors, and full-scale renovations—all under 
                one distinguished brand.
              </p>
              <p>
                Our commitment is simple: deliver impeccable craftsmanship with the convenience 
                of a single, dedicated point of contact. Fully licensed, comprehensively insured, 
                and unwavering in our pursuit of excellence.
              </p>
            </div>
            <div className="mt-8">
              <Button asChild variant="outline" className="rounded-full border-gold/50 text-gold hover:bg-gold/10">
                <Link to="/our-services" className="flex items-center gap-2">
                  Discover Our Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-gold/10 border border-gold/20 rounded-xl p-6 h-40 flex flex-col justify-end">
                  <span className="text-4xl font-serif text-gold">500+</span>
                  <span className="text-foreground-muted text-sm">Projects Delivered</span>
                </div>
                <div className="bg-background-deep border border-gold/20 rounded-xl p-6 h-48 flex flex-col justify-end">
                  <span className="text-4xl font-serif text-gold">4</span>
                  <span className="text-foreground-muted text-sm">Expert Divisions</span>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-background-deep border border-gold/20 rounded-xl p-6 h-48 flex flex-col justify-end">
                  <span className="text-4xl font-serif text-gold">9+</span>
                  <span className="text-foreground-muted text-sm">Years of Excellence</span>
                </div>
                <div className="bg-gold/10 border border-gold/20 rounded-xl p-6 h-40 flex flex-col justify-end">
                  <span className="text-4xl font-serif text-gold">100%</span>
                  <span className="text-foreground-muted text-sm">Satisfaction Guaranteed</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
