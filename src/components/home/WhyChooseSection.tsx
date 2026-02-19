import { motion } from "framer-motion";
import { Users, Phone, Tag, Shield, LayoutList, Star } from "lucide-react";

const benefits = [
  {
    icon: Users,
    title: "Managed Crews — Not Random Labor",
    description: "Every project is staffed with vetted, professional tradespeople coordinated by our project managers.",
  },
  {
    icon: Phone,
    title: "One Point of Contact",
    description: "No juggling multiple contractors. You communicate with one dedicated manager from demo to delivery.",
  },
  {
    icon: Tag,
    title: "Clear Estimates & Transparent Pricing",
    description: "Fixed-price quotes with no hidden fees. You know exactly what you're paying before we start.",
  },
  {
    icon: Shield,
    title: "Licensed & Insured Partners",
    description: "All work is covered. Our crews are fully licensed, bonded, and insured on every job.",
  },
  {
    icon: LayoutList,
    title: "Full Project Coordination",
    description: "We handle scheduling, materials procurement, inspections, and final walkthrough — all of it.",
  },
  {
    icon: Star,
    title: "4.9-Star Rated by Homeowners",
    description: "Over 500 completed projects with consistently 5-star outcomes and repeat clientele.",
  },
];

export const WhyChooseSection = () => {
  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{ background: "hsl(var(--background-dark))" }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 geometric-pattern opacity-25 pointer-events-none" />

      {/* Gold glow top center */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "hsl(var(--gold))" }}
      />

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span
            className="text-xs font-semibold tracking-[0.3em] uppercase block mb-4"
            style={{ color: "hsl(var(--gold))" }}
          >
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-5 leading-tight">
            Why Homeowners Choose{" "}
            <span className="italic font-normal" style={{ color: "hsl(var(--gold))" }}>
              CasaLuma
            </span>
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "hsl(var(--foreground) / 0.55)" }}
          >
            We're not just contractors — we're your remodeling partner, from first call to final reveal.
          </p>
        </motion.div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="flex gap-4 p-6"
              style={{
                background: "hsl(var(--background) / 0.5)",
                border: "1px solid hsl(var(--gold) / 0.12)",
              }}
            >
              {/* Icon */}
              <div
                className="w-11 h-11 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                style={{
                  background: "hsl(var(--gold) / 0.1)",
                  border: "1px solid hsl(var(--gold) / 0.25)",
                }}
              >
                <benefit.icon className="w-5 h-5" style={{ color: "hsl(var(--gold))" }} />
              </div>

              {/* Text */}
              <div>
                <h3 className="text-foreground font-medium text-sm leading-snug mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "hsl(var(--foreground) / 0.5)" }}>
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
