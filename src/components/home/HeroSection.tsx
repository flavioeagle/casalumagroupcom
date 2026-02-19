import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Play } from "lucide-react";
import contractorImage from "@/assets/casaluma-contractor.png";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dark gradient background */}
      <div 
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, hsl(215, 45%, 8%) 0%, hsl(220, 40%, 11%) 40%, hsl(210, 35%, 14%) 100%)",
        }}
      />

      {/* Subtle geometric ray accents */}
      <div className="absolute inset-0 hero-rays opacity-20" />

      {/* Gold glow accent top-left */}
      <div 
        className="absolute -top-20 -left-20 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "hsl(var(--gold))" }}
      />
      {/* Gold glow bottom-right */}
      <div 
        className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full opacity-8 blur-3xl pointer-events-none"
        style={{ background: "hsl(var(--gold) / 0.08)" }}
      />

      {/* Content + Avatar grid */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen py-32">

          {/* LEFT — Text content */}
          <div className="flex flex-col items-start text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="flex items-center gap-2 mb-6"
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
              className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-serif font-medium leading-[1.05] mb-5 tracking-tight"
            >
              <span className="text-foreground block">Luxury Kitchen &</span>
              <span className="text-foreground block">Bathroom</span>
              <span className="block italic font-normal mt-1" style={{ color: "hsl(var(--gold))" }}>
                Remodeling.
              </span>
            </motion.h1>

            {/* Gold divider line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.55, ease: "easeOut" }}
              className="origin-left mb-6"
              style={{
                width: "80px",
                height: "2px",
                background: "linear-gradient(90deg, hsl(var(--gold)), transparent)",
              }}
            />

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="text-base sm:text-lg md:text-xl font-light mb-3 leading-relaxed max-w-lg"
              style={{ color: "hsl(var(--foreground) / 0.75)" }}
            >
              Managed from start to finish.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="text-sm sm:text-base font-light mb-10 leading-relaxed max-w-lg"
              style={{ color: "hsl(var(--foreground) / 0.55)" }}
            >
              Professional crews. Clear timelines. Real results.
              <br />
              <span style={{ color: "hsl(var(--gold) / 0.8)" }}>Serving Atlanta &amp; Surrounding Areas.</span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 items-start"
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
                <Link to="/remodel" className="flex items-center gap-3">
                  Get a Free Remodeling Estimate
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
                  View Our Projects
                </Link>
              </Button>
            </motion.div>

            {/* Call now */}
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
                Or call us: (470) 833-8890
              </a>
            </motion.div>

            {/* Trust bullets */}
            <motion.div
              className="flex flex-wrap gap-5 mt-10"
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

          {/* RIGHT — Avatar character */}
          <motion.div
            className="hidden lg:flex items-center justify-center relative"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          >
            {/* Glowing circle behind avatar */}
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: "420px",
                height: "420px",
                background: "radial-gradient(ellipse at center, hsl(var(--gold) / 0.06) 0%, transparent 70%)",
                border: "1px solid hsl(var(--gold) / 0.08)",
              }}
            />
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: "320px",
                height: "320px",
                background: "radial-gradient(ellipse at center, hsl(var(--gold) / 0.04) 0%, transparent 70%)",
                border: "1px solid hsl(var(--gold) / 0.12)",
              }}
            />

            {/* Floating avatar */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
              style={{ width: "380px" }}
            >
              <img
                src={contractorImage}
                alt="CasaLuma specialist"
                className="w-full h-auto select-none pointer-events-none"
                style={{ filter: "drop-shadow(0 20px 60px hsl(var(--background-dark) / 0.8))" }}
                draggable={false}
              />
            </motion.div>

            {/* Floating badge — top left of avatar */}
            <motion.div
              className="absolute top-12 -left-6 px-4 py-3 rounded-sm"
              style={{
                background: "hsl(var(--background-deep) / 0.95)",
                border: "1px solid hsl(var(--gold) / 0.25)",
                backdropFilter: "blur(12px)",
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: "hsl(var(--gold))" }}>500+ Projects</p>
              <p className="text-[10px] mt-0.5" style={{ color: "hsl(var(--foreground) / 0.5)" }}>Delivered in Atlanta</p>
            </motion.div>

            {/* Floating badge — bottom right of avatar */}
            <motion.div
              className="absolute bottom-16 -right-4 px-4 py-3 rounded-sm"
              style={{
                background: "hsl(var(--background-deep) / 0.95)",
                border: "1px solid hsl(var(--gold) / 0.25)",
                backdropFilter: "blur(12px)",
              }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: "hsl(var(--gold))" }}>4.9 ★ Rating</p>
              <p className="text-[10px] mt-0.5" style={{ color: "hsl(var(--foreground) / 0.5)" }}>Verified by homeowners</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
