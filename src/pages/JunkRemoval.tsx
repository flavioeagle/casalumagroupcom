import { Phone, Truck, Clock, Shield, CheckCircle, Star, ArrowRight, Sofa, Building, HardHat, Home, Package, Warehouse } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const PHONE_NUMBER = "4709120750";
const PHONE_DISPLAY = "(470) 912-0750";

const services = [
  { icon: Truck, title: "Junk Removal", desc: "Fast removal of unwanted items" },
  { icon: Package, title: "Junk Hauling", desc: "We load and haul it all away" },
  { icon: Sofa, title: "Furniture Removal", desc: "Old couches, beds, tables — gone" },
  { icon: Warehouse, title: "Garage Cleanout", desc: "Reclaim your garage space" },
  { icon: Building, title: "Apartment Cleanout", desc: "Move-out ready in hours" },
  { icon: HardHat, title: "Construction Debris", desc: "Job site cleanup fast" },
];

const whyChoose = [
  "Same-day or next-day service",
  "Fair & transparent pricing",
  "Professional & insured team",
  "We load everything — you don't lift a finger",
  "Locally operated in Georgia",
];

const steps = [
  { num: "1", title: "You Call", desc: "Call us or request a quick estimate" },
  { num: "2", title: "We Arrive", desc: "We show up and load everything fast" },
  { num: "3", title: "Problem Solved", desc: "Space clean. Junk gone. Done." },
];

const JunkRemoval = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Minimal Header */}
      <header className="bg-slate-900 py-3 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 border border-amber-500 flex items-center justify-center">
              <span className="text-amber-500 font-bold text-xs">CLG</span>
            </div>
            <span className="text-white font-semibold text-sm">CasaLuma Group</span>
          </div>
          <a
            href={`tel:+1${PHONE_NUMBER}`}
            className="flex items-center gap-2 bg-amber-500 text-slate-900 px-4 py-2 rounded-full font-bold text-sm hover:bg-amber-400 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
            <span className="sm:hidden">Call Now</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-amber-500/20 text-amber-400 px-4 py-1 rounded-full text-sm font-medium mb-6">
              Atlanta & Metro Area
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Need Junk Gone <span className="text-amber-400">Today?</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-4 font-medium">
              We Remove It Fast, Clean & Stress-Free — You Call, We Haul.
            </p>
            
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              Same-day junk removal for homes, apartments and construction sites.
              <br className="hidden md:block" />
              No contracts. No hidden fees. Just fast results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button
                asChild
                size="xl"
                className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-lg px-8 py-6 rounded-full shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 transition-all"
              >
                <a href={`tel:+1${PHONE_NUMBER}`} className="flex items-center gap-3">
                  <Phone className="w-6 h-6" />
                  Call Now for Immediate Pickup
                </a>
              </Button>
              
              <Button
                asChild
                variant="outline"
                size="xl"
                className="border-2 border-white/30 text-white hover:bg-white/10 font-semibold text-lg px-8 py-6 rounded-full"
              >
                <a href={`tel:+1${PHONE_NUMBER}`} className="flex items-center gap-2">
                  Get a Free Estimate
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-2 text-amber-400">
              <Star className="w-5 h-5 fill-amber-400" />
              <span className="text-sm md:text-base">
                Trusted by homeowners, landlords and contractors across Metro Atlanta
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem → Solution Section */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-slate-900">
              Junk Is Taking Space, Time and Peace <span className="text-amber-600">From You.</span>
            </h2>
            
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-slate-200">
              <ul className="space-y-4 mb-8">
                {[
                  "Garage you can't use anymore",
                  "Old furniture taking up space",
                  "Construction debris delaying your project",
                  "Urgent apartment cleanout",
                  "No truck, no time, no help",
                ].map((pain, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-700">
                    <span className="text-red-500 mt-1">✗</span>
                    <span className="text-lg">{pain}</span>
                  </li>
                ))}
              </ul>
              
              <div className="border-t border-slate-200 pt-6">
                <p className="text-xl md:text-2xl font-semibold text-center text-slate-900">
                  That's exactly why <span className="text-amber-600">CasaLuma Group</span> exists.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-slate-900">
              Full-Service Junk Removal
            </h2>
            <p className="text-center text-slate-600 mb-12 text-lg">
              We Do All the Heavy Work
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-12">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-slate-50 rounded-xl p-5 md:p-6 text-center border border-slate-200 hover:border-amber-400 hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <service.icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">{service.title}</h3>
                  <p className="text-sm text-slate-600">{service.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="text-center">
              <Button
                asChild
                size="xl"
                className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-lg px-10 py-6 rounded-full shadow-lg"
              >
                <a href={`tel:+1${PHONE_NUMBER}`} className="flex items-center gap-3">
                  <Phone className="w-6 h-6" />
                  Call Now — We're Ready Today
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-4 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Why Choose <span className="text-amber-400">CasaLuma Group?</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              {whyChoose.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-4 bg-slate-800 rounded-xl p-5 border border-slate-700"
                >
                  <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-slate-900" />
                  </div>
                  <span className="text-lg">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900">
              How It Works
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.15 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-slate-900">
                    {step.num}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-600">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-amber-500 fill-amber-500" />
              ))}
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-slate-900">
              Built for Real People With Real Problems
            </h2>
            
            <p className="text-lg text-slate-600 max-w-xl mx-auto">
              We focus on speed, respect and clean work — that's why most of our clients call us again.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
              Your Junk Won't Remove <span className="text-amber-400">Itself.</span>
            </h2>
            
            <Button
              asChild
              size="xl"
              className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-xl px-12 py-7 rounded-full shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 transition-all mb-6"
            >
              <a href={`tel:+1${PHONE_NUMBER}`} className="flex items-center gap-3">
                <Phone className="w-7 h-7" />
                Call CasaLuma Group Now
              </a>
            </Button>
            
            <p className="text-slate-400">
              Free estimate • Fast response • No obligation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="bg-slate-950 py-8 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 border border-amber-500 flex items-center justify-center">
              <span className="text-amber-500 font-bold text-xs">CLG</span>
            </div>
            <span className="text-white font-semibold">CasaLuma Group</span>
          </div>
          
          <a
            href={`tel:+1${PHONE_NUMBER}`}
            className="text-amber-400 hover:text-amber-300 font-semibold text-lg transition-colors"
          >
            {PHONE_DISPLAY}
          </a>
          
          <p className="text-slate-500 text-sm mt-4">
            Junk Removal Services • Atlanta & Metro Area, Georgia
          </p>
          
          <p className="text-slate-600 text-xs mt-4">
            © {new Date().getFullYear()} CasaLuma LLC. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Fixed Mobile Call Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-900 to-transparent md:hidden z-50">
        <a
          href={`tel:+1${PHONE_NUMBER}`}
          className="flex items-center justify-center gap-3 w-full bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-lg py-4 rounded-full shadow-xl shadow-amber-500/40 transition-colors"
        >
          <Phone className="w-6 h-6" />
          Call Now — Free Estimate
        </a>
      </div>

      {/* Bottom padding for fixed button on mobile */}
      <div className="h-24 md:hidden" />
    </div>
  );
};

export default JunkRemoval;
