import { motion } from "framer-motion";
import { Shield, Award, Clock, Users } from "lucide-react";

const badges = [
  {
    icon: Shield,
    title: "Licensed & Insured",
    description: "Complete protection and peace of mind on every project."
  },
  {
    icon: Award,
    title: "Premium Craftsmanship",
    description: "Quality materials and expert installation, guaranteed."
  },
  {
    icon: Clock,
    title: "Responsive Service",
    description: "Prompt communication and efficient project timelines."
  },
  {
    icon: Users,
    title: "One-Stop Solution",
    description: "All your home services under one trusted brand."
  }
];

export const BadgesSection = () => {
  return (
    <section className="relative bg-background py-16 -mt-24 z-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                <badge.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="text-foreground font-serif text-lg mb-2">{badge.title}</h3>
              <p className="text-foreground-muted text-sm">{badge.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
