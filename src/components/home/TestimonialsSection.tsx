import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    location: "Atlanta, GA",
    rating: 5,
    text: "CasaLuma Group transformed our entire home. From new windows to flooring, they handled everything professionally. Couldn't be happier with the results!",
    service: "Windows & Remodeling"
  },
  {
    name: "Michael R.",
    location: "Marietta, GA", 
    rating: 5,
    text: "Fast, reliable, and excellent craftsmanship. The team was professional from start to finish. Our kitchen renovation exceeded all expectations.",
    service: "Kitchen Remodel"
  },
  {
    name: "Jennifer K.",
    location: "Alpharetta, GA",
    rating: 5,
    text: "Finally found a company that does it all! No more juggling multiple contractors. CasaLuma is now our go-to for all home services.",
    service: "Home Services"
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="bg-background-deep py-24" id="testimonials">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-gold text-sm font-medium tracking-widest uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6">
            What Our <span className="text-gold italic">Clients Say</span>
          </h2>
          <p className="text-foreground-muted text-lg">
            Don't just take our word for it. Here's what homeowners across Atlanta have to say about working with CasaLuma Group.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              <div className="h-full bg-background border border-gold/20 rounded-xl p-8 hover:border-gold/40 transition-colors">
                {/* Quote Icon */}
                <div className="absolute -top-4 left-8">
                  <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center">
                    <Quote className="w-4 h-4 text-background" />
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4 pt-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-foreground-muted leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="pt-4 border-t border-gold/10">
                  <p className="text-foreground font-semibold">{testimonial.name}</p>
                  <p className="text-foreground-muted text-sm">{testimonial.location}</p>
                  <p className="text-gold text-sm mt-1">{testimonial.service}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
