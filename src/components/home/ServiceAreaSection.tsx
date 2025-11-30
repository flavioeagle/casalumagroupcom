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
    <section className="bg-background py-24" id="areas">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Map Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square max-w-lg mx-auto relative">
              {/* Decorative circles */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full rounded-full border border-gold/10" />
              </div>
              <div className="absolute inset-8 flex items-center justify-center">
                <div className="w-full h-full rounded-full border border-gold/20" />
              </div>
              <div className="absolute inset-16 flex items-center justify-center">
                <div className="w-full h-full rounded-full border border-gold/30" />
              </div>
              
              {/* Center point */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-gold/20 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-gold/30 flex items-center justify-center">
                    <MapPin className="w-10 h-10 text-gold" />
                  </div>
                </div>
              </div>

              {/* Area dots */}
              {areas.map((area, index) => {
                const angle = (index / areas.length) * Math.PI * 2 - Math.PI / 2;
                const radius = 42;
                const x = 50 + Math.cos(angle) * radius;
                const y = 50 + Math.sin(angle) * radius;
                
                return (
                  <motion.div
                    key={area}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="absolute w-3 h-3 bg-gold rounded-full"
                    style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                  />
                );
              })}
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold text-sm font-medium tracking-widest uppercase mb-4 block">
              Service Coverage
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6 leading-tight">
              Proudly Serving the <span className="text-gold italic">Atlanta Metro</span>
            </h2>
            <p className="text-foreground-muted text-lg mb-8 leading-relaxed">
              From the heart of Atlanta to surrounding communities, CasaLuma Group delivers 
              premium home services to discerning homeowners throughout the metropolitan area.
            </p>

            {/* Areas Grid */}
            <div className="grid grid-cols-2 gap-3">
              {areas.map((area, index) => (
                <motion.div
                  key={area}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-background-deep border border-gold/10 hover:border-gold/30 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                  <span className="text-foreground font-medium">{area}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
