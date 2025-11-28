import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles, Wrench, Square, PaintBucket, ArrowRight, ExternalLink } from "lucide-react";

const divisions = [
  {
    icon: Sparkles,
    title: "CasaLuma Clean",
    description: "Professional residential and commercial cleaning services. Deep cleaning, move-in/out cleaning, and recurring maintenance.",
    href: "https://casalumaclean.com",
    external: true,
    cta: "Visit Site",
  },
  {
    icon: Wrench,
    title: "Home Services",
    description: "Complete handyman services including drywall repair, painting, carpentry, TV mounting, furniture assembly, and more.",
    href: "/services",
    external: false,
    cta: "Learn More",
  },
  {
    icon: Square,
    title: "Windows & Doors",
    description: "Expert window and door installation, replacement, and repair. Sliding doors, French doors, and energy-efficient options.",
    href: "/windows",
    external: false,
    cta: "Learn More",
  },
  {
    icon: PaintBucket,
    title: "Remodeling & Flooring",
    description: "Transform your space with LVP flooring, painting, kitchen upgrades, bathroom renovations, and custom carpentry.",
    href: "/remodel",
    external: false,
    cta: "Learn More",
  },
];

export const DivisionsSection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="max-w-3xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
            Our Divisions
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Complete Home Care<br />
            <span className="text-gold-gradient">Under One Roof</span>
          </h2>
          <p className="text-foreground-muted text-lg">
            Four specialized divisions working together to meet all your home service needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {divisions.map((division, index) => (
            <motion.div
              key={index}
              className="card-premium rounded-2xl p-8 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 shrink-0 rounded-xl bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/30 flex items-center justify-center group-hover:border-gold transition-colors">
                  <division.icon className="w-8 h-8 text-gold" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-serif font-semibold text-foreground mb-3">
                    {division.title}
                  </h3>
                  <p className="text-foreground-muted leading-relaxed mb-6">
                    {division.description}
                  </p>
                  {division.external ? (
                    <Button asChild variant="outline" className="group/btn">
                      <a href={division.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                        {division.cta}
                        <ExternalLink className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </a>
                    </Button>
                  ) : (
                    <Button asChild variant="outline" className="group/btn">
                      <Link to={division.href} className="flex items-center gap-2">
                        {division.cta}
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
