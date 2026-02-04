import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import contractorImage from "@/assets/casaluma-contractor.png";

interface ContractorCharacterProps {
  className?: string;
}

export const ContractorCharacter = ({ className = "" }: ContractorCharacterProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  // Mobile: trigger animation on first scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const scrollToCTA = () => {
    // Scroll to the lead form section (primary CTA)
    const ctaSection = document.getElementById('lead-form-section') || 
                       document.querySelector('[data-cta-section]') ||
                       document.querySelector('.container');
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      // Fallback: scroll to top where the main CTA buttons are
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`relative inline-block cursor-pointer ${className}`}
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => !isMobile && setIsHovered(false)}
      onClick={scrollToCTA}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && scrollToCTA()}
      aria-label="Contact us for help with your project"
    >
      {/* 3D Perspective Container */}
      <motion.div
        className="relative"
        style={{ perspective: "1000px" }}
        animate={{
          rotateY: isHovered ? 5 : 0,
          rotateX: isHovered ? -2.5 : 0,
        }}
        transition={{
          duration: 0.6,
          ease: "easeInOut",
        }}
      >
        {/* Glass Sphere Container */}
        <motion.div
          className="relative"
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            duration: 6,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          {/* Glass Sphere Background */}
          <div 
            className="absolute rounded-full pointer-events-none"
            style={{
              width: "90%",
              height: "90%",
              top: "8%",
              left: "5%",
              background: `
                radial-gradient(
                  ellipse at 30% 20%,
                  hsl(var(--foreground) / 0.05) 0%,
                  transparent 50%
                ),
                radial-gradient(
                  ellipse at 70% 80%,
                  hsl(var(--background-deep) / 0.12) 0%,
                  transparent 60%
                ),
                radial-gradient(
                  circle at 50% 50%,
                  hsl(var(--background) / 0.02) 0%,
                  hsl(var(--background-deep) / 0.06) 70%,
                  hsl(var(--border) / 0.1) 100%
                )
              `,
              border: "1px solid hsl(var(--foreground) / 0.06)",
              boxShadow: isHovered 
                ? `
                  inset 0 0 60px hsl(var(--foreground) / 0.02),
                  inset -20px -20px 60px hsl(var(--background-deep) / 0.08),
                  0 30px 80px hsl(var(--background-dark) / 0.4),
                  0 10px 30px hsl(var(--background-dark) / 0.2)
                `
                : `
                  inset 0 0 60px hsl(var(--foreground) / 0.02),
                  inset -20px -20px 60px hsl(var(--background-deep) / 0.08),
                  0 20px 60px hsl(var(--background-dark) / 0.25)
                `,
              transition: "box-shadow 0.6s ease-in-out",
            }}
          />
          
          {/* Subtle highlight arc */}
          <div 
            className="absolute rounded-full pointer-events-none"
            style={{
              width: "75%",
              height: "35%",
              top: "12%",
              left: "12.5%",
              background: `
                linear-gradient(
                  180deg,
                  hsl(var(--foreground) / 0.03) 0%,
                  transparent 100%
                )
              `,
              borderRadius: "50% 50% 50% 50%",
            }}
          />

          {/* Character Image */}
          <motion.div
            className="relative z-10"
            animate={{
              rotate: isHovered ? -1.5 : 0,
              scale: isHovered ? 1.01 : 1,
              x: isHovered ? -2 : 0,
            }}
            transition={{
              duration: 0.7,
              ease: "easeInOut",
            }}
          >
            <img
              src={contractorImage}
              alt="CasaLuma professional contractor with blueprints"
              className="w-full h-auto select-none"
              style={{
                maxWidth: "420px",
              }}
              draggable={false}
            />
          </motion.div>

          {/* Bottom fade */}
          <div 
            className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none z-20"
            style={{
              background: "linear-gradient(to top, hsl(var(--background)) 0%, transparent 100%)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Helper Message - Desktop Only */}
      <AnimatePresence>
        {isHovered && !isMobile && (
          <motion.div
            className="absolute left-0 bottom-8 z-30 pointer-events-none"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div 
              className="px-5 py-3 rounded-sm"
              style={{
                background: "hsl(var(--background-deep) / 0.9)",
                backdropFilter: "blur(8px)",
                border: "1px solid hsl(var(--gold) / 0.2)",
              }}
            >
              <p className="text-sm text-foreground font-light tracking-wide whitespace-nowrap">
                Need help with your project?
              </p>
              {/* Subtle arrow pointing toward CTA */}
              <div className="flex items-center gap-2 mt-1.5">
                <div className="w-8 h-px bg-gold/40" />
                <span className="text-gold/70 text-xs tracking-widest uppercase">Get Started</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};