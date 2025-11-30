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
import { Send, Phone, Mail, MapPin, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const serviceTypes = [
  "Home Services (Handyman)",
  "Windows & Doors",
  "Remodeling & Flooring",
  "Cleaning Services",
  "Multiple Services",
  "Other",
];

const Quote = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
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
    setIsSubmitting(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('send-contact-form', {
        body: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          serviceType: formData.serviceType,
          preferredDate: formData.preferredDate,
          preferredTime: formData.preferredTime,
          message: formData.message,
          formSource: "Quote Request",
        },
      });

      if (error) throw error;

      toast({
        title: "Request Submitted!",
        description: "We'll contact you within 24 hours to discuss your project.",
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        serviceType: "",
        address: "",
        message: "",
        preferredDate: "",
        preferredTime: "",
      });
    } catch (error: any) {
      console.error("Form submission error:", error);
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your request. Please try again or call us directly.",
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
              Request a Quote
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              Get Your Free<br />
              <span className="text-gold-gradient">Project Estimate</span>
            </h1>
            <p className="text-foreground-muted text-lg leading-relaxed">
              Fill out the form below and our team will provide you with a detailed 
              quote within 24 hours.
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
                Contact Information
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
                  What to Expect
                </h3>
                <ul className="space-y-2 text-foreground-muted text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    Response within 24 hours
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    Free on-site consultation
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    Detailed written estimate
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold">•</span>
                    No obligation to proceed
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
                  
                  <div className="space-y-2">
                    <label className="text-foreground text-sm font-medium">Phone *</label>
                    <Input 
                      required 
                      type="tel"
                      placeholder="+1 (470) 833-8890"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-foreground text-sm font-medium">Service Type *</label>
                    <Select 
                      required 
                      value={formData.serviceType}
                      onValueChange={(value) => handleInputChange("serviceType", value)}
                    >
                      <SelectTrigger className="bg-background border-gold/20 focus:border-gold text-foreground">
                        <SelectValue placeholder="Select service" />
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
                      placeholder="123 Main St, Atlanta, GA 30301"
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50"
                    />
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-foreground text-sm font-medium">Project Description *</label>
                    <Textarea 
                      required 
                      rows={4}
                      placeholder="Please describe your project in detail..."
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
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent className="bg-background-deep border-gold/20">
                        <SelectItem value="Morning (8am - 12pm)" className="text-foreground hover:bg-gold/10">Morning (8am - 12pm)</SelectItem>
                        <SelectItem value="Afternoon (12pm - 5pm)" className="text-foreground hover:bg-gold/10">Afternoon (12pm - 5pm)</SelectItem>
                        <SelectItem value="Flexible" className="text-foreground hover:bg-gold/10">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-foreground text-sm font-medium">Upload Photos (Optional)</label>
                    <div className="border-2 border-dashed border-gold/20 rounded-lg p-8 text-center hover:border-gold/40 transition-colors cursor-pointer">
                      <Upload className="w-8 h-8 text-gold mx-auto mb-2" />
                      <p className="text-foreground-muted text-sm">
                        Drag and drop files here, or click to browse
                      </p>
                      <p className="text-foreground-muted/50 text-xs mt-1">
                        JPG, PNG, or PDF up to 10MB each
                      </p>
                    </div>
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  variant="gold" 
                  size="xl" 
                  className="w-full mt-8"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Submitting..."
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
