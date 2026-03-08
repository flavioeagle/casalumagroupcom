import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Phone, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { SmsConsentDisclaimer } from "./SmsConsentDisclaimer";
import { saveLead } from "@/lib/saveLead";

interface HomeMaintenanceLeadFormProps {
  variant?: "light" | "dark";
  showTitle?: boolean;
  className?: string;
}

export const HomeMaintenanceLeadForm = ({ 
  variant = "light", 
  showTitle = true,
  className = "" 
}: HomeMaintenanceLeadFormProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [legalAccepted, setLegalAccepted] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    zipCode: "",
    propertyType: "",
    planInterest: "",
    preferredContactTime: "",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.phone) {
      toast({
        title: "Required fields missing",
        description: "Please fill in your name and phone number.",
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

    const leadData = {
      name: formData.fullName,
      email: "lead@casalumagroup.com",
      phone: formData.phone,
      address: formData.zipCode ? `Zip: ${formData.zipCode}` : undefined,
      service_type: formData.planInterest
        ? `Home Maintenance - ${formData.planInterest}`
        : "Home Maintenance Inquiry",
      preferred_time: formData.preferredContactTime,
      message: `Property Type: ${formData.propertyType || "Not specified"}\nPlan Interest: ${formData.planInterest || "Not specified"}\nNotes: ${formData.notes || "None"}`,
      form_source: "Home Maintenance Lead Form",
    };

    await saveLead(leadData);

    try {
      const { error } = await supabase.functions.invoke("send-contact-form", {
        body: {
          name: formData.fullName,
          email: "lead@casalumagroup.com", // Placeholder since email is sent to contact@
          phone: formData.phone,
          address: formData.zipCode ? `Zip: ${formData.zipCode}` : undefined,
          serviceType: formData.planInterest 
            ? `Home Maintenance - ${formData.planInterest}` 
            : "Home Maintenance Inquiry",
          preferredTime: formData.preferredContactTime,
          message: `Property Type: ${formData.propertyType || "Not specified"}\nPlan Interest: ${formData.planInterest || "Not specified"}\nPreferred Contact Time: ${formData.preferredContactTime || "Not specified"}\n\nNotes: ${formData.notes || "None"}\n\nSMS/Call Consent: ${smsConsent ? "Yes" : "No"}\nLegal Acceptance: Accepted on ${legalAcceptanceTimestamp}`,
          formSource: "Home Maintenance Lead Form",
          legalAcceptanceTimestamp,
        },
      });

      if (error) throw error;

      setIsSubmitted(true);
      setFormData({
        fullName: "",
        phone: "",
        zipCode: "",
        propertyType: "",
        planInterest: "",
        preferredContactTime: "",
        notes: "",
      });
      setLegalAccepted(false);
      setSmsConsent(false);
    } catch (error) {
      console.error("Form submission error:", error);
      toast({
        title: "Submission failed",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const bgClass = variant === "dark" 
    ? "bg-slate-900" 
    : "bg-white";
  
  const textClass = variant === "dark" 
    ? "text-white" 
    : "text-slate-900";
  
  const mutedTextClass = variant === "dark" 
    ? "text-slate-300" 
    : "text-slate-600";

  const inputBgClass = variant === "dark"
    ? "bg-slate-800 border-slate-700 text-white placeholder:text-slate-400"
    : "bg-white border-slate-300 text-slate-900 placeholder:text-slate-400";

  if (isSubmitted) {
    return (
      <div className={`${bgClass} p-8 rounded-lg border ${variant === "dark" ? "border-slate-700" : "border-slate-200"} ${className}`}>
        <div className="text-center py-8">
          <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className={`text-2xl font-serif font-bold ${textClass} mb-4`}>
            Thank you!
          </h3>
          <p className={`${mutedTextClass} text-lg`}>
            Your request has been received. Our team will contact you shortly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${bgClass} p-8 rounded-lg border ${variant === "dark" ? "border-slate-700" : "border-slate-200"} ${className}`}>
      {showTitle && (
        <div className="mb-6">
          <h3 className={`text-2xl font-serif font-bold ${textClass} mb-2`}>
            Request Your Assessment
          </h3>
          <p className={mutedTextClass}>
            Fill out the form below and we'll contact you to schedule your home maintenance assessment.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="fullName" className={textClass}>
              Full Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="fullName"
              type="text"
              placeholder="Your full name"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className={inputBgClass}
              required
            />
          </div>

          {/* Phone Number */}
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="phone" className={textClass}>
              Phone Number <span className="text-red-500">*</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="(555) 123-4567"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={inputBgClass}
              required
            />
            <SmsConsentDisclaimer 
              checked={smsConsent}
              onCheckedChange={setSmsConsent}
              variant={variant}
            />
          </div>

          {/* Zip Code */}
          <div className="space-y-2">
            <Label htmlFor="zipCode" className={textClass}>Zip Code</Label>
            <Input
              id="zipCode"
              type="text"
              placeholder="30301"
              value={formData.zipCode}
              onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
              className={inputBgClass}
            />
          </div>

          {/* Property Type */}
          <div className="space-y-2">
            <Label htmlFor="propertyType" className={textClass}>Property Type</Label>
            <Select
              value={formData.propertyType}
              onValueChange={(value) => setFormData({ ...formData, propertyType: value })}
            >
              <SelectTrigger className={inputBgClass}>
                <SelectValue placeholder="Select property type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="single-family">Single Family</SelectItem>
                <SelectItem value="townhome">Townhome</SelectItem>
                <SelectItem value="rental">Rental</SelectItem>
                <SelectItem value="multi-property">Multi-property</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Plan Interest */}
          <div className="space-y-2">
            <Label htmlFor="planInterest" className={textClass}>Plan Interest</Label>
            <Select
              value={formData.planInterest}
              onValueChange={(value) => setFormData({ ...formData, planInterest: value })}
            >
              <SelectTrigger className={inputBgClass}>
                <SelectValue placeholder="Select a plan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="essential">Essential ($79/mo)</SelectItem>
                <SelectItem value="standard">Standard ($149/mo)</SelectItem>
                <SelectItem value="premium">Premium ($299/mo)</SelectItem>
                <SelectItem value="not-sure">Not Sure</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Preferred Contact Time */}
          <div className="space-y-2">
            <Label htmlFor="preferredContactTime" className={textClass}>Preferred Contact Time</Label>
            <Select
              value={formData.preferredContactTime}
              onValueChange={(value) => setFormData({ ...formData, preferredContactTime: value })}
            >
              <SelectTrigger className={inputBgClass}>
                <SelectValue placeholder="Select time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="morning">Morning (9am - 12pm)</SelectItem>
                <SelectItem value="afternoon">Afternoon (12pm - 5pm)</SelectItem>
                <SelectItem value="evening">Evening (5pm - 8pm)</SelectItem>
                <SelectItem value="anytime">Anytime</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <Label htmlFor="notes" className={textClass}>Notes (optional)</Label>
          <Textarea
            id="notes"
            placeholder="Any additional details about your property or needs..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className={`${inputBgClass} min-h-[100px]`}
          />
        </div>

        {/* Submit Button and Call Button */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <Button 
            type="submit" 
            variant="gold" 
            size="lg" 
            className="flex-1"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Request Assessment"}
          </Button>
          <Button 
            type="button"
            variant="outline" 
            size="lg" 
            className="border-slate-300 text-slate-700 hover:bg-slate-50"
            asChild
          >
            <a href="tel:+14708338890" className="flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </Button>
        </div>

        {/* Legal Agreement Checkbox */}
        <div className="flex items-start gap-3 pt-4">
          <Checkbox 
            id="legalAcceptance"
            checked={legalAccepted}
            onCheckedChange={(checked) => setLegalAccepted(checked === true)}
            className="mt-1 border-gold/50 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
            required
          />
          <label htmlFor="legalAcceptance" className={`text-sm ${mutedTextClass} leading-relaxed cursor-pointer`}>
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
      </form>
    </div>
  );
};
