import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowRight, CheckCircle, Shield, Clock, Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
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
  "$40,000+",
];

const selectStyle = (hasValue: boolean) => ({
  background: "hsl(var(--background) / 0.4)",
  border: "1px solid hsl(var(--gold) / 0.2)",
  color: hasValue ? "hsl(var(--foreground))" : "hsl(var(--foreground) / 0.3)",
});

export const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    budget: "",
    address: "",
    message: "",
    website: "", // honeypot
  });

  const firstInputRef = useRef<HTMLInputElement>(null);

  (ContactSection as any)._focusFirst = () => {
    setTimeout(() => firstInputRef.current?.focus(), 400);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const messageWithBudget = [
      form.message || "No additional message provided.",
      form.budget ? `Estimated Budget: ${form.budget}` : null,
    ].filter(Boolean).join("\n\n");

    const leadData = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      service_type: form.projectType || "Not specified",
      address: form.address || undefined,
      message: messageWithBudget,
      form_source: "Homepage Estimate Form",
    };

    await saveLead(leadData);

    try {
      const { error } = await supabase.functions.invoke("send-contact-form", {
        body: {
          name: form.name,
          email: form.email,
          phone: form.phone,
          address: form.address || undefined,
          serviceType: form.projectType || "Not specified",
          message: messageWithBudget,
          formSource: "Homepage Estimate Form",
          website: form.website, // honeypot
        },
      });

      if (error) throw error;

      setSubmitted(true);
      setForm({ name: "", phone: "", email: "", projectType: "", budget: "", address: "", message: "", website: "" });
    } catch (error) {
      console.error("Form submission error:", error);
      toast({
        title: "Submission failed",
        description: "Please try again or call us directly at (470) 833-8890.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const labelClass = "text-xs tracking-widest uppercase";
  const labelStyle = { color: "hsl(var(--foreground) / 0.5)" };
  const inputClass = "rounded-none border-gold/20 bg-background/40 focus:border-gold/50 focus:ring-gold/20 text-foreground placeholder:text-foreground/30";

  return (
    <section
      id="contact"
      className="relative py-24 overflow-hidden"
      style={{ background: "hsl(var(--background-deep))" }}
    >
      {/* Gold top line */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.35), transparent)" }}
      />

      {/* Ambient glow */}
      <div
        className="absolute bottom-0 right-1/4 w-[500px] h-[300px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "hsl(var(--gold))" }}
      />

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <span
              className="text-xs font-semibold tracking-[0.3em] uppercase block mb-4"
              style={{ color: "hsl(var(--gold) / 0.7)" }}
            >
              No Obligation • 100% Free
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4 leading-tight">
              Get Your{" "}
              <span className="italic font-normal" style={{ color: "hsl(var(--gold))" }}>
                Free Estimate
              </span>
            </h2>
            <p className="text-base" style={{ color: "hsl(var(--foreground) / 0.55)" }}>
              Tell us about your project and receive a detailed estimate within 24 hours.
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 rounded-sm"
              style={{ border: "1px solid hsl(var(--gold) / 0.15)" }}
            >
              <CheckCircle className="mx-auto mb-4 w-12 h-12" style={{ color: "hsl(var(--gold))" }} />
              <h3 className="text-xl font-serif text-foreground mb-2">Thank you!</h3>
              <p style={{ color: "hsl(var(--foreground) / 0.55)" }}>
                Your request has been received. Our team will contact you shortly.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-sm p-6 sm:p-8 space-y-5"
              style={{
                background: "hsl(var(--background) / 0.5)",
                border: "1px solid hsl(var(--gold) / 0.12)",
                backdropFilter: "blur(8px)",
              }}
            >
              {/* Row 1: Name + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className={labelClass} style={labelStyle}>Full Name *</Label>
                  <Input
                    id="name" name="name" ref={firstInputRef}
                    value={form.name} onChange={handleChange} required
                    placeholder="John Smith" className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone" className={labelClass} style={labelStyle}>Phone *</Label>
                  <Input
                    id="phone" name="phone" type="tel"
                    value={form.phone} onChange={handleChange} required
                    placeholder="(470) 000-0000" className={inputClass}
                  />
                </div>
              </div>

              {/* Row 2: Email */}
              <div className="space-y-1.5">
                <Label htmlFor="email" className={labelClass} style={labelStyle}>Email</Label>
                <Input
                  id="email" name="email" type="email"
                  value={form.email} onChange={handleChange}
                  placeholder="john@email.com" className={inputClass}
                />
              </div>

              {/* Row 3: Project Type + Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="projectType" className={labelClass} style={labelStyle}>Project Type *</Label>
                  <select
                    id="projectType" name="projectType"
                    value={form.projectType} onChange={handleChange} required
                    className="flex h-10 w-full rounded-none border px-3 py-2 text-sm focus:outline-none focus:ring-2 transition-colors"
                    style={selectStyle(!!form.projectType)}
                  >
                    <option value="" disabled>Select project type…</option>
                    {projectTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="budget" className={labelClass} style={labelStyle}>Estimated Budget</Label>
                  <select
                    id="budget" name="budget"
                    value={form.budget} onChange={handleChange}
                    className="flex h-10 w-full rounded-none border px-3 py-2 text-sm focus:outline-none focus:ring-2 transition-colors"
                    style={selectStyle(!!form.budget)}
                  >
                    <option value="" disabled>Select budget range…</option>
                    {budgetRanges.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
              </div>

              {/* Row 4: Address / ZIP */}
              <div className="space-y-1.5">
                <Label htmlFor="address" className={labelClass} style={labelStyle}>Project Address or ZIP Code</Label>
                <Input
                  id="address" name="address"
                  value={form.address} onChange={handleChange}
                  placeholder="Atlanta, GA 30301" className={inputClass}
                />
              </div>

              {/* Row 5: Message */}
              <div className="space-y-1.5">
                <Label htmlFor="message" className={labelClass} style={labelStyle}>Message</Label>
                <Textarea
                  id="message" name="message"
                  value={form.message} onChange={handleChange}
                  placeholder="Tell us about your project…"
                  rows={4} className={`${inputClass} resize-none`}
                />
              </div>

              {/* Honeypot — hidden from real users */}
              <div className="absolute opacity-0 -z-10" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
                <Input
                  id="website" name="website" tabIndex={-1} autoComplete="off"
                  value={form.website} onChange={handleChange}
                />
              </div>

              {/* Submit */}
              <Button
                type="submit" variant="gold" size="lg" disabled={loading}
                className="w-full rounded-none tracking-widest text-sm py-6"
                style={{ boxShadow: "0 6px 30px hsl(var(--gold) / 0.3)" }}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-background border-t-transparent" />
                    Sending…
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    GET MY FREE ESTIMATE
                    <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </Button>

              {/* Trust signals */}
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 pt-2">
                {[
                  { icon: Shield, text: "Licensed & Insured" },
                  { icon: Clock, text: "Response in 24h" },
                  { icon: Star, text: "5-Star Rated" },
                ].map(({ icon: Icon, text }) => (
                  <span key={text} className="flex items-center gap-1.5 text-[11px]" style={{ color: "hsl(var(--foreground) / 0.4)" }}>
                    <Icon className="w-3 h-3" style={{ color: "hsl(var(--gold) / 0.6)" }} />
                    {text}
                  </span>
                ))}
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
