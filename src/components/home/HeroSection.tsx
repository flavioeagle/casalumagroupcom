import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroHouse from "@/assets/hero-house.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Fixed Background Image with Blur */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${heroHouse})`,
          filter: 'blur(2px)',
          transform: 'scale(1.02)',
        }}
      />

      {/* Gradient Overlay - darker center for text readability, gold at bottom */}
      <div className="fixed inset-0 bg-gradient-to-b from-background/50 via-background/70 to-gold/30" />
      
      {/* Additional bottom gold glow */}
      <div className="fixed bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-gold-glow/40 via-gold/20 to-transparent" />

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          {/* Main Title - White with shadow for readability */}
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold leading-tight mb-8 text-foreground [text-shadow:_0_2px_20px_rgb(0_0_0_/_60%)]">
            Build Your Home.
            <br />
            Build Your Future.
          </h1>

          {/* Optional Subtitle */}
          <motion.p 
            className="text-lg md:text-xl text-foreground/90 font-light max-w-2xl mx-auto mb-12 [text-shadow:_0_2px_10px_rgb(0_0_0_/_50%)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Premium home services and craftsmanship in Atlanta, Georgia
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {/* Primary CTA - Bright Gold */}
            <Button asChild variant="gold" size="xl" className="shadow-lg shadow-gold/30">
              <Link to="/quote">
                Get Your Free Quote
              </Link>
            </Button>

            {/* Secondary Link with Arrow */}
            <Link 
              to="/services" 
              className="inline-flex items-center gap-2 text-foreground font-medium hover:text-gold transition-colors group [text-shadow:_0_1px_8px_rgb(0_0_0_/_40%)]"
            >
              Explore Our Services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1, repeat: Infinity, repeatType: "reverse" }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-foreground/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-foreground/70 rounded-full animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};
