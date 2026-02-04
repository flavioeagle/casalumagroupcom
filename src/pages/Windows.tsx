import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Square, 
  DoorOpen, 
  Ruler,
  Shield,
  Sun,
  Wind
} from "lucide-react";
import { WindowsGallery } from "@/components/gallery/WindowsGallery";
import windowsComplete1 from "@/assets/gallery/windows-complete-1.jpg";

const services = [
  {
    icon: Square,
    title: "Window Installation",
    description: "Professional installation of new windows with precision fit and superior finish.",
  },
  {
    icon: Square,
    title: "Window Replacement",
    description: "Upgrade outdated windows with energy-efficient, modern solutions.",
  },
  {
    icon: DoorOpen,
    title: "Exterior Doors",
    description: "Front doors, back doors, and storm doors installed with expert precision.",
  },
  {
    icon: DoorOpen,
    title: "Interior Doors",
    description: "Bedroom, bathroom, and closet doors for every room in your home.",
  },
  {
    icon: Square,
    title: "Sliding Glass Doors",
    description: "Elegant sliding doors that seamlessly connect indoor and outdoor living.",
  },
  {
    icon: DoorOpen,
    title: "French Doors",
    description: "Sophisticated French doors that add timeless elegance to any space.",
  },
];

const benefits = [
  { icon: Ruler, title: "Complimentary Measurements", description: "Free in-home consultations and precise measurements" },
  { icon: Shield, title: "Comprehensive Warranty", description: "Full coverage protection on all installations" },
  { icon: Sun, title: "Energy Efficient", description: "Reduce utility costs with modern, efficient solutions" },
  { icon: Wind, title: "Weather Resistant", description: "Engineered to withstand Georgia's diverse climate" },
];

const Windows = () => {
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
              Windows & Doors Division
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Premium Windows &<br />
              <span className="text-gold-gradient">Doors in Atlanta</span>
            </h1>
            <p className="text-foreground-muted text-lg leading-relaxed">
              Elevate your home with our expert window and door installation services. 
              Energy-efficient, beautifully crafted, and built to last a lifetime.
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
            src={windowsComplete1}
            alt="Modern home with floor-to-ceiling windows and stone accents"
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
      <WindowsGallery />

      {/* Benefits Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              The CasaLuma <span className="text-gold-gradient">Advantage</span>
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-foreground-muted text-sm">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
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
              Schedule Your Free Consultation
            </h2>
            <p className="text-foreground-muted text-lg mb-8">
              Our experts will visit your home, take precise measurements, and provide a comprehensive estimate—all at no cost.
            </p>
            <Button asChild variant="gold" size="xl">
              <Link to="/quote" className="flex items-center gap-2">
                Book Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Windows;
