import { motion } from "framer-motion";
import { Check, Shield, Clock, Award, Users, ThumbsUp, MapPin } from "lucide-react";

const benefits = [
  { icon: Shield, text: "Licensed & Insured Professionals" },
  { icon: Clock, text: "Fast Response Times" },
  { icon: Award, text: "Premium Craftsmanship" },
  { icon: Users, text: "Multi-Service Convenience" },
  { icon: ThumbsUp, text: "100% Satisfaction Commitment" },
  { icon: MapPin, text: "Serving All Atlanta Metro" },
];

export const WhyChooseSection = () => {
  return (
    <section className="py-24 bg-background-dark relative">
      <div className="absolute inset-0 geometric-pattern opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Excellence in Every<br />
              <span className="text-gold-gradient">Project We Deliver</span>
            </h2>
            <p className="text-foreground-muted text-lg leading-relaxed mb-8">
              At CasaLuma Group, we're committed to providing Atlanta homeowners with 
              exceptional service, superior craftsmanship, and complete peace of mind. 
              Our multi-division approach means you get expert care for every aspect 
              of your home.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                    <benefit.icon className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-foreground text-sm font-medium">{benefit.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-6">
              <div className="card-premium rounded-2xl p-8 text-center">
                <span className="text-5xl font-serif font-bold text-gold-gradient">8+</span>
                <p className="text-foreground-muted mt-2">Years of Excellence</p>
              </div>
              <div className="card-premium rounded-2xl p-8 text-center">
                <span className="text-5xl font-serif font-bold text-gold-gradient">5K+</span>
                <p className="text-foreground-muted mt-2">Projects Completed</p>
              </div>
              <div className="card-premium rounded-2xl p-8 text-center">
                <span className="text-5xl font-serif font-bold text-gold-gradient">4.9</span>
                <p className="text-foreground-muted mt-2">Customer Rating</p>
              </div>
              <div className="card-premium rounded-2xl p-8 text-center">
                <span className="text-5xl font-serif font-bold text-gold-gradient">100%</span>
                <p className="text-foreground-muted mt-2">Satisfaction Rate</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
