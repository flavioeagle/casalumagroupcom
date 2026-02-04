import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import contractorImage from "@/assets/casaluma-contractor.png";

interface ContractorCharacterProps {
  className?: string;
}

export const ContractorCharacter = ({ className = "" }: ContractorCharacterProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [isMobileTriggered, setIsMobileTriggered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mobile: trigger animation on first scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            setIsMobileTriggered(true);
            // Trigger the animation briefly, then stay static
            setTimeout(() => setIsMobileTriggered(false), 900);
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

  const shouldAnimate = isHovered || isMobileTriggered;

  return (
    <div 
      ref={containerRef}
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Container for sphere and character */}
      <div className="relative">
        {/* 3D Floating Glass Sphere - Behind Character */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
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
          {/* Glass Sphere */}
          <div 
            className="absolute rounded-full"
            style={{
              width: "85%",
              height: "85%",
              top: "12%",
              left: "7.5%",
              background: `
                radial-gradient(
                  ellipse at 30% 20%,
                  hsl(var(--foreground) / 0.06) 0%,
                  transparent 50%
                ),
                radial-gradient(
                  ellipse at 70% 80%,
                  hsl(var(--background-deep) / 0.15) 0%,
                  transparent 60%
                ),
                radial-gradient(
                  circle at 50% 50%,
                  hsl(var(--background) / 0.03) 0%,
                  hsl(var(--background-deep) / 0.08) 70%,
                  hsl(var(--border) / 0.12) 100%
                )
              `,
              border: "1px solid hsl(var(--foreground) / 0.08)",
              boxShadow: `
                inset 0 0 60px hsl(var(--foreground) / 0.03),
                inset -20px -20px 60px hsl(var(--background-deep) / 0.1),
                0 20px 60px hsl(var(--background-dark) / 0.3)
              `,
            }}
          />
          
          {/* Subtle highlight arc on sphere */}
          <div 
            className="absolute rounded-full"
            style={{
              width: "75%",
              height: "40%",
              top: "14%",
              left: "12.5%",
              background: `
                linear-gradient(
                  180deg,
                  hsl(var(--foreground) / 0.04) 0%,
                  transparent 100%
                )
              `,
              borderRadius: "50% 50% 50% 50%",
            }}
          />
        </motion.div>

        {/* Character Image with Interactive Animation */}
        <motion.div
          className="relative z-10"
          animate={{
            // Slow floating motion synced with sphere
            y: [0, -6, 0],
          }}
          transition={{
            duration: 6,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          <motion.div
            animate={{
              // Subtle head tilt toward CTA (left) on interaction
              rotate: shouldAnimate ? -1.5 : 0,
              // Minimal forward movement
              scale: shouldAnimate ? 1.01 : 1,
            }}
            transition={{
              duration: 0.75,
              ease: "easeInOut",
            }}
          >
            {/* Blueprint area enhancement - subtle forward push */}
            <motion.div
              className="relative"
              animate={{
                // Blueprints move forward subtly
                x: shouldAnimate ? -3 : 0,
                y: shouldAnimate ? -2 : 0,
              }}
              transition={{
                duration: 0.8,
                ease: "easeInOut",
              }}
            >
              <img
                src={contractorImage}
                alt="CasaLuma professional contractor with blueprints"
                className="w-full h-auto"
                style={{
                  maxWidth: "420px",
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom fade to blend with background */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none z-20"
          style={{
            background: "linear-gradient(to top, hsl(var(--background)) 0%, transparent 100%)",
          }}
        />
      </div>
    </div>
  );
};
