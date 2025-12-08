import { motion } from "framer-motion";
import { Star } from "lucide-react";
import promoBannerBg from "@/assets/promo-banner-bg.jpg";

export const PromoSection = () => {
  const whatsappLink = "https://wa.me/14708338890?text=Hi!%20I'd%20like%20a%20Deep%20Clean%20quote.%20My%20ZIP%20is:%20____";

  return (
    <section className="relative w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${promoBannerBg})` }}
      />
      
      {/* Dark Navy Overlay */}
      <div className="absolute inset-0 bg-[#0A0F1B]/70" />
      
      {/* Content */}
      <div className="relative z-10 py-10 md:py-14">
        <div className="container mx-auto px-4">
          <motion.div 
            className="flex flex-col items-center justify-center text-center gap-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Star Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Star className="w-8 h-8 text-gold fill-gold/30" />
            </motion.div>

            {/* Promo Text */}
            <div className="flex flex-col items-center gap-3">
              <h2 className="text-gold font-serif text-2xl md:text-3xl lg:text-4xl font-semibold tracking-wide">
                Holiday Deep Clean Special — Starting at $249
              </h2>
              <p className="text-gold/80 text-base md:text-lg font-light max-w-2xl">
                FREE Inside Oven or Inside Fridge included this month only.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-2">
              {/* Primary Button */}
              <motion.a
                href="/quote"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-gold text-[#0A0F1B] font-semibold text-sm md:text-base tracking-wide rounded-md shadow-lg shadow-gold/25 hover:bg-gold-light hover:shadow-gold/40 transition-all duration-300 min-w-[180px]"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Get My Quote
              </motion.a>

              {/* Secondary Button */}
              <motion.a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-transparent border-2 border-gold text-gold font-semibold text-sm md:text-base tracking-wide rounded-md hover:bg-gold/10 transition-all duration-300 min-w-[180px]"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Chat on WhatsApp
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
