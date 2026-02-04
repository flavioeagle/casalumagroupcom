import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import contractorImage from "@/assets/casaluma-contractor.png";

const MESSAGES = [
  "I've got this.",
  "Need help with this?",
  "Let's take care of it.",
];

export const FloatingAvatar = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [isAtCTA, setIsAtCTA] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const avatarRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  // Show avatar after scrolling past hero
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight * 0.6;
      
      setIsVisible(scrollY > heroHeight);

      // Check if we're at the CTA section
      const ctaSection = document.getElementById('lead-form-section');
      if (ctaSection) {
        const ctaRect = ctaSection.getBoundingClientRect();
        const isNearCTA = ctaRect.top < window.innerHeight * 0.7 && ctaRect.bottom > 0;
        setIsAtCTA(isNearCTA);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Rotate messages
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const scrollToCTA = () => {
    const ctaSection = document.getElementById('lead-form-section');
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Add highlight effect
      ctaSection.classList.add('cta-highlight');
      setTimeout(() => ctaSection.classList.remove('cta-highlight'), 2000);
    }
  };

  if (!isVisible) return null;

  return (
    <motion.div
      ref={avatarRef}
      className={`fixed z-50 ${
        isMobile 
          ? 'bottom-4 right-4' 
          : 'bottom-8 right-8'
      }`}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="flex flex-col items-center gap-2">
        {/* Message Bubble */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMessageIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="px-3 py-2 rounded-sm max-w-[140px] text-center"
            style={{
              background: "hsl(var(--background-deep) / 0.95)",
              backdropFilter: "blur(8px)",
              border: "1px solid hsl(var(--gold) / 0.15)",
              boxShadow: "0 4px 20px hsl(var(--background-dark) / 0.3)",
            }}
          >
            <p className="text-xs text-foreground font-light tracking-wide leading-relaxed">
              {MESSAGES[currentMessageIndex]}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Avatar Container */}
        <motion.div
          className="relative cursor-pointer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={scrollToCTA}
          style={{ perspective: "600px" }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          {/* 3D Tilt Container */}
          <motion.div
            animate={{
              rotateY: isHovered ? 6 : 0,
              rotateX: isHovered ? -3 : 0,
            }}
            transition={{
              duration: 0.5,
              ease: "easeInOut",
            }}
          >
            {/* Avatar with 3D depth */}
            <div 
              className="relative rounded-full overflow-hidden"
              style={{
                width: isMobile ? "64px" : "80px",
                height: isMobile ? "64px" : "80px",
                boxShadow: isHovered
                  ? `
                    0 8px 32px hsl(var(--background-dark) / 0.5),
                    0 4px 12px hsl(var(--background-dark) / 0.3),
                    inset 0 1px 0 hsl(var(--foreground) / 0.05)
                  `
                  : `
                    0 6px 24px hsl(var(--background-dark) / 0.4),
                    0 2px 8px hsl(var(--background-dark) / 0.2),
                    inset 0 1px 0 hsl(var(--foreground) / 0.05)
                  `,
                background: "linear-gradient(135deg, hsl(var(--background-deep)) 0%, hsl(var(--background)) 100%)",
                border: "1px solid hsl(var(--gold) / 0.2)",
                transition: "box-shadow 0.4s ease",
              }}
            >
              {/* Character Image - cropped to face */}
              <img
                src={contractorImage}
                alt="CasaLuma assistant"
                className="absolute select-none"
                style={{
                  width: "200%",
                  height: "auto",
                  top: "-10%",
                  left: "-50%",
                  objectFit: "cover",
                }}
                draggable={false}
              />
              
              {/* Subtle highlight overlay */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, hsl(var(--foreground) / 0.03) 0%, transparent 50%)",
                }}
              />
            </div>
          </motion.div>

          {/* Subtle ring indicator */}
          <div 
            className="absolute -inset-1 rounded-full pointer-events-none"
            style={{
              border: "1px solid hsl(var(--gold) / 0.1)",
            }}
          />
        </motion.div>

        {/* Get Started Button - Shows when at CTA section */}
        <AnimatePresence>
          {isAtCTA && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Button
                onClick={scrollToCTA}
                variant="outline"
                size="sm"
                className="rounded-sm text-xs tracking-widest uppercase border-gold/30 text-gold hover:bg-gold/10 hover:border-gold/50 px-4 py-1.5"
              >
                Get Started
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};