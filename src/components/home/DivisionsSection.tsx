import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Wrench, DoorOpen, PaintBucket, ArrowRight, ExternalLink } from "lucide-react";

const divisions = [
  {
    icon: Sparkles,
    title: "CasaLuma Clean",
    description: "Meticulous residential and commercial cleaning services. Deep cleaning, move-in/out preparation, and recurring maintenance tailored to your lifestyle.",
    href: "https://casalumaclean.com",
    external: true,
    cta: "Visit Website",
  },
  {
    icon: Wrench,
    title: "Home Services",
    description: "Comprehensive home maintenance including precision drywall repair, expert painting, custom carpentry, TV mounting, furniture assembly, and skilled repairs.",
    href: "/services",
    external: false,
    cta: "View Services",
  },
  {
    icon: DoorOpen,
    title: "Windows & Doors",
    description: "Premium installation and replacement of energy-efficient windows, elegant entry doors, interior doors, sliding glass doors, and sophisticated French doors.",
    href: "/windows",
    external: false,
    cta: "Learn More",
  },
  {
    icon: PaintBucket,
    title: "Remodeling & Flooring",
    description: "Transform your space with luxury vinyl plank flooring, designer interior painting, kitchen refinements, bathroom renovations, and stunning accent walls.",
    href: "/remodel",
    external: false,
    cta: "Explore Options",
  },
];

export const DivisionsSection = () => {
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-gold text-sm font-medium tracking-widest uppercase mb-4 block">
            Our Specialized Divisions
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6">
            Complete Home Care <span className="text-gold italic">Under One Roof</span>
          </h2>
          <p className="text-foreground-muted text-lg">
            From pristine cleaning to stunning renovations, CasaLuma Group provides end-to-end home services 
            through our specialized divisions—each dedicated to excellence in their craft.
          </p>
        </motion.div>

        {/* Division Cards - 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {divisions.map((division, index) => (
            <motion.div
              key={division.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full bg-background-deep border border-gold/20 rounded-xl p-8 transition-all duration-500 hover:border-gold/50 hover:shadow-[0_0_40px_rgba(212,175,55,0.1)]">
                {/* Icon */}
                <div className="w-14 h-14 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                  <division.icon className="w-7 h-7 text-gold" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-serif text-foreground mb-3 group-hover:text-gold transition-colors">
                  {division.title}
                </h3>
                <p className="text-foreground-muted mb-6 leading-relaxed">
                  {division.description}
                </p>

                {/* CTA */}
                {division.external ? (
                  <a
                    href={division.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gold font-medium hover:text-gold-soft transition-colors"
                  >
                    {division.cta}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    to={division.href}
                    className="inline-flex items-center gap-2 text-gold font-medium hover:text-gold-soft transition-colors group/link"
                  >
                    {division.cta}
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
