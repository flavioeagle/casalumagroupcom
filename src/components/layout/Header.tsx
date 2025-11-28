import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Windows & Doors", href: "/windows" },
  { label: "Remodel", href: "/remodel" },
  { label: "Quote", href: "/quote" },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-gold/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold to-gold-soft flex items-center justify-center">
              <span className="text-background font-serif font-bold text-xl">C</span>
            </div>
            <div className="flex flex-col">
              <span className="text-gold font-serif font-semibold text-xl tracking-wide">CasaLuma</span>
              <span className="text-foreground-muted text-xs tracking-[0.2em] uppercase">Group</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "text-sm font-medium tracking-wide uppercase transition-colors duration-300 hover:text-gold",
                  location.pathname === link.href ? "text-gold" : "text-foreground-muted"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+14045551234" className="flex items-center gap-2 text-foreground-muted hover:text-gold transition-colors">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">(404) 555-1234</span>
            </a>
            <Button asChild variant="gold" size="lg">
              <Link to="/quote">Free Quote</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-foreground p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-gold/10">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "text-base font-medium tracking-wide uppercase py-2 transition-colors",
                  location.pathname === link.href ? "text-gold" : "text-foreground-muted"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild variant="gold" size="lg" className="mt-4">
              <Link to="/quote" onClick={() => setMobileMenuOpen(false)}>Get Free Quote</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};
