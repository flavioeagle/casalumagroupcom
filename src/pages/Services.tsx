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
    description: "Expert drywall patching, hole repair, and texture matching for seamless walls.",
  },
  {
    icon: Paintbrush,
    title: "Interior Painting",
    description: "Professional painting with premium paints for beautiful, lasting finishes.",
  },
  {
    icon: Ruler,
    title: "LVP Flooring Installation",
    description: "Luxury vinyl plank flooring installed with precision and care.",
  },
  {
    icon: Hammer,
    title: "Carpentry Repairs",
    description: "Custom woodwork, trim repair, and structural carpentry solutions.",
  },
  {
    icon: DoorOpen,
    title: "Door Adjustments",
    description: "Door fitting, hinge adjustments, and hardware installation.",
  },
  {
    icon: Tv,
    title: "TV Mounting",
    description: "Secure TV installation with cable management for clean aesthetics.",
  },
  {
    icon: Armchair,
    title: "Furniture Assembly",
    description: "Professional assembly of furniture from any brand or retailer.",
  },
  {
    icon: Ruler,
    title: "Baseboards & Trim",
    description: "Installation and repair of baseboards, crown molding, and trim work.",
  },
  {
    icon: Wrench,
    title: "General Handyman",
    description: "Comprehensive handyman services for all your home maintenance needs.",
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
              Complete Handyman<br />
              <span className="text-gold-gradient">Services in Atlanta</span>
            </h1>
            <p className="text-foreground-muted text-lg leading-relaxed">
              From minor repairs to major improvements, our skilled professionals deliver 
              quality craftsmanship for every home project.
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
              Book a home service appointment and let our experts handle your project.
            </p>
            <Button asChild variant="gold" size="xl">
              <Link to="/quote" className="flex items-center gap-2">
                Book Appointment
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
