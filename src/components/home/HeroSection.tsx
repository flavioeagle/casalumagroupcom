import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Award, Clock } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      {/* Geometric Pattern Overlay */}
      <div className="absolute inset-0 geometric-pattern opacity-30" />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-background/50 backdrop-blur-sm mb-8">
              <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-gold text-sm font-medium tracking-wide">Serving Atlanta Since 2015</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold leading-tight mb-6">
              <span className="text-foreground">Your Home.</span>
              <br />
              <span className="text-gold-gradient">Our Expertise.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-foreground-muted font-light max-w-2xl mx-auto mb-10 leading-relaxed">
              Premium craftsmanship, licensed professionals, and multi-division support for every home project in Atlanta.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="gold" size="xl">
                <Link to="/quote" className="flex items-center gap-2">
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/services">Explore Our Services</Link>
              </Button>
            </div>
          </motion.div>

          {/* Trust Badges */}
          <motion.div 
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {[
              { icon: Shield, label: "Licensed & Insured" },
              { icon: Award, label: "Premium Craftsmanship" },
              { icon: Clock, label: "Fast Response Time" },
            ].map((item, index) => (
              <div 
                key={index}
                className="flex items-center justify-center gap-3 px-6 py-4 rounded-lg border border-gold/20 bg-background/30 backdrop-blur-sm"
              >
                <item.icon className="w-5 h-5 text-gold" />
                <span className="text-foreground text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Gold Line Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-px gold-line" />
    </section>
  );
};
