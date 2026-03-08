import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SmsConsentDisclaimer } from "@/components/forms/SmsConsentDisclaimer";
import { saveLead } from "@/lib/saveLead";

const serviceTypes = [
  "Home Services (Handyman)",
  "Windows & Doors",
  "Remodeling & Flooring",
  "Multiple Services",
  "Other",
];

const cleaningServiceTypes = [
  "Deep Clean (Promo)",
  "Standard Cleaning (One-Time)",
  "Weekly Recurring Cleaning",
  "Bi-Weekly Recurring Cleaning",
  "Monthly Cleaning",
  "Move-In / Move-Out Cleaning",
  "Post-Construction Cleaning",
  "Airbnb / Rental Turnover",
  "Not sure — help me choose",
];

const Quote = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [legalAccepted, setLegalAccepted] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cleaningServiceType: "",
    serviceType: "",
    address: "",
    message: "",
    preferredDate: "",
    preferredTime: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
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
    
    const serviceDisplay = [formData.cleaningServiceType, formData.serviceType].filter(Boolean).join(" | ");

    await saveLead({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      service_type: serviceDisplay || undefined,
      preferred_date: formData.preferredDate,
      preferred_time: formData.preferredTime,
      message: formData.message,
      form_source: "Quote Request",
    });

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-form', {
        body: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          cleaningServiceType: formData.cleaningServiceType,
          serviceType: formData.serviceType,
          preferredDate: formData.preferredDate,
          preferredTime: formData.preferredTime,
          message: `${formData.message}\n\nSMS/Call Consent: ${smsConsent ? "Yes" : "No"}`,
          formSource: "Quote Request",
          legalAcceptanceTimestamp,
        },
      });

      if (error) throw error;

      toast({
        title: "Thank you!",
        description: "Your request has been received. Our team will contact you shortly.",
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        cleaningServiceType: "",
        serviceType: "",
        address: "",
        message: "",
        preferredDate: "",
        preferredTime: "",
      });
      setLegalAccepted(false);
      setSmsConsent(false);

      // Redirect to Our Services page after 2.5 seconds
      setTimeout(() => {
        navigate("/our-services");
      }, 2500);
    } catch (error: any) {
      console.error("Form submission error:", error);
      toast({
        title: "Unable to Submit",
        description: "We encountered an issue processing your request. Please try again or call us directly at (470) 833-8890.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-background relative">
        <div className="absolute inset-0 hero-rays opacity-40" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
              Request Your Estimate
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Let's Discuss<br />
              <span className="text-gold-gradient">Your Project</span>
            </h1>
            <p className="text-foreground-muted text-lg leading-relaxed">
              Share your vision with us. Complete the form below and our team will 
              provide a detailed, no-obligation estimate within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-background-deep">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
                Get in Touch
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-foreground font-medium">Phone</p>
                    <a href="tel:+14708338890" className="text-foreground-muted hover:text-gold transition-colors">
                      +1 (470) 833-8890
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-foreground font-medium">Email</p>
                    <a href="mailto:contact@casalumagroup.com" className="text-foreground-muted hover:text-gold transition-colors">
                      contact@casalumagroup.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-foreground font-medium">Service Area</p>
                    <p className="text-foreground-muted">
                      Atlanta Metropolitan Area<br />
                      Georgia, USA
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-10 card-premium rounded-xl p-6">
                <h3 className="text-lg font-serif font-semibold text-foreground mb-3">
                  What Happens Next
                </h3>
                <ul className="space-y-2 text-foreground-muted text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    We respond within 24 hours
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    Complimentary on-site consultation
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    Detailed written estimate provided
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    Zero obligation to proceed
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <form onSubmit={handleSubmit} className="card-premium rounded-2xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Cleaning Service Selection - First Field */}
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-foreground text-sm font-medium">Service Needed *</label>
                    <Select 
                      required 
                      value={formData.cleaningServiceType}
                      onValueChange={(value) => handleInputChange("cleaningServiceType", value)}
                    >
                      <SelectTrigger className="bg-background border-gold/20 focus:border-gold text-foreground">
                        <SelectValue placeholder="Select a cleaning service" />
                      </SelectTrigger>
                      <SelectContent className="bg-background-deep border-gold/20">
                        {cleaningServiceTypes.map((type) => (
                          <SelectItem key={type} value={type} className="text-foreground hover:bg-gold/10">
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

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
                    <label className="text-foreground text-sm font-medium">Email Address *</label>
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
                    <label className="text-foreground text-sm font-medium">Additional Services (Optional)</label>
                    <Select 
                      value={formData.serviceType}
                      onValueChange={(value) => handleInputChange("serviceType", value)}
                    >
                      <SelectTrigger className="bg-background border-gold/20 focus:border-gold text-foreground">
                        <SelectValue placeholder="Select additional service" />
                      </SelectTrigger>
                      <SelectContent className="bg-background-deep border-gold/20">
                        {serviceTypes.map((type) => (
                          <SelectItem key={type} value={type} className="text-foreground hover:bg-gold/10">
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-foreground text-sm font-medium">Property Address *</label>
                    <Input 
                      required 
                      placeholder="123 Main Street, Atlanta, GA 30301"
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50"
                    />
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-foreground text-sm font-medium">Project Details *</label>
                    <Textarea 
                      required 
                      rows={4}
                      placeholder="Please describe your project, including any specific requirements or preferences..."
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50 resize-none"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-foreground text-sm font-medium">Preferred Date</label>
                    <Input 
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => handleInputChange("preferredDate", e.target.value)}
                      className="bg-background border-gold/20 focus:border-gold text-foreground"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-foreground text-sm font-medium">Preferred Time</label>
                    <Select
                      value={formData.preferredTime}
                      onValueChange={(value) => handleInputChange("preferredTime", value)}
                    >
                      <SelectTrigger className="bg-background border-gold/20 focus:border-gold text-foreground">
                        <SelectValue placeholder="Select a time" />
                      </SelectTrigger>
                      <SelectContent className="bg-background-deep border-gold/20">
                        <SelectItem value="Morning (8am - 12pm)" className="text-foreground hover:bg-gold/10">Morning (8am - 12pm)</SelectItem>
                        <SelectItem value="Afternoon (12pm - 5pm)" className="text-foreground hover:bg-gold/10">Afternoon (12pm - 5pm)</SelectItem>
                        <SelectItem value="Flexible" className="text-foreground hover:bg-gold/10">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                </div>
                
                <p className="text-foreground-muted/60 text-sm italic text-center mt-6">
                  You can send photos later by email if needed.
                </p>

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
                      Submit Request
                      <Send className="w-5 h-5 ml-2" />
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Quote;
