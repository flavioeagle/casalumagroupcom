import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  MapPin,
  Paintbrush, 
  Square, 
  Hammer, 
  Bath,
  UtensilsCrossed,
  Grid3X3
} from "lucide-react";
import luxuryKitchenImage from "@/assets/services/luxury-kitchen-remodel.jpg";
import { RemodelGallery } from "@/components/gallery/RemodelGallery";
import { remodelProcess, renovationCities } from "@/data/renovationCities";

const services = [
  {
    icon: Square,
    title: "LVP Flooring",
    description: "Luxury vinyl plank flooring that combines stunning aesthetics with exceptional durability.",
  },
  {
    icon: Paintbrush,
    title: "Professional Painting",
    description: "Interior painting with premium finishes and meticulous surface preparation.",
  },
  {
    icon: UtensilsCrossed,
    title: "Kitchen Upgrades",
    description: "Cabinet refinishing, countertop updates, and hardware replacement for a fresh look.",
  },
  {
    icon: Bath,
    title: "Bathroom Upgrades",
    description: "Vanity updates, fixture replacements, and tile work to modernize your space.",
  },
  {
    icon: Hammer,
    title: "Custom Carpentry",
    description: "Built-in shelving, custom trim work, and bespoke woodwork installations.",
  },
  {
    icon: Grid3X3,
    title: "Accent Walls",
    description: "Statement walls featuring shiplap, board and batten, or textured finishes.",
  },
  {
    icon: Square,
    title: "Backsplash Installation",
    description: "Elegant tile backsplash installation for kitchens and bathrooms.",
  },
];

const Remodel = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-0 bg-background relative">
        <div className="absolute inset-0 hero-rays opacity-40" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-3xl mx-auto text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
              Remodeling & Flooring Division
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Transform Your<br />
              <span className="text-gold-gradient">Living Space</span>
            </h1>
            <p className="text-foreground-muted text-lg leading-relaxed">
              Reimagine your home with our expert remodeling services. From elegant flooring 
              to complete kitchen upgrades, we bring your vision to life with precision and care.
            </p>
          </motion.div>
        </div>
        
        {/* Hero Image */}
        <motion.div 
          className="relative w-full h-[400px] md:h-[500px] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <img 
            src={luxuryKitchenImage}
            alt="Luxury modern kitchen with marble countertops, navy blue cabinetry and gold accents"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background-deep via-transparent to-background/30" />
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background-deep">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Our <span className="text-gold-gradient">Services</span>
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="card-premium rounded-xl p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <div className="w-14 h-14 mb-6 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center">
                  <service.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-foreground-muted text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Project Gallery */}
      <RemodelGallery />

      {/* Process Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Our <span className="text-gold-gradient">Process</span>
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {remodelProcess.map((item, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <span className="text-5xl font-serif font-bold text-gold/30">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-serif font-semibold text-foreground mt-4 mb-2">
                  {item.title}
                </h3>
                <p className="text-foreground-muted text-sm">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service areas: one Full Home Renovation page per city */}
      <section className="py-20 bg-background-deep">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Service <span className="text-gold-gradient">Areas</span>
            </h2>
            <p className="text-foreground-muted mb-8">Full home renovation in these Georgia cities:</p>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 text-left max-w-2xl mx-auto">
              {renovationCities.map((city) => (
                <li key={city.slug}>
                  <Link
                    to={`/full-renovation/${city.slug}`}
                    className="flex items-center gap-2 text-foreground hover:text-gold transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-gold shrink-0" />
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background-dark">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Start Your Transformation Today
            </h2>
            <p className="text-foreground-muted text-lg mb-8">
              Share your project details with us and receive a comprehensive, no-obligation estimate.
            </p>
            <Button asChild variant="gold" size="xl">
              <Link to="/quote" className="flex items-center gap-2">
                Request Free Estimate
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Remodel;
