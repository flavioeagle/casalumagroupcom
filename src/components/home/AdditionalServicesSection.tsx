import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layers, Paintbrush, Trash2, Wrench, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Layers,
    title: "Flooring Installation",
    description: "Hardwood, LVP, tile, and carpet — precision installation across all room types.",
    href: "/our-services",
  },
  {
    icon: Paintbrush,
    title: "Interior & Exterior Painting",
    description: "Professional finish work, color consultation, and premium materials included.",
    href: "/our-services",
  },
  {
    icon: Trash2,
    title: "Junk Removal",
    description: "Fast, clean haul-away service for renovations, move-outs, and general cleanups.",
    href: "/junk-removal",
  },
  {
    icon: Wrench,
    title: "Home Maintenance",
    description: "Preventive care plans and reactive repairs to keep your home in peak condition.",
    href: "/home-maintenance",
  },
];

export const AdditionalServicesSection = () => {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: "hsl(var(--background-deep))" }}
    >
      {/* subtle background pattern */}
      <div className="absolute inset-0 geometric-pattern opacity-20 pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span
            className="text-xs font-semibold tracking-[0.3em] uppercase block mb-4"
            style={{ color: "hsl(var(--gold) / 0.7)" }}
          >
            Beyond Remodeling
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4 leading-tight">
            Complete Property Services{" "}
            <span className="italic font-normal" style={{ color: "hsl(var(--gold))" }}>
              Under One Roof
            </span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: "hsl(var(--foreground) / 0.5)" }}>
            One call. One team. Everything your property needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                to={service.href}
                className="group block p-6 h-full transition-all duration-300"
                style={{
                  background: "hsl(var(--background) / 0.6)",
                  border: "1px solid hsl(var(--gold) / 0.1)",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "hsl(var(--gold) / 0.3)";
                  (e.currentTarget as HTMLElement).style.background = "hsl(var(--background) / 0.9)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = "hsl(var(--gold) / 0.1)";
                  (e.currentTarget as HTMLElement).style.background = "hsl(var(--background) / 0.6)";
                }}
              >
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center mb-5"
                  style={{
                    background: "hsl(var(--gold) / 0.08)",
                    border: "1px solid hsl(var(--gold) / 0.2)",
                  }}
                >
                  <service.icon className="w-5 h-5" style={{ color: "hsl(var(--gold) / 0.8)" }} />
                </div>
                <h3 className="text-foreground font-serif text-base mb-2 group-hover:text-foreground transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "hsl(var(--foreground) / 0.45)" }}>
                  {service.description}
                </p>
                <span
                  className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-widest uppercase transition-colors"
                  style={{ color: "hsl(var(--gold) / 0.6)" }}
                >
                  Learn More
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
