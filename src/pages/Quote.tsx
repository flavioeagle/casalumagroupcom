import { useState } from "react";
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
import { ArrowRight, Phone, Mail, MapPin, Shield, Clock, Star, CheckCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SmsConsentDisclaimer } from "@/components/forms/SmsConsentDisclaimer";
import { saveLead } from "@/lib/saveLead";

const projectTypes = [
  "Kitchen Remodeling",
  "Bathroom Remodeling",
  "Flooring Installation",
  "Interior Painting",
  "Windows & Doors",
  "Full Home Renovation",
];

const budgetRanges = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $40,000",
  "$40,000 – $100,000",
  "$100,000+",
];

const Quote = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [legalAccepted, setLegalAccepted] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    address: "",
    budget: "",
    message: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", phone: "", serviceType: "", address: "", budget: "", message: "" });
    setLegalAccepted(false);
    setSmsConsent(false);
    setIsSuccess(false);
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

    const messageWithBudget = [
      formData.message || "No additional details provided.",
      formData.budget ? `Estimated Budget: ${formData.budget}` : null,
    ].filter(Boolean).join("\n\n");
    
    await saveLead({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      service_type: formData.serviceType,
      message: messageWithBudget,
      form_source: "Quote Request",
    });

    try {
      const { error } = await supabase.functions.invoke('send-contact-form', {
        body: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          serviceType: formData.serviceType,
          message: `${messageWithBudget}\n\nSMS/Call Consent: ${smsConsent ? "Yes" : "No"}`,
          formSource: "Quote Request",
          legalAcceptanceTimestamp,
        },
      });

      if (error) throw error;

      setIsSuccess(true);
      setFormData({ name: "", email: "", phone: "", serviceType: "", address: "", budget: "", message: "" });
      setLegalAccepted(false);
      setSmsConsent(false);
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
              Free, No-Obligation Estimate
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Get Your Free<br />
              <span className="text-gold-gradient">Remodeling Estimate</span>
            </h1>
            <p className="text-foreground-muted text-lg leading-relaxed mb-8">
              Tell us about your project and receive a detailed, personalized estimate within 24 hours. No pressure, no hidden fees.
            </p>
            <Button variant="gold" size="xl" asChild>
              <a href="#quote-form" className="flex items-center gap-2">
                GET FREE ESTIMATE
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section id="quote-form" className="py-16 bg-background-deep scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info Sidebar */}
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
                      Marietta & Greater Atlanta<br />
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

              {/* Trust signals */}
              <div className="mt-6 space-y-3">
                {[
                  { icon: Shield, text: "Licensed & Insured" },
                  { icon: Star, text: "5-Star Rated on Google" },
                  { icon: Clock, text: "Response Within 24 Hours" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-gold/60" />
                    <span className="text-foreground-muted text-sm">{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {isSuccess ? (
                <div className="card-premium rounded-2xl p-8 text-center">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold/10 flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-gold" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
                    Thank you!
                  </h3>
                  <p className="text-foreground-muted text-lg mb-6 max-w-md mx-auto">
                    Your request has been received. Our team will contact you shortly.
                  </p>
                  <Button variant="outline" onClick={resetForm} className="border-gold/40 text-gold hover:bg-gold/10">
                    Submit Another Request
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card-premium rounded-2xl p-6 sm:p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Service Type */}
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-foreground text-sm font-medium">Project Type *</label>
                      <Select 
                        required 
                        value={formData.serviceType}
                        onValueChange={(value) => handleInputChange("serviceType", value)}
                      >
                        <SelectTrigger className="bg-background border-gold/20 focus:border-gold text-foreground">
                          <SelectValue placeholder="Select your remodeling project…" />
                        </SelectTrigger>
                        <SelectContent className="bg-background-deep border-gold/20">
                          {projectTypes.map((type) => (
                            <SelectItem key={type} value={type} className="text-foreground hover:bg-gold/10">
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Name */}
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
                    
                    {/* Email */}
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
                    
                    {/* Phone */}
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-foreground text-sm font-medium">Phone Number *</label>
                      <Input 
                        required 
                        type="tel"
                        placeholder="(470) 000-0000"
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
                    
                    {/* Address / ZIP */}
                    <div className="space-y-2">
                      <label className="text-foreground text-sm font-medium">Project Address or ZIP Code *</label>
                      <Input 
                        required 
                        placeholder="Atlanta, GA 30301"
                        value={formData.address}
                        onChange={(e) => handleInputChange("address", e.target.value)}
                        className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50"
                      />
                    </div>

                    {/* Budget */}
                    <div className="space-y-2">
                      <label className="text-foreground text-sm font-medium">Estimated Budget</label>
                      <Select 
                        value={formData.budget}
                        onValueChange={(value) => handleInputChange("budget", value)}
                      >
                        <SelectTrigger className="bg-background border-gold/20 focus:border-gold text-foreground">
                          <SelectValue placeholder="Select budget range…" />
                        </SelectTrigger>
                        <SelectContent className="bg-background-deep border-gold/20">
                          {budgetRanges.map((range) => (
                            <SelectItem key={range} value={range} className="text-foreground hover:bg-gold/10">
                              {range}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {/* Message */}
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-foreground text-sm font-medium">Project Details</label>
                      <Textarea 
                        rows={4}
                        placeholder="Tell us about your project…"
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50 resize-none"
                      />
                    </div>
                  </div>
                  
                  <p className="text-foreground-muted/60 text-sm italic text-center mt-6">
                    You can send photos later by email if needed.
                  </p>

                  {/* Legal Agreement */}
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
                        Service Agreement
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
                    className="w-full mt-8 tracking-widest"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="animate-spin rounded-full h-4 w-4 border-2 border-background border-t-transparent" />
                        Sending…
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        GET FREE ESTIMATE
                        <ArrowRight className="w-5 h-5" />
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Quote;
