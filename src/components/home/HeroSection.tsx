import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroHouse from "@/assets/hero-house.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${heroHouse})`,
          backgroundAttachment: 'fixed',
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/80" />
      
      {/* Bottom fade to content */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent" />

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <span className="inline-block bg-gold/20 backdrop-blur-sm border border-gold/40 text-gold px-6 py-2 rounded-full text-sm font-medium tracking-wider uppercase">
            Atlanta's Premier Home Services Since 2015
          </span>
        </motion.div>

        {/* Main Title - Premium Luxury Style */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="text-5xl md:text-6xl lg:text-8xl font-serif leading-[1.1] mb-6"
        >
          <span className="text-foreground block">Elevate Your Home.</span>
          <span className="text-gold italic font-normal">Experience the Difference.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          className="text-lg md:text-xl text-foreground/80 font-light max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Exceptional craftsmanship meets personalized service. From windows to complete renovations, 
          we deliver results that exceed expectations—on time, every time.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          {/* Primary CTA */}
          <Button asChild variant="gold" size="xl" className="rounded-full px-8 shadow-lg shadow-gold/30">
            <Link to="/quote" className="flex items-center gap-2">
              REQUEST YOUR FREE ESTIMATE
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>

          {/* Secondary CTA */}
          <Button asChild variant="outline" size="xl" className="rounded-full px-8 border-gold/50 text-gold hover:bg-gold/10 hover:border-gold">
            <Link to="/services">
              EXPLORE OUR SERVICES
            </Link>
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-foreground-muted text-xs uppercase tracking-widest">Discover More</span>
          <div className="w-px h-8 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </motion.div>
    </section>
  );
};
