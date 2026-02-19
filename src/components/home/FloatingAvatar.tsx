import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import contractorImage from "@/assets/casaluma-contractor.png";

export const FloatingAvatar = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const avatarRef = useRef<HTMLDivElement>(null);
  const bubbleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMobile = useIsMobile();

  const avatarSize = isMobile ? 88 : 112;
  const bubbleSize = avatarSize * 1.05;

  // Show avatar after scrolling past hero
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight * 0.5;
      setIsVisible(scrollY > heroHeight);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-show speech bubble after 5 seconds of avatar being visible
  useEffect(() => {
    if (isVisible) {
      bubbleTimerRef.current = setTimeout(() => {
        setShowBubble(true);
        // Hide bubble after 4 seconds
        setTimeout(() => setShowBubble(false), 4000);
      }, 5000);
    }
    return () => {
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    };
  }, [isVisible]);

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });

      // Focus first input after scroll
      setTimeout(() => {
        const firstInput = contactSection.querySelector<HTMLInputElement>(
          "input, textarea, select"
        );
        if (firstInput) firstInput.focus({ preventScroll: true });
      }, 700);

      // Add glow animation to contact section for 2 seconds
      contactSection.classList.add("contact-glow");
      setTimeout(() => contactSection.classList.remove("contact-glow"), 2000);
    }
    setShowBubble(false);
  };

  if (!isVisible) return null;

  return (
    <motion.div
      ref={avatarRef}
      className="fixed z-50"
      style={{
        right: isMobile ? 12 : 32,
        top: "50%",
        translateY: "-50%",
        transform: "translateY(-50%)",
      }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="relative flex flex-col items-center">
        {/* Speech bubble — hover or auto-trigger */}
        <AnimatePresence>
          {(isHovered || showBubble) && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.92 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute whitespace-nowrap px-4 py-2.5 rounded-sm pointer-events-none"
              style={{
                bottom: "calc(100% + 12px)",
                right: 0,
                background: "hsl(var(--background-deep) / 0.96)",
                backdropFilter: "blur(8px)",
                border: "1px solid hsl(var(--gold) / 0.2)",
                boxShadow: "0 4px 20px hsl(var(--background-dark) / 0.4)",
                maxWidth: isMobile ? 200 : 240,
                whiteSpace: "normal",
                textAlign: "right",
              }}
            >
              <p
                className="text-xs font-light leading-relaxed"
                style={{ color: "hsl(var(--foreground) / 0.85)" }}
              >
                Ready to transform your space?{" "}
                <span style={{ color: "hsl(var(--gold))" }}>Let's talk.</span>
              </p>
              {/* Bubble tail */}
              <div
                className="absolute"
                style={{
                  bottom: -6,
                  right: bubbleSize / 2 - 6,
                  width: 12,
                  height: 12,
                  background: "hsl(var(--background-deep) / 0.96)",
                  border: "1px solid hsl(var(--gold) / 0.2)",
                  borderTop: "none",
                  borderLeft: "none",
                  transform: "rotate(45deg)",
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Glass Bubble Container — fully clickable */}
        <motion.div
          className="relative cursor-pointer flex items-center justify-center select-none"
          style={{
            width: bubbleSize,
            height: bubbleSize,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at 30% 20%, hsl(var(--background) / 0.7) 0%, hsl(var(--background-deep) / 0.85) 60%, hsl(var(--background-dark) / 0.9) 100%)",
            border: "1px solid hsl(var(--gold) / 0.12)",
            boxShadow: isHovered
              ? `0 0 0 3px hsl(var(--gold) / 0.18), 0 8px 32px hsl(var(--background-dark) / 0.55), 0 0 20px hsl(var(--gold) / 0.12)`
              : `0 5px 18px hsl(var(--background-dark) / 0.35), 0 2px 6px hsl(var(--background-dark) / 0.15)`,
            transition: "box-shadow 0.3s ease",
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={scrollToContact}
          onTouchEnd={(e) => {
            e.preventDefault();
            scrollToContact();
          }}
          animate={{
            scale: isHovered ? 1.05 : 1,
            rotateY: isHovered ? 4 : 0,
            rotateX: isHovered ? -2 : 0,
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          whileTap={{ scale: 0.96 }}
        >
          {/* Avatar Image */}
          <div
            className="relative overflow-hidden rounded-full flex items-center justify-center"
            style={{ width: avatarSize, height: avatarSize }}
          >
            <img
              src={contractorImage}
              alt="CasaLuma assistant — click to contact us"
              className="absolute pointer-events-none"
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
              background:
                "linear-gradient(135deg, hsl(var(--foreground) / 0.02) 0%, transparent 40%)",
            }}
          />
        </motion.div>

        {/* "Tap to contact" label on mobile */}
        {isMobile && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 1 }}
            className="mt-1.5 text-[9px] tracking-widest uppercase"
            style={{ color: "hsl(var(--foreground) / 0.4)" }}
          >
            Tap
          </motion.span>
        )}
      </div>
    </motion.div>
  );
};
