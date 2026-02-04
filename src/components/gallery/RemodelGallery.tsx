import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Luxury Kitchen - Before/After
import luxuryBefore1 from "@/assets/gallery/kitchen-luxury-before-1.jpg";
import luxuryBefore2 from "@/assets/gallery/kitchen-luxury-before-2.jpg";
import luxuryAfter1 from "@/assets/gallery/kitchen-luxury-after-1.jpg";
import luxuryAfter2 from "@/assets/gallery/kitchen-luxury-after-2.jpg";
import luxuryAfter3 from "@/assets/gallery/kitchen-luxury-after-3.jpg";
import luxuryAfter4 from "@/assets/gallery/kitchen-luxury-after-4.jpg";

// Rustic Kitchen
import rustic1 from "@/assets/gallery/kitchen-rustic-1.jpg";
import rustic2 from "@/assets/gallery/kitchen-rustic-2.jpg";
import rustic3 from "@/assets/gallery/kitchen-rustic-3.jpg";
import rustic4 from "@/assets/gallery/kitchen-rustic-4.jpg";

// Custom Kitchen with Live Edge
import custom1 from "@/assets/gallery/kitchen-custom-1.jpg";
import custom2 from "@/assets/gallery/kitchen-custom-2.jpg";
import custom3 from "@/assets/gallery/kitchen-custom-3.jpg";
import custom4 from "@/assets/gallery/kitchen-custom-4.jpg";

// White Kitchen - Before/After
import whiteBefore1 from "@/assets/gallery/kitchen-white-before-1.jpg";
import whiteAfter1 from "@/assets/gallery/kitchen-white-after-1.jpg";

// Cabinet Installation - Before
import cabinetBefore1 from "@/assets/gallery/kitchen-cabinet-before-1.jpg";
import cabinetBefore2 from "@/assets/gallery/kitchen-cabinet-before-2.jpg";

// Dark Cabinet Kitchen - Before/After
import darkCabinetBefore1 from "@/assets/gallery/dark-cabinet-before-1.jpg";
import darkCabinetAfter1 from "@/assets/gallery/dark-cabinet-after-1.jpg";

// Countertops
import farmhouse1 from "@/assets/gallery/countertop-farmhouse-1.jpg";
import quartz1 from "@/assets/gallery/countertop-quartz-1.jpg";
import quartz2 from "@/assets/gallery/countertop-quartz-2.jpg";
import granite1 from "@/assets/gallery/countertop-granite-1.jpg";
import granite2 from "@/assets/gallery/countertop-granite-2.jpg";

// Cabinet Installation - Additional Before
import cabinetBuiltin1 from "@/assets/gallery/cabinet-builtin-1.jpg";
import cabinetIslandBefore1 from "@/assets/gallery/cabinet-island-before-1.jpg";
import cabinetKitchenBefore1 from "@/assets/gallery/cabinet-kitchen-before-1.jpg";
import cabinetBefore3 from "@/assets/gallery/cabinet-before-3.jpg";
import cabinetFarmhouseBefore1 from "@/assets/gallery/cabinet-farmhouse-before-1.jpg";

// Bathroom Remodeling
import bathroomMarbleTub1 from "@/assets/gallery/bathroom-marble-tub-1.jpg";
import bathroomMarbleFull1 from "@/assets/gallery/bathroom-marble-full-1.jpg";
import bathroomTileBefore1 from "@/assets/gallery/bathroom-tile-before-1.jpg";
import bathroomTileBefore2 from "@/assets/gallery/bathroom-tile-before-2.jpg";
import bathroomMarbleAfter1 from "@/assets/gallery/bathroom-marble-after-1.jpg";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  category: string;
}

interface BeforeAfterSet {
  title: string;
  before: GalleryImage[];
  after: GalleryImage[];
}

// Cabinet Installation - Simple gallery (no before/after)
const cabinetInstallationProjects: GalleryImage[] = [
  { src: cabinetBefore1, alt: "Kitchen with cabinets being installed", caption: "Dark stained cabinet installation", category: "Cabinet Installation" },
  { src: cabinetBefore2, alt: "Kitchen cabinet layout", caption: "Upper and lower cabinet placement", category: "Cabinet Installation" },
  { src: cabinetBuiltin1, alt: "Built-in white cabinet unit", caption: "Custom built-in pantry and storage", category: "Cabinet Installation" },
  { src: cabinetIslandBefore1, alt: "Gray kitchen island cabinets", caption: "Island cabinet base installation", category: "Cabinet Installation" },
  { src: cabinetKitchenBefore1, alt: "Kitchen cabinets during construction", caption: "White and gray cabinet layout in progress", category: "Cabinet Installation" },
  { src: cabinetBefore3, alt: "Kitchen island frame construction", caption: "Island cabinet frame preparation", category: "Cabinet Installation" },
  { src: cabinetFarmhouseBefore1, alt: "Kitchen with farmhouse sink", caption: "Cabinet installation with farmhouse sink placement", category: "Cabinet Installation" },
];

// Kitchen Transformations - Simple gallery (unified, no before/after)
const kitchenTransformations: GalleryImage[] = [
  { src: whiteBefore1, alt: "Kitchen island during construction", caption: "Island frame and cabinet installation", category: "Kitchen Remodeling" },
  { src: whiteAfter1, alt: "Completed modern white kitchen", caption: "Polished marble countertops with dark island", category: "Kitchen Remodeling" },
  { src: darkCabinetBefore1, alt: "Dark cabinet island during construction", caption: "Dark cabinet island frame awaiting countertop", category: "Kitchen Remodeling" },
  { src: darkCabinetAfter1, alt: "Completed dark cabinet kitchen with granite", caption: "Granite countertop with farmhouse sink and dark cabinets", category: "Kitchen Remodeling" },
];

const beforeAfterSets: BeforeAfterSet[] = [
  {
    title: "Luxury Kitchen Remodel",
    before: [
      { src: luxuryBefore1, alt: "Kitchen island during construction", caption: "Island base installation in progress", category: "Kitchen Remodeling" },
      { src: luxuryBefore2, alt: "Kitchen cabinets during installation", caption: "Cabinet and layout preparation", category: "Kitchen Remodeling" },
    ],
    after: [
      { src: luxuryAfter1, alt: "Completed luxury kitchen with marble countertops", caption: "Marble waterfall countertops with custom cabinetry", category: "Kitchen Remodeling" },
      { src: luxuryAfter2, alt: "Kitchen range area with marble backsplash", caption: "Professional range with full-height marble backsplash", category: "Kitchen Remodeling" },
      { src: luxuryAfter3, alt: "Open concept kitchen view", caption: "Open concept layout with dual islands", category: "Kitchen Remodeling" },
      { src: luxuryAfter4, alt: "Kitchen island with pendant lighting", caption: "Completed kitchen with statement lighting", category: "Kitchen Remodeling" },
    ],
  },
];

const completedProjects: GalleryImage[] = [
  { src: rustic1, alt: "Kitchen with granite countertop and sink", caption: "Granite countertops with undermount sink", category: "Countertops & Stone Work" },
  { src: rustic2, alt: "Kitchen range with stone backsplash", caption: "Custom range hood with stone backsplash", category: "Countertops & Stone Work" },
  { src: rustic3, alt: "Kitchen island with bar seating", caption: "Large island with granite and bar seating", category: "Countertops & Stone Work" },
  { src: rustic4, alt: "Rustic kitchen with custom wood hood", caption: "Custom wood range hood with granite surfaces", category: "Countertops & Stone Work" },
  { src: farmhouse1, alt: "Kitchen island with farmhouse sink", caption: "Gray granite with farmhouse apron sink", category: "Countertops & Stone Work" },
  { src: quartz1, alt: "Kitchen with white quartz countertops", caption: "White quartz with blue painted cabinets", category: "Countertops & Stone Work" },
  { src: quartz2, alt: "Kitchen with white quartz island", caption: "White quartz L-shaped island with undermount sink", category: "Countertops & Stone Work" },
  { src: granite1, alt: "Large granite island with dramatic veining", caption: "Premium granite island with waterfall veining", category: "Countertops & Stone Work" },
  { src: granite2, alt: "Granite island countertop installation", caption: "Polished granite island with natural stone pattern", category: "Countertops & Stone Work" },
  { src: custom1, alt: "Custom kitchen with live edge wood top", caption: "Live edge wood with granite combination", category: "Custom Carpentry" },
  { src: custom2, alt: "Kitchen island with live edge bar top", caption: "Live edge walnut bar top extension", category: "Custom Carpentry" },
  { src: custom3, alt: "Full kitchen view with custom live edge", caption: "Cherry cabinets with live edge bar", category: "Custom Carpentry" },
  { src: custom4, alt: "Gray granite countertops installation", caption: "Gray granite with waterfall edge detail", category: "Countertops & Stone Work" },
];

const bathroomProjects: GalleryImage[] = [
  { src: bathroomMarbleTub1, alt: "Jetted tub with marble surround", caption: "Marble surround with jetted soaking tub", category: "Bathroom Remodeling" },
  { src: bathroomMarbleFull1, alt: "Full bathroom with marble tub and shower", caption: "Complete bathroom with marble tub surround and walk-in shower", category: "Bathroom Remodeling" },
  { src: bathroomMarbleAfter1, alt: "Marble walk-in shower", caption: "Custom marble shower with grab bar and bench", category: "Bathroom Remodeling" },
];

const bathroomBeforeAfter: BeforeAfterSet[] = [
  {
    title: "Master Bathroom Upgrade",
    before: [
      { src: bathroomTileBefore1, alt: "Bathroom with tile shower enclosure", caption: "Original tile shower and tub surround", category: "Bathroom Remodeling" },
      { src: bathroomTileBefore2, alt: "Jetted tub with tile surround", caption: "Existing jetted tub with tile and glass shower", category: "Bathroom Remodeling" },
    ],
    after: [
      { src: bathroomMarbleAfter1, alt: "Upgraded marble shower", caption: "New marble walk-in shower with modern fixtures", category: "Bathroom Remodeling" },
    ],
  },
];

export const RemodelGallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState<GalleryImage | null>(null);
  const [allImages, setAllImages] = useState<GalleryImage[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (image: GalleryImage, images: GalleryImage[], index: number) => {
    setCurrentImage(image);
    setAllImages(images);
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setCurrentImage(null);
  };

  const navigateImage = (direction: "prev" | "next") => {
    const newIndex = direction === "prev" 
      ? (currentIndex - 1 + allImages.length) % allImages.length
      : (currentIndex + 1) % allImages.length;
    setCurrentIndex(newIndex);
    setCurrentImage(allImages[newIndex]);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            Our <span className="text-gold-gradient">Project Gallery</span>
          </h2>
          <p className="text-foreground-muted mt-4 max-w-2xl mx-auto">
            Browse our completed kitchen remodeling and countertop installation projects
          </p>
        </motion.div>

        {/* Before & After Section */}
        {beforeAfterSets.map((set, setIndex) => (
          <div key={setIndex} className="mb-16">
            <motion.h3 
              className="text-2xl font-serif font-semibold text-foreground mb-8 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              {set.title}
            </motion.h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Before Column */}
              <div>
                <span className="text-sm font-medium text-foreground-muted uppercase tracking-wider mb-4 block text-center">Before</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {set.before.map((image, index) => (
                    <motion.div
                      key={index}
                      className="relative overflow-hidden rounded-lg cursor-pointer group"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => openLightbox(image, [...set.before, ...set.after], index)}
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img 
                          src={image.src} 
                          alt={image.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <p className="text-white text-sm">{image.caption}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              {/* After Column */}
              <div>
                <span className="text-sm font-medium text-gold uppercase tracking-wider mb-4 block text-center">After</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {set.after.map((image, index) => (
                    <motion.div
                      key={index}
                      className="relative overflow-hidden rounded-lg cursor-pointer group"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (index + set.before.length) * 0.1 }}
                      onClick={() => openLightbox(image, [...set.before, ...set.after], set.before.length + index)}
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img 
                          src={image.src} 
                          alt={image.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <p className="text-white text-sm">{image.caption}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Kitchen Transformations Section - Unified gallery */}
        <div className="mt-16">
          <motion.h3 
            className="text-2xl font-serif font-semibold text-foreground mb-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Kitchen Transformations
          </motion.h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {kitchenTransformations.map((image, index) => (
              <motion.div
                key={index}
                className="relative overflow-hidden rounded-lg cursor-pointer group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => openLightbox(image, kitchenTransformations, index)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-gold text-xs uppercase tracking-wider">{image.category}</span>
                    <p className="text-white text-sm mt-1">{image.caption}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Cabinet Installation Section - Simple gallery */}
        <div className="mt-16">
          <motion.h3 
            className="text-2xl font-serif font-semibold text-foreground mb-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Cabinet Installation Projects
          </motion.h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cabinetInstallationProjects.map((image, index) => (
              <motion.div
                key={index}
                className="relative overflow-hidden rounded-lg cursor-pointer group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => openLightbox(image, cabinetInstallationProjects, index)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-gold text-xs uppercase tracking-wider">{image.category}</span>
                    <p className="text-white text-sm mt-1">{image.caption}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Countertops & Stone Work Section */}
        <div className="mt-16">
          <motion.h3 
            className="text-2xl font-serif font-semibold text-foreground mb-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Countertops & Stone Work
          </motion.h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {completedProjects.map((image, index) => (
              <motion.div
                key={index}
                className="relative overflow-hidden rounded-lg cursor-pointer group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => openLightbox(image, completedProjects, index)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-gold text-xs uppercase tracking-wider">{image.category}</span>
                    <p className="text-white text-sm mt-1">{image.caption}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bathroom Before & After Section */}
        {bathroomBeforeAfter.map((set, setIndex) => (
          <div key={`bath-${setIndex}`} className="mt-16">
            <motion.h3 
              className="text-2xl font-serif font-semibold text-foreground mb-8 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              {set.title}
            </motion.h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Before Column */}
              <div>
                <span className="text-sm font-medium text-foreground-muted uppercase tracking-wider mb-4 block text-center">Before</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {set.before.map((image, index) => (
                    <motion.div
                      key={index}
                      className="relative overflow-hidden rounded-lg cursor-pointer group"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => openLightbox(image, [...set.before, ...set.after], index)}
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img 
                          src={image.src} 
                          alt={image.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <p className="text-white text-sm">{image.caption}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              {/* After Column */}
              <div>
                <span className="text-sm font-medium text-gold uppercase tracking-wider mb-4 block text-center">After</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {set.after.map((image, index) => (
                    <motion.div
                      key={index}
                      className="relative overflow-hidden rounded-lg cursor-pointer group"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (index + set.before.length) * 0.1 }}
                      onClick={() => openLightbox(image, [...set.before, ...set.after], set.before.length + index)}
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img 
                          src={image.src} 
                          alt={image.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <p className="text-white text-sm">{image.caption}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Bathroom Completed Projects Section */}
        <div className="mt-16">
          <motion.h3 
            className="text-2xl font-serif font-semibold text-foreground mb-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Bathroom Remodeling
          </motion.h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bathroomProjects.map((image, index) => (
              <motion.div
                key={index}
                className="relative overflow-hidden rounded-lg cursor-pointer group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => openLightbox(image, bathroomProjects, index)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-gold text-xs uppercase tracking-wider">{image.category}</span>
                    <p className="text-white text-sm mt-1">{image.caption}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && currentImage && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
              onClick={closeLightbox}
            >
              <X className="w-8 h-8" />
            </button>
            
            <button
              className="absolute left-4 md:left-8 text-white/70 hover:text-white transition-colors z-10 p-2"
              onClick={(e) => { e.stopPropagation(); navigateImage("prev"); }}
            >
              <ChevronLeft className="w-10 h-10" />
            </button>
            
            <button
              className="absolute right-4 md:right-8 text-white/70 hover:text-white transition-colors z-10 p-2"
              onClick={(e) => { e.stopPropagation(); navigateImage("next"); }}
            >
              <ChevronRight className="w-10 h-10" />
            </button>

            <motion.div
              className="max-w-5xl max-h-[85vh] px-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentImage.src}
                alt={currentImage.alt}
                className="max-w-full max-h-[75vh] object-contain mx-auto rounded-lg"
              />
              <div className="text-center mt-4">
                <p className="text-white text-lg">{currentImage.caption}</p>
                <span className="text-gold text-sm uppercase tracking-wider">{currentImage.category}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
