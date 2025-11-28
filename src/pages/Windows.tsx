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

const services = [
  {
    icon: Square,
    title: "Window Installation",
    description: "Professional installation of new windows with perfect fit and finish.",
  },
  {
    icon: Square,
    title: "Window Replacement",
    description: "Upgrade your old windows with energy-efficient modern options.",
  },
  {
    icon: DoorOpen,
    title: "Exterior Doors",
    description: "Front doors, back doors, and storm doors installed with precision.",
  },
  {
    icon: DoorOpen,
    title: "Interior Doors",
    description: "Bedroom, bathroom, and closet doors for every room in your home.",
  },
  {
    icon: Square,
    title: "Sliding Doors",
    description: "Beautiful sliding glass doors that bring the outdoors in.",
  },
  {
    icon: DoorOpen,
    title: "French Doors",
    description: "Elegant French doors that add style and functionality.",
  },
];

const benefits = [
  { icon: Ruler, title: "Free Measurement Visits", description: "Complimentary in-home consultations" },
  { icon: Shield, title: "Warranty Protection", description: "Comprehensive coverage on all installations" },
  { icon: Sun, title: "Energy Efficient", description: "Reduce energy bills with modern solutions" },
  { icon: Wind, title: "Weather Resistant", description: "Built to withstand Georgia's climate" },
];

const Windows = () => {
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
              Windows & Doors Division
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Premium Windows &<br />
              <span className="text-gold-gradient">Doors in Atlanta</span>
            </h1>
            <p className="text-foreground-muted text-lg leading-relaxed">
              Transform your home with our expert window and door installation services. 
              Energy-efficient, beautiful, and built to last.
            </p>
          </motion.div>
        </div>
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
              Why Choose <span className="text-gold-gradient">CasaLuma</span>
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
              Schedule a Free Measurement
            </h2>
            <p className="text-foreground-muted text-lg mb-8">
              Our experts will visit your home, take precise measurements, and provide a detailed quote.
            </p>
            <Button asChild variant="gold" size="xl">
              <Link to="/quote" className="flex items-center gap-2">
                Schedule Visit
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
