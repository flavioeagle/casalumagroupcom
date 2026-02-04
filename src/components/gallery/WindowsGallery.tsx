import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Window Installation Projects
import windowsInstall1 from "@/assets/gallery/windows-install-1.jpg";
import windowsInstall2 from "@/assets/gallery/windows-install-2.jpg";
import windowsComplete1 from "@/assets/gallery/windows-complete-1.jpg";
import windowsBow1 from "@/assets/gallery/windows-bow-1.jpg";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  category: string;
}

const windowProjects: GalleryImage[] = [
  { src: windowsComplete1, alt: "Large modern windows on residential home", caption: "Floor-to-ceiling windows with stone accents", category: "Window Installation" },
  { src: windowsBow1, alt: "Bow window installation", caption: "Elegant bow window with white frames", category: "Window Installation" },
  { src: windowsInstall1, alt: "New construction window installation", caption: "Multi-window installation on new build", category: "Window Installation" },
  { src: windowsInstall2, alt: "Side view of window installation", caption: "Complete window package for new construction", category: "Window Installation" },
];

export const WindowsGallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState<GalleryImage | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (image: GalleryImage, index: number) => {
    setCurrentImage(image);
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setCurrentImage(null);
  };

  const navigateImage = (direction: "prev" | "next") => {
    const newIndex = direction === "prev" 
      ? (currentIndex - 1 + windowProjects.length) % windowProjects.length
      : (currentIndex + 1) % windowProjects.length;
    setCurrentIndex(newIndex);
    setCurrentImage(windowProjects[newIndex]);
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
            Browse our completed window and door installation projects
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {windowProjects.map((image, index) => (
            <motion.div
              key={index}
              className="relative overflow-hidden rounded-lg cursor-pointer group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => openLightbox(image, index)}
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
