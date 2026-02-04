import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import contractorImage from "@/assets/casaluma-contractor.png";

export const FloatingAvatar = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isNearCTA, setIsNearCTA] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const avatarRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  // Avatar and bubble sizing - avatar scaled up 35%, occupies ~92% of bubble
  const avatarSize = isMobile ? 76 : 96;
  const bubbleSize = avatarSize * 1.08; // Bubble slightly larger than avatar

  // Show avatar after scrolling past hero
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight * 0.5;
      
      setIsVisible(scrollY > heroHeight);

      // Check proximity to CTA section
      const ctaSection = document.getElementById('lead-form-section');
      if (ctaSection) {
        const ctaRect = ctaSection.getBoundingClientRect();
        const isNear = ctaRect.top < window.innerHeight * 0.8 && ctaRect.bottom > 0;
        setIsNearCTA(isNear);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close tooltip when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (avatarRef.current && !avatarRef.current.contains(e.target as Node)) {
        setIsClicked(false);
      }
    };

    if (isClicked) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [isClicked]);

  const handleClick = () => {
    setIsClicked(!isClicked);
  };

  const scrollToCTA = () => {
    const ctaSection = document.getElementById('lead-form-section');
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setIsClicked(false);
  };

  if (!isVisible) return null;

  return (
    <motion.div
      ref={avatarRef}
      className={`fixed z-50 ${isMobile ? 'bottom-4 right-4' : 'bottom-8 right-8'}`}
      initial={{ opacity: 0, scale: 0.9, y: 16 }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        y: isNearCTA ? -4 : 0 
      }}
      exit={{ opacity: 0, scale: 0.9, y: 16 }}
      transition={{ 
        duration: isNearCTA ? 0.6 : 0.4, 
        ease: "easeOut" 
      }}
    >
      <div className="relative flex flex-col items-center">
        {/* Hover Message - "How can I help?" */}
        <AnimatePresence>
          {isHovered && !isMobile && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute -top-10 whitespace-nowrap px-3 py-1.5 rounded-sm"
              style={{
                background: "hsl(var(--background-deep) / 0.92)",
                backdropFilter: "blur(6px)",
                border: "1px solid hsl(var(--gold) / 0.12)",
              }}
            >
              <p className="text-xs text-foreground font-light tracking-wide">
                How can I help?
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Glass Bubble Container */}
        <motion.div
          className="relative cursor-pointer flex items-center justify-center"
          style={{
            width: bubbleSize,
            height: bubbleSize,
            borderRadius: "50%",
            background: "radial-gradient(ellipse at 30% 20%, hsl(var(--background) / 0.7) 0%, hsl(var(--background-deep) / 0.85) 60%, hsl(var(--background-dark) / 0.9) 100%)",
            border: "1px solid hsl(var(--gold) / 0.12)",
            boxShadow: isHovered
              ? `0 8px 28px hsl(var(--background-dark) / 0.5), 0 3px 10px hsl(var(--background-dark) / 0.25)`
              : `0 5px 18px hsl(var(--background-dark) / 0.35), 0 2px 6px hsl(var(--background-dark) / 0.15)`,
            transition: "box-shadow 0.3s ease",
            perspective: "500px",
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={handleClick}
          animate={{
            rotateY: isHovered ? 4 : 0,
            rotateX: isHovered ? -2 : 0,
          }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        >
          {/* Avatar Image - Centered, Head & Shoulders visible */}
          <div
            className="relative overflow-hidden rounded-full flex items-center justify-center"
            style={{
              width: avatarSize,
              height: avatarSize,
            }}
          >
            <img
              src={contractorImage}
              alt="CasaLuma assistant"
              className="absolute select-none pointer-events-none"
              style={{
                width: "180%",
                height: "auto",
                top: "-5%",
                left: "50%",
                transform: "translateX(-50%)",
                objectFit: "cover",
              }}
              draggable={false}
            />
          </div>

          {/* Subtle inner highlight */}
          <div 
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background: "linear-gradient(135deg, hsl(var(--foreground) / 0.02) 0%, transparent 40%)",
            }}
          />
        </motion.div>

        {/* Click Tooltip - "Get Started" */}
        <AnimatePresence>
          {isClicked && (
            <motion.button
              initial={{ opacity: 0, y: -4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={scrollToCTA}
              className="absolute -bottom-9 whitespace-nowrap px-4 py-1.5 rounded-sm text-xs font-medium tracking-widest uppercase cursor-pointer"
              style={{
                background: "hsl(var(--background-deep) / 0.95)",
                backdropFilter: "blur(6px)",
                border: "1px solid hsl(var(--gold) / 0.25)",
                color: "hsl(var(--gold))",
              }}
            >
              Get Started
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
