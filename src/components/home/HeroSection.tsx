import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
      {/* Ambient Gold Rays */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Central gold glow */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-20"
          style={{
            background: 'radial-gradient(ellipse at center, hsl(var(--gold)) 0%, transparent 70%)',
          }}
        />
        
        {/* Subtle ray lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="goldRay" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="hsl(43, 74%, 49%)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          {/* Diagonal rays emanating from center */}
          <line x1="960" y1="540" x2="1920" y2="0" stroke="url(#goldRay)" strokeWidth="1" />
          <line x1="960" y1="540" x2="1920" y2="270" stroke="url(#goldRay)" strokeWidth="0.5" />
          <line x1="960" y1="540" x2="1920" y2="540" stroke="url(#goldRay)" strokeWidth="1" />
          <line x1="960" y1="540" x2="1920" y2="810" stroke="url(#goldRay)" strokeWidth="0.5" />
          <line x1="960" y1="540" x2="1920" y2="1080" stroke="url(#goldRay)" strokeWidth="1" />
          <line x1="960" y1="540" x2="0" y2="0" stroke="url(#goldRay)" strokeWidth="1" />
          <line x1="960" y1="540" x2="0" y2="270" stroke="url(#goldRay)" strokeWidth="0.5" />
          <line x1="960" y1="540" x2="0" y2="540" stroke="url(#goldRay)" strokeWidth="1" />
          <line x1="960" y1="540" x2="0" y2="810" stroke="url(#goldRay)" strokeWidth="0.5" />
          <line x1="960" y1="540" x2="0" y2="1080" stroke="url(#goldRay)" strokeWidth="1" />
        </svg>

        {/* Geometric accent lines */}
        <div className="absolute top-20 left-10 w-32 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute top-32 right-20 w-48 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="absolute bottom-32 left-20 w-24 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
        <div className="absolute bottom-20 right-10 w-40 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      {/* Subtle noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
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
            Atlanta's Premier Home Services Group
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
          <span className="text-foreground block">Premium Home Services</span>
          <span className="text-foreground block">&amp; Remodeling for</span>
          <span className="text-gold block italic font-normal mt-2">Georgia's Finest Homes</span>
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
          className="text-base sm:text-lg md:text-xl text-foreground/70 font-light max-w-2xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          One trusted group. Multiple specialized divisions.
          <span className="text-gold font-normal"> Excellence every time.</span>
        </motion.p>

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
            className="rounded-none px-10 py-6 text-sm tracking-widest uppercase font-medium shadow-lg shadow-gold/20 hover:shadow-gold/40 transition-all duration-300 min-w-[240px]"
          >
            <Link to="/quote" className="flex items-center justify-center gap-3">
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>

          {/* Secondary CTA */}
          <Button 
            asChild 
            variant="outline" 
            size="xl" 
            className="rounded-none px-10 py-6 text-sm tracking-widest uppercase font-medium border-gold/40 text-gold hover:bg-gold/10 hover:border-gold transition-all duration-300 min-w-[240px]"
          >
            <Link to="/services">
              Find Your Division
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
            10+ Years Experience
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gold/60" />
            500+ Projects Completed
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
