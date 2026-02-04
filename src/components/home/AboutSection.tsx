import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContractorCharacter } from "./ContractorCharacter";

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
            
            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-4 mt-8 mb-8">
              <div className="text-center">
                <span className="text-2xl md:text-3xl font-serif text-gold block">500+</span>
                <span className="text-foreground-muted text-xs">Projects</span>
              </div>
              <div className="text-center">
                <span className="text-2xl md:text-3xl font-serif text-gold block">4</span>
                <span className="text-foreground-muted text-xs">Divisions</span>
              </div>
              <div className="text-center">
                <span className="text-2xl md:text-3xl font-serif text-gold block">9+</span>
                <span className="text-foreground-muted text-xs">Years</span>
              </div>
              <div className="text-center">
                <span className="text-2xl md:text-3xl font-serif text-gold block">100%</span>
                <span className="text-foreground-muted text-xs">Satisfaction</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button asChild variant="gold" className="rounded-none">
                <Link to="/our-services" className="flex items-center gap-2">
                  Discover Our Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="rounded-none border-gold/50 text-gold hover:bg-gold/10">
                <a href="tel:+14708338890" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  (470) 833-8890
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Right Visual - Contractor Character */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center lg:justify-end"
          >
            <ContractorCharacter className="max-w-md" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
