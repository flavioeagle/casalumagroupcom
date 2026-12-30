import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const divisions = [
  { label: "Home Maintenance", href: "/home-maintenance" },
  { label: "Home Services", href: "/our-services" },
  { label: "Windows & Doors", href: "/windows" },
  { label: "Remodeling & Flooring", href: "/remodel" },
  { label: "CasaLuma Clean", href: "https://casalumaclean.com", external: true },
  { label: "DayHand", href: "https://dayhand.app", external: true },
];

const serviceAreas = [
  "Georgia", "North Carolina", "South Carolina", "Tennessee"
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Request Estimate", href: "/quote" },
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/quote" },
];

export const Footer = () => {
  return (
    <footer className="bg-background-dark border-t border-gold/10">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 border border-gold/30 flex items-center justify-center">
                <span className="font-brand text-gold font-semibold text-sm tracking-tight">
                  CLG
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-foreground font-brand text-xl font-semibold tracking-wide uppercase">
                  CasaLuma
                </span>
                <span className="text-gold/70 text-[9px] tracking-[0.2em] uppercase font-brand font-medium">
                  GROUP
                </span>
              </div>
            </div>
            <p className="text-foreground-muted text-sm leading-relaxed mb-6">
              Your trusted partner for renovation, turnover, and ongoing construction projects 
              across the Southeast. Licensed, insured, and built to scale.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Follow us on Facebook" className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-foreground-muted hover:text-gold hover:border-gold hover:bg-gold/20 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com/casalumagroup" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram" className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-foreground-muted hover:text-gold hover:border-gold hover:bg-gold/20 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Connect on LinkedIn" className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-foreground-muted hover:text-gold hover:border-gold hover:bg-gold/20 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Divisions */}
          <div>
            <h4 className="text-gold font-brand font-semibold text-sm uppercase tracking-wider mb-6">Our Divisions</h4>
            <ul className="space-y-3">
              {divisions.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a 
                      href={link.href} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-foreground-muted hover:text-gold transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link to={link.href} className="text-foreground-muted hover:text-gold transition-colors text-sm">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-gold font-brand font-semibold text-sm uppercase tracking-wider mb-6">Service Areas</h4>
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
            <h4 className="text-gold font-brand font-semibold text-sm uppercase tracking-wider mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+14708338890" className="flex items-center gap-3 text-foreground-muted hover:text-gold transition-colors text-sm">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-gold" />
                  </div>
                  +1 (470) 833-8890
                </a>
              </li>
              <li>
                <a href="mailto:contact@casalumagroup.com" className="flex items-center gap-3 text-foreground-muted hover:text-gold transition-colors text-sm">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-gold" />
                  </div>
                  contact@casalumagroup.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-foreground-muted text-sm">
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-gold" />
                </div>
                <span>GA • NC • SC • TN</span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-gold font-brand font-semibold text-sm uppercase tracking-wider mb-6">Legal</h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="https://casalumagroup.com/legal/CasaLuma_Home_Maintenance_Master_Agreement_GA_FINAL.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-muted hover:text-gold transition-colors text-sm"
                >
                  Home Maintenance Agreement
                </a>
              </li>
              <li>
                <a 
                  href="https://casalumagroup.com/legal/CasaLuma_Independent_Contractor_Agreement_GA_FULL.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-muted hover:text-gold transition-colors text-sm"
                >
                  Independent Contractor Agreement
                </a>
              </li>
              <li>
                <a 
                  href="https://casalumagroup.com/legal/CasaLuma_Website_Terms_Privacy_Cookies_FULL.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-muted hover:text-gold transition-colors text-sm"
                >
                  Terms, Privacy & Cookies
                </a>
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
              © {new Date().getFullYear()} CasaLuma LLC. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
