import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Wrench,
  Sparkles,
  DoorOpen,
  PaintBucket,
  TreePine,
  Tv,
  Sofa,
  Lightbulb,
  Droplets,
  Lock,
  Shield,
  Clock,
  Star,
  Users,
  CheckCircle2,
  Home,
  Hammer,
  Grid3X3,
  Brush,
  Wind,
  Waves,
  Leaf,
  Bath,
  UtensilsCrossed,
  Building,
  Plane,
  Repeat,
  Calendar,
  HardHat
} from "lucide-react";

const handymanServices = [
  { icon: Sofa, title: "Furniture Assembly", description: "Expert assembly of all furniture types" },
  { icon: Tv, title: "TV Mounting", description: "Secure wall mounting with cable management" },
  { icon: Grid3X3, title: "Shelf Installation", description: "Custom shelving solutions" },
  { icon: DoorOpen, title: "Door & Hinge Adjustments", description: "Smooth operation guaranteed" },
  { icon: Lightbulb, title: "Light Fixture Replacement", description: "Safe electrical installations" },
  { icon: Droplets, title: "Minor Plumbing Leaks", description: "Quick leak repairs" },
  { icon: Shield, title: "Caulking & Sealing", description: "Waterproofing and sealing" },
  { icon: PaintBucket, title: "Patch & Paint", description: "Small repair touch-ups" },
  { icon: Lightbulb, title: "Minor Electrical", description: "Outlets & switches" },
  { icon: Lock, title: "Hardware Replacement", description: "Locks, handles & more" },
];

const cleaningServices = [
  { icon: Sparkles, title: "Deep Clean", description: "Thorough top-to-bottom cleaning", badge: "PROMO" },
  { icon: Home, title: "Standard Cleaning", description: "One-time professional cleaning" },
  { icon: Repeat, title: "Weekly Recurring", description: "Consistent weekly service" },
  { icon: Calendar, title: "Bi-Weekly Recurring", description: "Every two weeks cleaning" },
  { icon: Calendar, title: "Monthly Cleaning", description: "Monthly maintenance cleaning" },
  { icon: Building, title: "Move-In / Move-Out", description: "Complete transition cleaning" },
  { icon: HardHat, title: "Post-Construction", description: "Debris and dust removal" },
  { icon: Plane, title: "Airbnb / Rental Turnover", description: "Quick turnaround cleaning" },
];

const windowsDoorServices = [
  { icon: DoorOpen, title: "Window Installation", description: "Energy-efficient window installation" },
  { icon: DoorOpen, title: "Door Replacement", description: "Interior and exterior doors" },
  { icon: Wrench, title: "Repairs & Maintenance", description: "Fix drafts and damage" },
  { icon: Wind, title: "Weatherproofing", description: "Seals and insulation" },
];

const remodelingServices = [
  { icon: Grid3X3, title: "LVP Flooring", description: "Luxury vinyl plank installation" },
  { icon: UtensilsCrossed, title: "Kitchen Updates", description: "Cabinets, counters & more" },
  { icon: Bath, title: "Bathroom Renovations", description: "Complete bath remodels" },
  { icon: Hammer, title: "Drywall Repair", description: "Patching and finishing" },
  { icon: PaintBucket, title: "Interior Painting", description: "Premium paint application" },
  { icon: Brush, title: "Exterior Painting", description: "Weather-resistant finishes" },
];

const outdoorServices = [
  { icon: TreePine, title: "Landscaping", description: "Design and maintenance" },
  { icon: Waves, title: "Pressure Washing", description: "Driveways, decks & siding" },
  { icon: Droplets, title: "Gutter Cleaning", description: "Debris removal and inspection" },
  { icon: Leaf, title: "Lawn Maintenance", description: "Mowing, edging & care" },
];

const whyChooseReasons = [
  { icon: Star, title: "Premium Quality", description: "We use only the best materials and techniques" },
  { icon: Clock, title: "On-Time Service", description: "Punctual and reliable scheduling" },
  { icon: Shield, title: "Licensed & Insured", description: "Full protection for your peace of mind" },
  { icon: Users, title: "Trusted Professionals", description: "Background-checked, trained experts" },
];

const ServiceCard = ({ icon: Icon, title, description, badge }: { icon: any; title: string; description: string; badge?: string }) => (
  <motion.div
    className="card-premium rounded-xl p-6 relative group"
    whileHover={{ y: -4 }}
    transition={{ duration: 0.2 }}
  >
    {badge && (
      <span className="absolute top-4 right-4 bg-gold text-background text-xs font-bold px-2 py-1 rounded">
        {badge}
      </span>
    )}
    <div className="w-12 h-12 mb-4 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
      <Icon className="w-6 h-6 text-gold" />
    </div>
    <h4 className="text-lg font-serif font-semibold text-foreground mb-2">{title}</h4>
    <p className="text-foreground-muted text-sm">{description}</p>
  </motion.div>
);

const SectionHeader = ({ badge, title, subtitle }: { badge: string; title: string; subtitle: string }) => (
  <motion.div
    className="text-center mb-12"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
      {badge}
    </span>
    <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
      {title}
    </h2>
    <p className="text-foreground-muted text-lg max-w-2xl mx-auto">
      {subtitle}
    </p>
  </motion.div>
);

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-background relative">
        <div className="absolute inset-0 hero-rays opacity-40" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
              Complete Home Solutions
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Premium Home Services<br />
              <span className="text-gold-gradient">Across GA • NC • SC • TN</span>
            </h1>
            <p className="text-foreground-muted text-lg leading-relaxed">
              From quick repairs to complete renovations, CasaLuma Group delivers 
              exceptional craftsmanship and reliable service for every home need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 1 — Handyman (Featured) */}
      <section className="py-20 bg-background-deep relative">
        <div className="absolute inset-0 bg-gradient-to-b from-gold/5 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gold/50" />
            <Star className="w-5 h-5 text-gold fill-gold" />
            <span className="text-gold text-sm font-bold tracking-widest uppercase">Most Requested</span>
            <Star className="w-5 h-5 text-gold fill-gold" />
            <div className="h-px w-12 bg-gold/50" />
          </div>
          
          <SectionHeader
            badge="Handyman Division"
            title="CasaLuma Handyman & Home Repairs"
            subtitle="Fast, reliable and professional solutions for everyday home needs."
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {handymanServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button asChild variant="gold" size="xl">
              <Link to="/quote" className="flex items-center gap-2">
                Request Handyman Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — Cleaning Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Cleaning Division"
            title="Professional Cleaning Services"
            subtitle="Spotless results from our trained and trusted cleaning professionals."
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cleaningServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button asChild variant="gold" size="xl">
              <Link to="/quote" className="flex items-center gap-2">
                Request Cleaning Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 — Windows & Doors */}
      <section className="py-20 bg-background-deep">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Windows & Doors Division"
            title="Windows & Doors"
            subtitle="Energy-efficient installations, replacements, and expert repairs."
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {windowsDoorServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button asChild variant="gold" size="xl">
              <Link to="/windows" className="flex items-center gap-2">
                Explore Windows & Doors
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4 — Remodeling, Drywall & Painting */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Remodeling Division"
            title="Remodeling, Drywall & Painting"
            subtitle="Transform your space with our expert renovation and finishing services."
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {remodelingServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button asChild variant="gold" size="xl">
              <Link to="/remodel" className="flex items-center gap-2">
                Explore Remodeling
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 5 — Outdoor Services */}
      <section className="py-20 bg-background-deep">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Outdoor Division"
            title="Outdoor Services"
            subtitle="Keep your property's exterior looking pristine year-round."
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {outdoorServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button asChild variant="gold" size="xl">
              <Link to="/quote" className="flex items-center gap-2">
                Request Outdoor Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 6 — Quote Form CTA */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 hero-rays opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
              Get Started Today
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Ready for Your Free Estimate?
            </h2>
            <p className="text-foreground-muted text-lg mb-8 max-w-xl mx-auto">
              Tell us about your project and receive a detailed quote within 24 hours. 
              No obligation, no pressure—just honest pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="gold" size="xl">
                <Link to="/quote" className="flex items-center gap-2">
                  Request Free Quote
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="border-gold/30 text-gold hover:bg-gold/10">
                <a href="tel:+14708338890" className="flex items-center gap-2">
                  Call (470) 833-8890
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 7 — Why Choose CasaLuma Group */}
      <section className="py-20 bg-background-deep border-t border-gold/10">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="The CasaLuma Difference"
            title="Why Choose CasaLuma Group"
            subtitle="Experience the difference of working with true professionals."
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseReasons.map((reason, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                  <reason.icon className="w-8 h-8 text-gold" />
                </div>
                <h4 className="text-xl font-serif font-semibold text-foreground mb-2">{reason.title}</h4>
                <p className="text-foreground-muted text-sm">{reason.description}</p>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center justify-center gap-2 text-foreground-muted">
              <CheckCircle2 className="w-5 h-5 text-gold" />
              <span>Serving Georgia, North Carolina, South Carolina & Tennessee</span>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
