import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const areas = [
  "Atlanta",
  "Marietta",
  "Kennesaw",
  "Smyrna",
  "Roswell",
  "Alpharetta",
  "Sandy Springs",
];

export const ServiceAreaSection = () => {
  return (
    <section className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <motion.div 
          className="max-w-3xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
            Coverage Area
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Proudly Serving<br />
            <span className="text-gold-gradient">Atlanta Metro Area</span>
          </h2>
          <p className="text-foreground-muted text-lg">
            Our team is ready to serve homeowners across the greater Atlanta metropolitan region.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {areas.map((area, index) => (
            <motion.div
              key={area}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-gold/30 bg-background-deep hover:border-gold hover:bg-gold/5 transition-all cursor-default"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <MapPin className="w-4 h-4 text-gold" />
              <span className="text-foreground font-medium">{area}</span>
            </motion.div>
          ))}
        </div>

        {/* Map Visual */}
        <motion.div 
          className="mt-16 relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="card-premium rounded-2xl p-12 text-center">
            <div className="w-full h-64 rounded-xl bg-background border border-gold/20 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-gold mx-auto mb-4 animate-float" />
                <p className="text-foreground text-xl font-serif">Atlanta Metropolitan Area</p>
                <p className="text-foreground-muted">Georgia, USA</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
