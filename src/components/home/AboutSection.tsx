import { motion } from "framer-motion";
import { Building2, Users, CheckCircle, Briefcase } from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "Multi-Division Company",
    description: "Four specialized divisions under one trusted brand for complete home care.",
  },
  {
    icon: CheckCircle,
    title: "Licensed & Insured",
    description: "Full licensing and comprehensive insurance for your peace of mind.",
  },
  {
    icon: Users,
    title: "Expert Professionals",
    description: "Highly trained craftsmen with years of experience in their fields.",
  },
  {
    icon: Briefcase,
    title: "Total Home Solutions",
    description: "From cleaning to remodeling, we handle every aspect of home improvement.",
  },
];

export const AboutSection = () => {
  return (
    <section className="py-24 bg-background-deep relative">
      <div className="absolute inset-0 hero-rays opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="max-w-3xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
            About Our Company
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Atlanta's Premier<br />
            <span className="text-gold-gradient">Home Services Group</span>
          </h2>
          <p className="text-foreground-muted text-lg leading-relaxed">
            CasaLuma Group is Atlanta's trusted multi-division home services company. 
            We bring together the best professionals in cleaning, general services, 
            windows & doors, and remodeling under one powerful brand.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="card-premium rounded-xl p-8 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center">
                <feature.icon className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-foreground-muted text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
