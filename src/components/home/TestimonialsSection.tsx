import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Jennifer M.",
    location: "Sandy Springs",
    rating: 5,
    text: "CasaLuma transformed our home! The window replacement was flawless, and the team was incredibly professional. Highly recommend their services.",
  },
  {
    name: "Robert K.",
    location: "Marietta",
    rating: 5,
    text: "We've used their cleaning and handyman services multiple times. Always punctual, thorough, and the results exceed expectations every time.",
  },
  {
    name: "Sarah L.",
    location: "Alpharetta",
    rating: 5,
    text: "The remodeling team did an amazing job on our kitchen. From flooring to backsplash, everything was done with attention to detail and craftsmanship.",
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-background-deep relative">
      <div className="absolute inset-0 hero-rays opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="max-w-3xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
            What Our Clients<br />
            <span className="text-gold-gradient">Say About Us</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="card-premium rounded-2xl p-8 relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Quote className="w-10 h-10 text-gold/20 absolute top-6 right-6" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-foreground-muted leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-soft flex items-center justify-center">
                  <span className="text-background font-serif font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-foreground font-medium">{testimonial.name}</p>
                  <p className="text-foreground-muted text-sm">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
