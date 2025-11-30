import { motion } from "framer-motion";
import { Shield, Clock, Award, Users, MapPin, ThumbsUp } from "lucide-react";

const benefits = [
  { icon: Shield, text: "Fully Licensed & Insured" },
  { icon: Users, text: "One Call for All Services" },
  { icon: Award, text: "Uncompromising Quality" },
  { icon: ThumbsUp, text: "Trusted by 500+ Families" },
  { icon: MapPin, text: "Local Atlanta Expertise" },
  { icon: Clock, text: "Prompt, Reliable Service" },
];

export const WhyChooseSection = () => {
  return (
    <section className="relative bg-background-dark py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 geometric-pattern" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold text-sm font-medium tracking-widest uppercase mb-4 block">
              Why Homeowners Choose Us
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6 leading-tight">
              Excellence Isn't Optional— <span className="text-gold italic">It's Our Standard</span>
            </h2>
            <p className="text-foreground-muted text-lg mb-8 leading-relaxed">
              At CasaLuma Group, we believe every home deserves the finest care. Our multi-division 
              approach means you get comprehensive, white-glove service from a team that treats your 
              home as if it were our own.
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.text}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-gold/10"
                >
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-foreground text-sm font-medium">{benefit.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { value: "9+", label: "Years of Excellence" },
              { value: "500+", label: "Happy Homeowners" },
              { value: "4.9", label: "Average Rating" },
              { value: "100%", label: "Satisfaction Rate" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="bg-background-deep border border-gold/20 rounded-xl p-6 text-center hover:border-gold/40 transition-colors"
              >
                <span className="text-4xl md:text-5xl font-serif text-gold block mb-2">{stat.value}</span>
                <span className="text-foreground-muted text-sm uppercase tracking-wider">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
