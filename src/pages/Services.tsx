import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Paintbrush, 
  Square, 
  Hammer, 
  DoorOpen, 
  Tv, 
  Armchair, 
  Ruler, 
  Wrench 
} from "lucide-react";

const services = [
  {
    icon: Square,
    title: "Drywall Repair",
    description: "Expert patching, seamless texturing, and flawless finishes for walls of any size.",
  },
  {
    icon: Paintbrush,
    title: "Interior Painting",
    description: "Premium paints applied with precision for beautiful, long-lasting results.",
  },
  {
    icon: Ruler,
    title: "LVP Flooring Installation",
    description: "Luxury vinyl plank flooring installed with meticulous care and attention.",
  },
  {
    icon: Hammer,
    title: "Carpentry Repairs",
    description: "Custom woodwork, trim restoration, and structural solutions by skilled craftsmen.",
  },
  {
    icon: DoorOpen,
    title: "Door Adjustments",
    description: "Precise fitting, hardware installation, and hinge adjustments for smooth operation.",
  },
  {
    icon: Tv,
    title: "TV Mounting",
    description: "Secure installation with professional cable management for a clean aesthetic.",
  },
  {
    icon: Armchair,
    title: "Furniture Assembly",
    description: "Expert assembly of furniture from any retailer, done right the first time.",
  },
  {
    icon: Ruler,
    title: "Baseboards & Trim",
    description: "Installation and repair of baseboards, crown molding, and decorative trim.",
  },
  {
    icon: Wrench,
    title: "General Handyman",
    description: "Comprehensive maintenance and repair services for all your home needs.",
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-background relative">
        <div className="absolute inset-0 hero-rays opacity-40" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
              Home Services Division
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Expert Handyman<br />
              <span className="text-gold-gradient">Services in Atlanta</span>
            </h1>
            <p className="text-foreground-muted text-lg leading-relaxed">
              From minor repairs to significant improvements, our skilled professionals 
              deliver exceptional craftsmanship on every project—large or small.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background-deep">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="card-premium rounded-xl p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <div className="w-14 h-14 mb-6 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center">
                  <service.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-foreground-muted text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Coverage Section */}
      <section className="py-16 bg-background-deep border-t border-gold/10">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
              Service Coverage
            </span>
            <p className="text-foreground-muted text-lg leading-relaxed">
              CasaLuma Group proudly serves homeowners across Georgia, North Carolina, South Carolina, and Tennessee.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-foreground-muted text-lg mb-8">
              Schedule a consultation with our team and let us handle your home improvement project.
            </p>
            <Button asChild variant="gold" size="xl">
              <Link to="/quote" className="flex items-center gap-2">
                Request Free Estimate
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
