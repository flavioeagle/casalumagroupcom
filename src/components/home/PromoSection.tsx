import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export const PromoSection = () => {
  const whatsappLink = "https://wa.me/14708338890?text=Hi!%20I'd%20like%20a%20Deep%20Clean%20quote.%20My%20ZIP%20is:%20____";

  return (
    <section className="w-full bg-[#0A0F1B] py-6 md:py-8 border-b border-gold/20">
      <div className="container mx-auto px-4">
        <motion.div 
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-center md:text-left"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Promo Text */}
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-gold font-serif text-lg md:text-xl font-semibold tracking-wide">
                Holiday Deep Clean Special — Starting at $249
              </span>
              <Sparkles className="w-4 h-4 text-gold hidden md:block" />
            </div>
            <span className="text-gold/80 text-sm md:text-base font-light">
              FREE Inside Oven or Inside Fridge included this month.
            </span>
          </div>

          {/* CTA Button */}
          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-2.5 bg-gold text-[#0A0F1B] font-semibold text-sm tracking-wide rounded-md shadow-lg shadow-gold/20 hover:bg-gold-light hover:shadow-gold/30 transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Get My Quote
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
