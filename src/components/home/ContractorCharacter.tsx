import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import contractorImage from "@/assets/casaluma-contractor.jpg";

interface ContractorCharacterProps {
  className?: string;
}

export const ContractorCharacter = ({ className = "" }: ContractorCharacterProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mobile: trigger animation on first scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            // Trigger the animation briefly
            setIsHovered(true);
            setTimeout(() => setIsHovered(false), 800);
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

  const shouldAnimate = isHovered;

  return (
    <div 
      ref={containerRef}
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="relative"
        animate={{
          // Very subtle head tilt (1-2 degrees)
          rotate: shouldAnimate ? 1.5 : 0,
          // Minimal shoulder movement via slight Y translation
          y: shouldAnimate ? -2 : 0,
        }}
        transition={{
          duration: 0.7,
          ease: "easeInOut",
        }}
      >
        <img
          src={contractorImage}
          alt="CasaLuma professional contractor"
          className="w-full h-auto"
          style={{
            maxWidth: "400px",
          }}
        />
      </motion.div>
    </div>
  );
};
