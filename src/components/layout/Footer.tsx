import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const serviceAreas = [
  "Atlanta", "Marietta", "Kennesaw", "Smyrna", "Roswell", "Alpharetta", "Sandy Springs"
];

const quickLinks = [
  { label: "Home Services", href: "/services" },
  { label: "Windows & Doors", href: "/windows" },
  { label: "Remodeling", href: "/remodel" },
  { label: "Get a Quote", href: "/quote" },
];

export const Footer = () => {
  return (
    <footer className="bg-background-dark border-t border-gold/10">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gold to-gold-soft flex items-center justify-center">
                <span className="text-background font-serif font-bold text-2xl">C</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gold font-serif font-semibold text-2xl tracking-wide">CasaLuma</span>
                <span className="text-foreground-muted text-xs tracking-[0.2em] uppercase">Group</span>
              </div>
            </div>
            <p className="text-foreground-muted text-sm leading-relaxed">
              Premium home services in Atlanta. Licensed, insured, and committed to excellence in every project.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-foreground-muted hover:text-gold hover:border-gold transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-foreground-muted hover:text-gold hover:border-gold transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-foreground-muted hover:text-gold hover:border-gold transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold font-serif text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-foreground-muted hover:text-gold transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-gold font-serif text-lg mb-6">Service Areas</h4>
            <ul className="space-y-2">
              {serviceAreas.map((area) => (
                <li key={area} className="text-foreground-muted text-sm flex items-center gap-2">
                  <MapPin className="w-3 h-3 text-gold" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold font-serif text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+14045551234" className="flex items-center gap-3 text-foreground-muted hover:text-gold transition-colors text-sm">
                  <Phone className="w-4 h-4 text-gold" />
                  (404) 555-1234
                </a>
              </li>
              <li>
                <a href="mailto:info@casalumagroup.com" className="flex items-center gap-3 text-foreground-muted hover:text-gold transition-colors text-sm">
                  <Mail className="w-4 h-4 text-gold" />
                  info@casalumagroup.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-foreground-muted text-sm">
                <MapPin className="w-4 h-4 text-gold mt-0.5" />
                <span>Atlanta Metropolitan Area<br />Georgia, USA</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gold/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-foreground-muted text-sm">
              © {new Date().getFullYear()} CasaLuma Group. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="#" className="text-foreground-muted hover:text-gold transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link to="#" className="text-foreground-muted hover:text-gold transition-colors text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
