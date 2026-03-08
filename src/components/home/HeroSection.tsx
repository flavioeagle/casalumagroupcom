import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Play } from "lucide-react";
import { useRef } from "react";

export const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src="/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/placeholder.svg"
      />

      {/* Dark overlay 40% */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center py-32">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-6"
        >
          <span
            className="text-[10px] font-semibold tracking-[0.3em] uppercase px-3 py-1.5"
            style={{
              background: "hsl(var(--gold) / 0.12)",
              border: "1px solid hsl(var(--gold) / 0.3)",
              color: "hsl(var(--gold))",
            }}
          >
            Atlanta's Premier Remodeling Group
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.05] mb-5 tracking-tight text-foreground"
        >
          CasaLuma Remodeling
        </motion.h1>

        {/* Gold divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.55, ease: "easeOut" }}
          className="origin-center mb-6"
          style={{
            width: "80px",
            height: "2px",
            background: "linear-gradient(90deg, transparent, hsl(var(--gold)), transparent)",
          }}
        />

        {/* Services line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="text-base sm:text-lg md:text-xl font-light mb-2 tracking-widest uppercase"
          style={{ color: "hsl(var(--gold))" }}
        >
          Kitchen • Bathroom • Flooring • Painting
        </motion.p>

        {/* Location */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="text-sm sm:text-base font-light mb-10 leading-relaxed"
          style={{ color: "hsl(var(--foreground) / 0.6)" }}
        >
          Serving Marietta &amp; Greater Atlanta
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
        >
          <Button
            asChild
            variant="gold"
            size="xl"
            className="rounded-none px-8 py-5 text-sm tracking-widest uppercase font-semibold shadow-lg"
            style={{ boxShadow: "0 8px 32px hsl(var(--gold) / 0.25)" }}
          >
            <Link to="/quote#quote-form" className="flex items-center gap-3">
              Get Free Estimate
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="xl"
            className="rounded-none px-8 py-5 text-sm tracking-widest uppercase font-medium"
            style={{
              borderColor: "hsl(var(--gold) / 0.35)",
              color: "hsl(var(--gold))",
            }}
          >
            <Link to="/remodel" className="flex items-center gap-2">
              <Play className="w-3.5 h-3.5 fill-current" />
              View Projects
            </Link>
          </Button>
        </motion.div>

        {/* Phone */}
        <motion.div
          className="mt-7"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <a
            href="tel:+14708338890"
            className="inline-flex items-center gap-2 text-sm tracking-wide transition-colors"
            style={{ color: "hsl(var(--gold) / 0.7)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "hsl(var(--gold))")}
            onMouseLeave={e => (e.currentTarget.style.color = "hsl(var(--gold) / 0.7)")}
          >
            <Phone className="w-4 h-4" />
            Call / Text: (470) 833-8890
          </a>
        </motion.div>

        {/* Trust bullets */}
        <motion.div
          className="flex flex-wrap justify-center gap-5 mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          {["Licensed & Insured", "Free Consultations", "Fixed-Price Estimates"].map(t => (
            <span key={t} className="flex items-center gap-2 text-xs" style={{ color: "hsl(var(--foreground) / 0.5)" }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "hsl(var(--gold))" }} />
              {t}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
