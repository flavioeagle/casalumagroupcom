import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/" },
  { 
    label: "Our Services", 
    href: "/services",
    submenu: [
      { label: "Home Services", href: "/services", description: "Drywall, painting, carpentry & more" },
      { label: "Windows & Doors", href: "/windows", description: "Installation & replacement" },
      { label: "Remodeling", href: "/remodel", description: "Flooring, kitchens & bathrooms" },
    ]
  },
  { label: "Windows & Doors", href: "/windows" },
  { label: "Remodeling", href: "/remodel" },
  { label: "Get a Quote", href: "/quote" },
];

const menuSections = [
  {
    title: "Our Divisions",
    links: [
      { label: "Home Services", href: "/services", description: "Drywall, painting, carpentry, TV mounting & more" },
      { label: "Windows & Doors", href: "/windows", description: "Professional installation & replacement" },
      { label: "Remodeling & Flooring", href: "/remodel", description: "Complete home transformations" },
      { label: "CasaLuma Clean", href: "https://casalumaclean.com", external: true, description: "Professional cleaning services" },
    ]
  },
  {
    title: "Quick Links",
    links: [
      { label: "About Us", href: "/#about" },
      { label: "Service Areas", href: "/#areas" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "Contact", href: "/quote" },
    ]
  }
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-gold/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex flex-col relative z-10">
              <span className="text-gold font-serif font-semibold text-2xl tracking-tight leading-none">
                Casa<span className="font-normal">Luma</span>
              </span>
              <span className="text-gold/70 text-[10px] tracking-[0.35em] uppercase font-sans font-light mt-0.5">
                Group
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div 
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.submenu && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={link.href}
                    className={cn(
                      "px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 hover:text-gold flex items-center gap-1",
                      location.pathname === link.href ? "text-gold" : "text-foreground/80"
                    )}
                  >
                    {link.label}
                    {link.submenu && <ChevronDown className="w-3 h-3" />}
                  </Link>
                  
                  {/* Dropdown */}
                  {link.submenu && activeDropdown === link.label && (
                    <div className="absolute top-full left-0 pt-2">
                      <div className="bg-background-deep border border-gold/20 rounded-lg shadow-xl p-2 min-w-[280px]">
                        {link.submenu.map((item) => (
                          <Link
                            key={item.href}
                            to={item.href}
                            className="block px-4 py-3 rounded-md hover:bg-gold/10 transition-colors"
                          >
                            <span className="text-foreground font-medium text-sm">{item.label}</span>
                            <span className="text-foreground-muted text-xs block mt-0.5">{item.description}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-6">
              <a href="tel:+14045551234" className="flex items-center gap-2 text-foreground-muted hover:text-gold transition-colors text-sm">
                <Phone className="w-4 h-4" />
                <span className="font-medium">(404) 555-1234</span>
              </a>
              <Button asChild variant="gold" size="lg" className="rounded-full px-6">
                <Link to="/quote" className="flex items-center gap-2">
                  BOOK YOUR SERVICE
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden bg-gold text-background p-3 rounded-md shadow-lg hover:bg-gold-soft transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-background/95 backdrop-blur-lg"
              onClick={() => setMobileMenuOpen(false)}
            />
            
            {/* Menu Content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-background-deep border-l border-gold/20 overflow-y-auto"
            >
              <div className="p-6 pt-24">
                {/* CTA Blocks */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <Link
                    to="/quote"
                    onClick={() => setMobileMenuOpen(false)}
                    className="bg-gold text-background p-4 rounded-lg text-center hover:bg-gold-soft transition-colors"
                  >
                    <span className="font-serif font-semibold text-lg block">Book Your</span>
                    <span className="font-serif text-lg">Service</span>
                  </Link>
                  <Link
                    to="/services"
                    onClick={() => setMobileMenuOpen(false)}
                    className="bg-background border border-gold/30 text-gold p-4 rounded-lg text-center hover:border-gold transition-colors"
                  >
                    <span className="font-serif font-semibold text-lg block">Find Your</span>
                    <span className="font-serif text-lg">Division</span>
                  </Link>
                </div>

                {/* Menu Sections */}
                {menuSections.map((section) => (
                  <div key={section.title} className="mb-8">
                    <h3 className="text-gold font-serif text-lg mb-4 pb-2 border-b border-gold/20">
                      {section.title}
                    </h3>
                    <div className="space-y-1">
                      {section.links.map((link) => (
                        link.external ? (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-between py-3 px-2 rounded-md hover:bg-gold/10 transition-colors group"
                          >
                            <div>
                              <span className="text-foreground font-medium block">{link.label}</span>
                              {link.description && (
                                <span className="text-foreground-muted text-sm">{link.description}</span>
                              )}
                            </div>
                            <ArrowRight className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                          </a>
                        ) : (
                          <Link
                            key={link.label}
                            to={link.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-between py-3 px-2 rounded-md hover:bg-gold/10 transition-colors group"
                          >
                            <div>
                              <span className="text-foreground font-medium block">{link.label}</span>
                              {link.description && (
                                <span className="text-foreground-muted text-sm">{link.description}</span>
                              )}
                            </div>
                            <ArrowRight className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                          </Link>
                        )
                      ))}
                    </div>
                  </div>
                ))}

                {/* Contact Info */}
                <div className="pt-6 border-t border-gold/20 space-y-4">
                  <a href="tel:+14045551234" className="flex items-center gap-3 text-foreground-muted hover:text-gold transition-colors">
                    <Phone className="w-5 h-5 text-gold" />
                    <span>(404) 555-1234</span>
                  </a>
                  <a href="mailto:info@casalumagroup.com" className="flex items-center gap-3 text-foreground-muted hover:text-gold transition-colors">
                    <Mail className="w-5 h-5 text-gold" />
                    <span>info@casalumagroup.com</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
