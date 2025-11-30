import { motion } from "framer-motion";

const stats = [
  { value: "500", suffix: "+", label: "Projects Completed", description: "Delivered with precision and meticulous attention to detail." },
  { value: "9", suffix: "+", label: "Years of Excellence", description: "Proudly serving Atlanta homeowners since 2015." },
  { value: "150", suffix: "+", label: "5-Star Reviews", description: "Trusted by families throughout the metro area." },
];

export const StatsSection = () => {
  return (
    <section className="bg-background-deep py-20 border-y border-gold/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="text-center"
            >
              <div className="flex items-baseline justify-center gap-1 mb-3">
                <span className="text-5xl md:text-6xl font-serif text-gold">{stat.value}</span>
                <span className="text-3xl md:text-4xl font-serif text-gold">{stat.suffix}</span>
              </div>
              <h3 className="text-foreground font-semibold text-lg uppercase tracking-wider mb-2">
                {stat.label}
              </h3>
              <p className="text-foreground-muted text-sm max-w-xs mx-auto">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
