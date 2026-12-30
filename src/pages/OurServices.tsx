import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { 
  Wrench, 
  Sparkles, 
  Home, 
  PaintBucket, 
  Trees, 
  Shield, 
  Clock, 
  DollarSign, 
  Star, 
  Users, 
  MessageSquare,
  Send,
  CheckCircle2
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SmsConsentDisclaimer } from "@/components/forms/SmsConsentDisclaimer";
import { saveLead } from "@/lib/saveLead";

// Import images
import handymanImage from "@/assets/services/handyman-service.jpg";
import cleaningImage from "@/assets/services/cleaning-service.jpg";
import windowsImage from "@/assets/services/windows-doors-service.jpg";
import remodelingImage from "@/assets/services/remodeling-service.jpg";
import outdoorImage from "@/assets/services/outdoor-service.jpg";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const serviceOptions = [
  "Handyman & Home Repairs",
  "Deep Clean",
  "Standard Cleaning",
  "Recurring Cleaning",
  "Move-In / Move-Out Cleaning",
  "Post-Construction Cleaning",
  "Airbnb / Rental Turnover",
  "Windows & Doors",
  "Remodeling, Drywall & Painting",
  "Outdoor Services",
];

const OurServices = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [legalAccepted, setLegalAccepted] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    zipCode: "",
    preferredDate: "",
    notes: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleServiceToggle = (service: string) => {
    setSelectedServices(prev => 
      prev.includes(service) 
        ? prev.filter(s => s !== service)
        : [...prev, service]
    );
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      zipCode: "",
      preferredDate: "",
      notes: "",
    });
    setSelectedServices([]);
    setIsSuccess(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (selectedServices.length === 0) {
      toast({
        title: "Please select at least one service",
        description: "Choose the services you're interested in.",
        variant: "destructive",
      });
      return;
    }

    if (!legalAccepted) {
      toast({
        title: "Legal agreement required",
        description: "Please accept the terms and policies to continue.",
        variant: "destructive",
      });
      return;
    }

    const legalAcceptanceTimestamp = new Date().toISOString();
    setIsSubmitting(true);
    
    await saveLead({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: `ZIP: ${formData.zipCode}`,
      service_type: selectedServices.join(", "),
      preferred_date: formData.preferredDate,
      message: formData.notes,
      form_source: "Our Services Page Quote",
    });

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-form', {
        body: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: `ZIP: ${formData.zipCode}`,
          serviceType: selectedServices.join(", "),
          preferredDate: formData.preferredDate,
          message: `${formData.notes || "No additional notes provided."}\n\nSMS/Call Consent: ${smsConsent ? "Yes" : "No"}`,
          formSource: "Our Services Page Quote",
          legalAcceptanceTimestamp,
        },
      });

      if (error) throw error;

      // Show inline success state
      setIsSuccess(true);
      
      // Also show a toast
      toast({
        title: "✓ Request Received!",
        description: "Thank you! A CasaLuma specialist will contact you shortly.",
        className: "bg-background-deep border-gold text-foreground",
      });
      
      // Reset form fields
      setFormData({
        name: "",
        email: "",
        phone: "",
        zipCode: "",
        preferredDate: "",
        notes: "",
      });
      setSelectedServices([]);
      setLegalAccepted(false);
      setSmsConsent(false);
    } catch (error: any) {
      console.error("Form submission error:", error);
      toast({
        title: "Unable to Submit",
        description: "Please try again or call us directly at (470) 833-8890.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 hero-rays opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
              Complete Home Solutions
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Our Premium Home &<br />
              <span className="text-gold-gradient">Business Services</span>
            </h1>
            <p className="text-foreground-muted text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-8">
              Experience the excellence of CasaLuma Group — complete solutions for repairs, 
              cleaning, windows & doors, remodeling and outdoor care.
            </p>
            <Button variant="gold" size="xl" asChild>
              <Link to="/quote">Get My Quote</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Section 1 - Handyman & Home Repairs (Featured) */}
      <section className="py-0 bg-background-deep">
        <motion.div {...fadeInUp}>
          <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden">
            <img 
              src={handymanImage}
              alt="Professional handyman using tools to make repairs in a modern living room"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background-deep via-background-deep/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
              <div className="container mx-auto">
                <div className="flex items-center gap-3 mb-4">
                  <Wrench className="w-8 h-8 text-gold" />
                  <span className="text-gold text-sm font-medium tracking-[0.15em] uppercase">Most Requested</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">
                  Handyman & Home Repairs
                </h2>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="container mx-auto px-4 py-16">
          <motion.div {...fadeInUp} className="max-w-4xl">
            <p className="text-foreground-muted text-lg mb-4">
              Fast, reliable, and professional solutions for your everyday home needs.
            </p>
            <p className="text-foreground-muted mb-8">
              Whether it's a quick repair or a full list of small tasks, our Handyman team delivers 
              precision, safety and premium service.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
              {[
                "Furniture assembly",
                "TV mounting",
                "Shelf installation",
                "Door and hinge adjustments",
                "Light fixture replacement",
                "Faucet leaks & minor plumbing",
                "Caulking & sealing",
                "Patch & paint (small wall repairs)",
                "Outlet & switch replacement",
                "Hardware installation (handles, locks, knobs)",
                "Small appliance hookups",
                "Minor carpentry repairs",
                "Weatherstripping & home tightening",
              ].map((service, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-foreground-muted">{service}</span>
                </div>
              ))}
            </div>

            <Button variant="gold" size="lg" asChild>
              <Link to="/quote">Request Handyman Quote</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Section 2 - Cleaning Services */}
      <section className="py-0 bg-[#F9F9F9]">
        <motion.div {...fadeInUp}>
          <div className="relative h-[350px] md:h-[450px] w-full overflow-hidden">
            <img 
              src={cleaningImage}
              alt="Bright, freshly cleaned modern kitchen with a spotless countertop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F9F9F9] via-[#F9F9F9]/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
              <div className="container mx-auto">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-7 h-7 text-gold" />
                </div>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-background">
                  Cleaning Services
                </h2>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="container mx-auto px-4 py-16">
          <motion.div {...fadeInUp} className="max-w-4xl">
            <p className="text-background-deep/80 text-lg mb-10">
              Premium residential and commercial cleaning for a spotless home.
            </p>
            
            <div className="space-y-8 mb-10">
              <div className="border-l-4 border-gold pl-6">
                <h3 className="text-xl font-serif font-semibold text-background-deep mb-2">
                  Deep Clean — Starting at $249
                </h3>
                <p className="text-background-deep/70">
                  Ideal for first-time clients, homes needing extra care, or preparing for special occasions.
                </p>
              </div>
              
              <div className="border-l-4 border-gold/50 pl-6">
                <h3 className="text-xl font-serif font-semibold text-background-deep mb-2">
                  Standard Cleaning
                </h3>
                <p className="text-background-deep/70">
                  Ongoing general cleaning to maintain a fresh, welcoming home.
                </p>
              </div>
              
              <div className="border-l-4 border-gold/50 pl-6">
                <h3 className="text-xl font-serif font-semibold text-background-deep mb-2">
                  Recurring Cleaning
                </h3>
                <p className="text-background-deep/70">
                  Weekly, bi-weekly or monthly cleaning with special rates for recurring clients.
                </p>
              </div>
              
              <div className="border-l-4 border-gold/50 pl-6">
                <h3 className="text-xl font-serif font-semibold text-background-deep mb-2">
                  Move-In / Move-Out Cleaning
                </h3>
                <p className="text-background-deep/70">
                  Detailed cleaning before you move in or after you move out — including cabinets, baseboards and more.
                </p>
              </div>
              
              <div className="border-l-4 border-gold/50 pl-6">
                <h3 className="text-xl font-serif font-semibold text-background-deep mb-2">
                  Post-Construction Cleaning
                </h3>
                <p className="text-background-deep/70">
                  Complete dust and debris removal after remodeling or construction work.
                </p>
              </div>
              
              <div className="border-l-4 border-gold/50 pl-6">
                <h3 className="text-xl font-serif font-semibold text-background-deep mb-2">
                  Airbnb / Rental Turnover
                </h3>
                <p className="text-background-deep/70">
                  Fast, reliable, hotel-style resets for rentals and short-term stays.
                </p>
              </div>
            </div>

            <Button variant="gold" size="lg" asChild>
              <Link to="/quote">Book Cleaning Service</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Section 3 - Windows & Doors */}
      <section className="py-0 bg-background-deep">
        <motion.div {...fadeInUp}>
          <div className="relative h-[350px] md:h-[450px] w-full overflow-hidden">
            <img 
              src={windowsImage}
              alt="Modern home exterior with large windows and stylish front door"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background-deep via-background-deep/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
              <div className="container mx-auto">
                <div className="flex items-center gap-3 mb-4">
                  <Home className="w-7 h-7 text-gold" />
                </div>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">
                  Windows & Doors
                </h2>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="container mx-auto px-4 py-16">
          <motion.div {...fadeInUp} className="max-w-4xl">
            <p className="text-foreground-muted text-lg mb-8">
              Quality installation, replacement and repairs with exceptional finish.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {[
                "Window installation",
                "Window replacement",
                "Door installation",
                "Door replacement",
                "Weatherproofing",
                "Seal & insulation upgrades",
                "Repairs and adjustments",
              ].map((service, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-foreground-muted">{service}</span>
                </div>
              ))}
            </div>

            <Button variant="gold" size="lg" asChild>
              <Link to="/windows">Request Windows & Doors Quote</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Section 4 - Remodeling, Drywall & Painting */}
      <section className="py-0 bg-[#F9F9F9]">
        <motion.div {...fadeInUp}>
          <div className="relative h-[350px] md:h-[450px] w-full overflow-hidden">
            <img 
              src={remodelingImage}
              alt="Interior wall being painted in a modern remodeled kitchen"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F9F9F9] via-[#F9F9F9]/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
              <div className="container mx-auto">
                <div className="flex items-center gap-3 mb-4">
                  <PaintBucket className="w-7 h-7 text-gold" />
                </div>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-background">
                  Remodeling, Drywall & Painting
                </h2>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="container mx-auto px-4 py-16">
          <motion.div {...fadeInUp} className="max-w-4xl">
            <p className="text-background-deep/80 text-lg mb-4">
              Transform your home with premium craftsmanship.
            </p>
            <p className="text-background-deep/70 mb-8">
              From minor upgrades to focused renovations, our team delivers clean, durable and elegant results.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {[
                "Kitchen & bathroom remodeling",
                "Flooring installation & repairs",
                "Interior & exterior painting",
                "Drywall installation & repairs",
                "Small renovation projects",
              ].map((service, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-background-deep/80">{service}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mb-10">
              {[
                { to: "/kitchen-remodel", label: "Kitchen Remodeling" },
                { to: "/bathroom-remodel", label: "Bathroom Remodeling" },
                { to: "/countertops", label: "Countertops" },
                { to: "/flooring", label: "Flooring Installation" },
                { to: "/tile-porcelain", label: "Tile & Porcelain Installation" },
                { to: "/painting", label: "Interior Painting" },
                { to: "/drywall-repairs", label: "Drywall & Repairs" },
                { to: "/windows", label: "Windows & Doors" },
              ].map((page) => (
                <Link
                  key={page.to}
                  to={page.to}
                  className="rounded-full border border-gold/50 px-4 py-2 text-sm font-medium text-background-deep hover:bg-gold/10 transition-colors"
                >
                  {page.label}
                </Link>
              ))}
            </div>

            <Button variant="gold" size="lg" asChild>
              <Link to="/remodel">Request Remodeling Quote</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Section 5 - Outdoor Services */}
      <section className="py-0 bg-background-deep">
        <motion.div {...fadeInUp}>
          <div className="relative h-[350px] md:h-[450px] w-full overflow-hidden">
            <img 
              src={outdoorImage}
              alt="Clean driveway and landscaped yard with green lawn"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background-deep via-background-deep/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
              <div className="container mx-auto">
                <div className="flex items-center gap-3 mb-4">
                  <Trees className="w-7 h-7 text-gold" />
                </div>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">
                  Outdoor Services
                </h2>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="container mx-auto px-4 py-16">
          <motion.div {...fadeInUp} className="max-w-4xl">
            <p className="text-foreground-muted text-lg mb-8">
              Enhance the beauty and safety of your outdoor areas.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {[
                "Landscaping & yard maintenance",
                "Pressure washing (driveway, deck, siding)",
                "Gutter cleaning",
                "Lawn care (recurring or one-time)",
              ].map((service, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-foreground-muted">{service}</span>
                </div>
              ))}
            </div>

            <Button variant="gold" size="lg" asChild>
              <Link to="/quote">Request Outdoor Service</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Section 6 - Why Choose CasaLuma Group */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Why Choose <span className="text-gold">CasaLuma Group</span>?
            </h2>
          </motion.div>

          <motion.div {...fadeInUp} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { icon: Shield, text: "Fully insured" },
              { icon: Users, text: "Professional and trained team" },
              { icon: Clock, text: "Fast scheduling" },
              { icon: DollarSign, text: "Transparent pricing" },
              { icon: Wrench, text: "High-quality materials and tools" },
              { icon: Home, text: "Multi-service solutions under one brand" },
              { icon: Star, text: "5-star customer experience" },
              { icon: MessageSquare, text: "English, Spanish & Portuguese support" },
            ].map((item, index) => (
              <div 
                key={index}
                className="card-premium rounded-xl p-6 text-center"
              >
                <item.icon className="w-8 h-8 text-gold mx-auto mb-3" />
                <p className="text-foreground-muted">{item.text}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 7 - Quote Form */}
      <section className="py-20 bg-background-deep">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Get Your <span className="text-gold">Custom Quote</span>
            </h2>
            <p className="text-foreground-muted text-lg max-w-2xl mx-auto">
              Choose one or multiple services — our team will respond shortly.
            </p>
          </motion.div>

          <motion.div {...fadeInUp} className="max-w-3xl mx-auto">
            {isSuccess ? (
              /* Success State */
              <div className="card-premium rounded-2xl p-8 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold/10 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-gold" />
                </div>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
                  Thank you!
                </h3>
                <p className="text-foreground-muted text-lg mb-6 max-w-md mx-auto">
                  Your request has been received. Our team will contact you shortly.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    variant="outline" 
                    onClick={resetForm}
                    className="border-gold/40 text-gold hover:bg-gold/10"
                  >
                    Submit Another Request
                  </Button>
                  <Button variant="gold" asChild>
                    <Link to="/">Return Home</Link>
                  </Button>
                </div>
              </div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} className="card-premium rounded-2xl p-8">
                {/* Service Selection */}
                <div className="mb-8">
                  <label className="text-foreground text-sm font-medium block mb-4">
                    Select Services *
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {serviceOptions.map((service) => (
                      <label 
                        key={service}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                          selectedServices.includes(service)
                            ? "bg-gold/10 border-gold"
                            : "bg-background border-gold/20 hover:border-gold/40"
                        }`}
                      >
                        <Checkbox 
                          checked={selectedServices.includes(service)}
                          onCheckedChange={() => handleServiceToggle(service)}
                          className="border-gold/50 data-[state=checked]:bg-gold data-[state=checked]:border-gold pointer-events-none"
                        />
                        <span className="text-foreground text-sm">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-foreground text-sm font-medium">Full Name *</label>
                    <Input 
                      required 
                      placeholder="John Smith"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-foreground text-sm font-medium">Email *</label>
                    <Input 
                      required 
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50"
                    />
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-foreground text-sm font-medium">Phone Number *</label>
                    <Input 
                      required 
                      type="tel"
                      placeholder="+1 (470) 833-8890"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50"
                    />
                    <SmsConsentDisclaimer 
                      checked={smsConsent}
                      onCheckedChange={setSmsConsent}
                      variant="dark"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-foreground text-sm font-medium">ZIP Code *</label>
                    <Input 
                      required 
                      placeholder="30301"
                      value={formData.zipCode}
                      onChange={(e) => handleInputChange("zipCode", e.target.value)}
                      className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-foreground text-sm font-medium">Preferred Date (Optional)</label>
                    <Input 
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => handleInputChange("preferredDate", e.target.value)}
                      className="bg-background border-gold/20 focus:border-gold text-foreground"
                    />
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-foreground text-sm font-medium">Notes / Special Requests (Optional)</label>
                    <Textarea 
                      rows={3}
                      placeholder="Any specific requirements or questions..."
                      value={formData.notes}
                      onChange={(e) => handleInputChange("notes", e.target.value)}
                      className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50 resize-none"
                    />
                  </div>
                </div>

                {/* Legal Agreement Checkbox */}
                <div className="flex items-start gap-3 mt-6">
                  <Checkbox 
                    id="legalAcceptance"
                    checked={legalAccepted}
                    onCheckedChange={(checked) => setLegalAccepted(checked === true)}
                    className="mt-1 border-gold/50 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                    required
                  />
                  <label htmlFor="legalAcceptance" className="text-sm text-foreground-muted leading-relaxed cursor-pointer">
                    I have read and agree to the CasaLuma{" "}
                    <a 
                      href="https://casalumagroup.com/legal/CasaLuma_Home_Maintenance_Master_Agreement_GA_FINAL.pdf" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="underline hover:text-gold"
                    >
                      Home Maintenance Agreement
                    </a>
                    ,{" "}
                    <a 
                      href="https://casalumagroup.com/legal/CasaLuma_Website_Terms_Privacy_Cookies_FULL.pdf" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="underline hover:text-gold"
                    >
                      Terms of Service, Privacy Policy, and Cookies Policy
                    </a>.
                  </label>
                </div>
                
                <Button
                  type="submit" 
                  variant="gold" 
                  size="xl" 
                  className="w-full mt-8"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Sending Request..."
                  ) : (
                    <>
                      Get My Quote
                      <Send className="w-5 h-5 ml-2" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default OurServices;
