import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import heroHouse from "@/assets/hero-house.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${heroHouse})`,
        }}
      />

      {/* Dark Overlay for text readability */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Subtle gold vignette accent */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)',
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Premium Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 text-gold/80 text-xs md:text-sm font-medium tracking-[0.3em] uppercase">
            <span className="w-8 h-px bg-gold/50" />
            Your Trusted Partner Across GA • NC • SC • TN
            <span className="w-8 h-px bg-gold/50" />
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-medium leading-[1.1] mb-6 tracking-tight"
        >
          <span className="text-foreground block">Turnkey Services for</span>
          <span className="text-foreground block">Builders & Contractors</span>
          <span className="text-gold block italic font-normal mt-2">Built to Scale</span>
        </motion.h1>

        {/* Decorative gold line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8"
        />

        {/* Subheadline */}
        <motion.p 
          className="text-base sm:text-lg md:text-xl text-foreground/70 font-light max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Dedicated crews. Multi-state operations. One reliable partner for 
          <span className="text-gold font-normal"> post-construction, renovations & turnovers.</span>
        </motion.p>

        {/* B2B Value Bullets */}
        <motion.div
          className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-8 mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <span className="flex items-center gap-2 text-foreground/60 text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Windows & Doors Installation
          </span>
          <span className="flex items-center gap-2 text-foreground/60 text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Interior & Exterior Painting
          </span>
          <span className="flex items-center gap-2 text-foreground/60 text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Kitchen & Bath Remodeling
          </span>
          <span className="flex items-center gap-2 text-foreground/60 text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Post-Construction Clean & Prep
          </span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          {/* Primary CTA */}
          <Button 
            asChild 
            variant="gold" 
            size="xl" 
            className="rounded-none px-10 py-6 text-sm tracking-widest uppercase font-medium shadow-lg shadow-gold/20 hover:shadow-gold/40 transition-all duration-300 min-w-[280px]"
          >
            <Link to="/quote" className="flex items-center justify-center gap-3">
              Become a Partner
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>

          {/* Secondary CTA */}
          <Button 
            asChild 
            variant="outline" 
            size="xl" 
            className="rounded-none px-10 py-6 text-sm tracking-widest uppercase font-medium border-gold/40 text-gold hover:bg-gold/10 hover:border-gold transition-all duration-300 min-w-[280px]"
          >
            <Link to="/our-services">
              Explore Our Divisions
            </Link>
          </Button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex flex-wrap justify-center items-center gap-8 text-foreground/40 text-xs tracking-wider uppercase"
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gold/60" />
            Licensed & Insured
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gold/60" />
            Scalable Crews On Demand
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gold/60" />
            4-State Coverage
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <motion.div 
          className="flex flex-col items-center gap-2 cursor-pointer group"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-foreground/40 text-[10px] uppercase tracking-[0.2em] group-hover:text-gold/70 transition-colors">
            Discover
          </span>
          <ChevronDown className="w-5 h-5 text-gold/50 group-hover:text-gold transition-colors" />
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
