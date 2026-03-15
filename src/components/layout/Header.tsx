import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { X, ArrowRight, Phone, Mail, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const menuLinks = [
  { label: "Home", href: "/" },
  { label: "Home Maintenance", href: "/home-maintenance" },
  { label: "Our Services", href: "/our-services" },
  { label: "Windows & Doors", href: "/windows" },
  { label: "Remodeling", href: "/remodel" },
  { label: "Financing", href: "/financing" },
  { label: "Request Estimate", href: "/quote" },
  { label: "Book Your Service", href: "/quote", highlight: true },
];

const divisions = [
  { label: "Home Maintenance", href: "/home-maintenance" },
  { label: "CasaLuma Clean", href: "https://casalumaclean.com", external: true },
  { label: "Home Services", href: "/our-services" },
  { label: "Windows & Doors", href: "/windows" },
  { label: "Remodeling & Flooring", href: "/remodel" },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("up");
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setIsAtTop(currentScrollY < 50);
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setScrollDirection("down");
      } else if (currentScrollY < lastScrollY) {
        setScrollDirection("up");
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Close menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out",
          isAtTop 
            ? "bg-[#0D1A2D]/50 backdrop-blur-md" 
            : scrollDirection === "down"
              ? "bg-[#0D1A2D]/20 backdrop-blur-sm -translate-y-2 opacity-60"
              : "bg-[#0D1A2D]/60 backdrop-blur-md opacity-100 translate-y-0"
        )}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo - B2B Professional Mark */}
            <Link to="/" className="flex items-center gap-3 relative z-10 group">
              {/* Monogram */}
              <div className="w-10 h-10 lg:w-11 lg:h-11 border border-gold/40 flex items-center justify-center group-hover:border-gold transition-colors">
                <span className="font-brand text-gold font-semibold text-sm lg:text-base tracking-tight">
                  CLG
                </span>
              </div>
              {/* Brand Name */}
              <div className="flex flex-col">
                <span className="text-foreground font-brand text-lg lg:text-xl font-semibold tracking-wide uppercase">
                  CasaLuma
                </span>
                <span className="text-gold/70 text-[9px] lg:text-[10px] tracking-[0.25em] uppercase font-brand font-medium">
                  GROUP
                </span>
              </div>
            </Link>

            {/* Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="relative z-10 p-2 group"
              aria-label="Open menu"
            >
              <div className="flex flex-col gap-1.5 w-7">
                <span className="block h-[2px] w-full bg-gold transition-all duration-300 group-hover:w-5" />
                <span className="block h-[2px] w-full bg-gold transition-all duration-300" />
                <span className="block h-[2px] w-full bg-gold transition-all duration-300 group-hover:w-5 ml-auto" />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Full Screen Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100]"
          >
            {/* Dark Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/90 backdrop-blur-lg"
              onClick={() => setMobileMenuOpen(false)}
            />
            
            {/* Menu Panel - Slide from Right */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-lg bg-background-deep border-l border-gold/20 overflow-y-auto"
            >
              {/* Menu Header */}
              <div className="flex items-center justify-between p-6 lg:p-8 border-b border-gold/10">
                <Link 
                  to="/" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3"
                >
                  <div className="w-9 h-9 border border-gold/40 flex items-center justify-center">
                    <span className="font-brand text-gold font-semibold text-xs tracking-tight">
                      CLG
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-foreground font-brand text-base font-semibold tracking-wide uppercase">
                      CasaLuma
                    </span>
                    <span className="text-gold/70 text-[8px] tracking-[0.2em] uppercase font-brand font-medium">
                      GROUP
                    </span>
                  </div>
                </Link>
                
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-gold hover:text-gold-soft transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Menu Content */}
              <div className="p-6 lg:p-8">
                {/* CTA Blocks */}
                <div className="grid grid-cols-2 gap-4 mb-10">
                  <Link
                    to="/quote"
                    onClick={() => setMobileMenuOpen(false)}
                    className="bg-gold text-background p-5 rounded-sm text-center hover:bg-gold-soft transition-colors group"
                  >
                    <span className="font-serif text-lg block leading-tight">Book Your</span>
                    <span className="font-serif text-lg font-semibold">Service</span>
                    <ArrowRight className="w-4 h-4 mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                  <Link
                    to="/our-services"
                    onClick={() => setMobileMenuOpen(false)}
                    className="bg-transparent border border-gold/40 text-gold p-5 rounded-sm text-center hover:border-gold hover:bg-gold/5 transition-all group"
                  >
                    <span className="font-serif text-lg block leading-tight">Explore Our</span>
                    <span className="font-serif text-lg font-semibold">Services</span>
                    <ArrowRight className="w-4 h-4 mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </div>

                {/* Navigation Links */}
                <div className="mb-10">
                  <h3 className="text-gold/60 text-xs tracking-[0.3em] uppercase mb-4 font-sans">
                    Navigation
                  </h3>
                  <nav className="space-y-1">
                    {menuLinks.map((link) => (
                      <Link
                        key={link.href + link.label}
                        to={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between py-3 px-3 rounded-sm transition-all group",
                          link.highlight 
                            ? "bg-gold/10 text-gold hover:bg-gold/20" 
                            : "text-foreground hover:bg-gold/5 hover:text-gold",
                          location.pathname === link.href && "text-gold bg-gold/10"
                        )}
                      >
                        <span className="font-serif text-lg tracking-wide">{link.label}</span>
                        <ArrowRight className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    ))}
                  </nav>
                </div>

                {/* Divisions */}
                <div className="mb-10">
                  <h3 className="text-gold/60 text-xs tracking-[0.3em] uppercase mb-4 font-sans">
                    Our Divisions
                  </h3>
                  <div className="space-y-1">
                    {divisions.map((division) => (
                      division.external ? (
                        <a
                          key={division.label}
                          href={division.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between py-3 px-3 rounded-sm text-foreground-muted hover:bg-gold/5 hover:text-gold transition-all group"
                        >
                          <span className="font-sans text-sm tracking-wide">{division.label}</span>
                          <ExternalLink className="w-3 h-3 text-gold/50 group-hover:text-gold transition-colors" />
                        </a>
                      ) : (
                        <Link
                          key={division.label}
                          to={division.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between py-3 px-3 rounded-sm text-foreground-muted hover:bg-gold/5 hover:text-gold transition-all group"
                        >
                          <span className="font-sans text-sm tracking-wide">{division.label}</span>
                          <ArrowRight className="w-3 h-3 text-gold/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      )
                    ))}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="pt-6 border-t border-gold/10">
                  <h3 className="text-gold/60 text-xs tracking-[0.3em] uppercase mb-4 font-sans">
                    Contact Us
                  </h3>
                  <div className="space-y-3">
                    <a 
                      href="tel:+14708338890" 
                      className="flex items-center gap-3 text-foreground-muted hover:text-gold transition-colors group"
                    >
                      <Phone className="w-4 h-4 text-gold/60 group-hover:text-gold" />
                      <span className="font-sans text-sm">+1 (470) 833-8890</span>
                    </a>
                    <a 
                      href="mailto:contact@casalumagroup.com" 
                      className="flex items-center gap-3 text-foreground-muted hover:text-gold transition-colors group"
                    >
                      <Mail className="w-4 h-4 text-gold/60 group-hover:text-gold" />
                      <span className="font-sans text-sm">contact@casalumagroup.com</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
