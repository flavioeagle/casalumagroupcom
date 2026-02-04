import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import contractorImage from "@/assets/casaluma-contractor.jpg";

interface ContractorCharacterProps {
  className?: string;
}

export const ContractorCharacter = ({ className = "" }: ContractorCharacterProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Character Image with subtle hover animation */}
      <motion.div
        className="relative cursor-pointer"
        animate={{
          // Subtle rotation toward CTA on hover (like turning head slightly)
          rotateY: isHovered ? 3 : 0,
          // Very subtle scale for engagement
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{
          duration: 0.4,
          ease: "easeOut",
        }}
        style={{
          transformStyle: "preserve-3d",
          perspective: "1000px",
        }}
      >
        <img
          src={contractorImage}
          alt="CasaLuma professional contractor ready to help"
          className="w-full h-auto rounded-lg shadow-2xl shadow-black/30"
          style={{
            maxWidth: "400px",
          }}
        />
        
        {/* Subtle gold glow on hover */}
        <motion.div
          className="absolute inset-0 rounded-lg pointer-events-none"
          animate={{
            boxShadow: isHovered 
              ? "0 0 40px rgba(212, 175, 55, 0.15), 0 0 80px rgba(212, 175, 55, 0.08)" 
              : "0 0 0px rgba(212, 175, 55, 0)",
          }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>

      {/* Tooltip on hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 z-20"
          >
            <div className="relative">
              {/* Tooltip content */}
              <div className="bg-background-dark/95 backdrop-blur-sm border border-gold/30 rounded-lg px-4 py-2.5 shadow-xl shadow-black/20">
                <p className="text-foreground text-sm font-medium whitespace-nowrap">
                  Need help? <span className="text-gold">Call us.</span>
                </p>
              </div>
              
              {/* Tooltip arrow */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
                <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-gold/30" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pointing gesture indicator - subtle hand icon animation */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="absolute top-1/3 -right-8 z-10"
          >
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              className="text-gold"
            >
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="drop-shadow-lg"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
