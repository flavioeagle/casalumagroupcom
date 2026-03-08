import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send, CheckCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { saveLead } from "@/lib/saveLead";

export const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    message: "",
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

    const leadData = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      service_type: form.projectType || "Not specified",
      message: form.message || undefined,
      form_source: "Homepage Contact Form",
    };

    // Save to database first (safety net)
    await saveLead(leadData);

    try {
      const { error } = await supabase.functions.invoke("send-contact-form", {
        body: {
          name: form.name,
          email: form.email,
          phone: form.phone,
          serviceType: form.projectType || "Not specified",
          message: form.message || "No additional message provided.",
          formSource: "Homepage Contact Form",
        },
      });

      if (error) throw error;

      setSubmitted(true);
      setForm({ name: "", phone: "", email: "", projectType: "", message: "" });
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

  return (
    <section
      id="contact"
      className="relative py-24 overflow-hidden"
      style={{ background: "hsl(var(--background-deep))" }}
    >
      {/* Subtle gold top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.35), transparent)",
        }}
      />

      {/* Background ambient glow */}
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
          <div className="text-center mb-12">
            <span
              className="text-xs font-semibold tracking-[0.3em] uppercase block mb-4"
              style={{ color: "hsl(var(--gold) / 0.7)" }}
            >
              Free Consultation
            </span>
            <h2
              className="text-3xl md:text-4xl font-serif text-foreground mb-4 leading-tight"
            >
              Let's Talk About{" "}
              <span
                className="italic font-normal"
                style={{ color: "hsl(var(--gold))" }}
              >
                Your Project
              </span>
            </h2>
            <p className="text-base" style={{ color: "hsl(var(--foreground) / 0.55)" }}>
              Fill out the form below and we'll get back to you within 24 hours.
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 rounded-sm"
              style={{ border: "1px solid hsl(var(--gold) / 0.15)" }}
            >
              <CheckCircle
                className="mx-auto mb-4 w-12 h-12"
                style={{ color: "hsl(var(--gold))" }}
              />
              <h3 className="text-xl font-serif text-foreground mb-2">
                Thank you!
              </h3>
              <p style={{ color: "hsl(var(--foreground) / 0.55)" }}>
                Your request has been received. Our team will contact you shortly.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-sm p-8 space-y-5"
              style={{
                background: "hsl(var(--background) / 0.5)",
                border: "1px solid hsl(var(--gold) / 0.12)",
                backdropFilter: "blur(8px)",
              }}
            >
              {/* Name + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="name"
                    className="text-xs tracking-widest uppercase"
                    style={{ color: "hsl(var(--foreground) / 0.5)" }}
                  >
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    ref={firstInputRef}
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="John Smith"
                    className="rounded-none border-gold/20 bg-background/40 focus:border-gold/50 focus:ring-gold/20 text-foreground placeholder:text-foreground/30"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="phone"
                    className="text-xs tracking-widest uppercase"
                    style={{ color: "hsl(var(--foreground) / 0.5)" }}
                  >
                    Phone *
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="(470) 000-0000"
                    className="rounded-none border-gold/20 bg-background/40 focus:border-gold/50 focus:ring-gold/20 text-foreground placeholder:text-foreground/30"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="email"
                  className="text-xs tracking-widest uppercase"
                  style={{ color: "hsl(var(--foreground) / 0.5)" }}
                >
                  Email *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@email.com"
                  className="rounded-none border-gold/20 bg-background/40 focus:border-gold/50 focus:ring-gold/20 text-foreground placeholder:text-foreground/30"
                />
              </div>

              {/* Project Type */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="projectType"
                  className="text-xs tracking-widest uppercase"
                  style={{ color: "hsl(var(--foreground) / 0.5)" }}
                >
                  Project Type *
                </Label>
                <select
                  id="projectType"
                  name="projectType"
                  value={form.projectType}
                  onChange={handleChange}
                  required
                  className="flex h-10 w-full rounded-none border px-3 py-2 text-sm focus:outline-none focus:ring-2 transition-colors"
                  style={{
                    background: "hsl(var(--background) / 0.4)",
                    border: "1px solid hsl(var(--gold) / 0.2)",
                    color: form.projectType
                      ? "hsl(var(--foreground))"
                      : "hsl(var(--foreground) / 0.3)",
                  }}
                >
                  <option value="" disabled>
                    Select a project type…
                  </option>
                  <option value="Kitchen Remodeling">Kitchen Remodeling</option>
                  <option value="Bathroom Remodeling">Bathroom Remodeling</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="message"
                  className="text-xs tracking-widest uppercase"
                  style={{ color: "hsl(var(--foreground) / 0.5)" }}
                >
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project…"
                  rows={4}
                  className="rounded-none border-gold/20 bg-background/40 focus:border-gold/50 focus:ring-gold/20 text-foreground placeholder:text-foreground/30 resize-none"
                />
              </div>

              {/* Submit */}
              <Button
                type="submit"
                variant="gold"
                size="lg"
                disabled={loading}
                className="w-full rounded-none tracking-widest text-sm"
                style={{ boxShadow: "0 6px 30px hsl(var(--gold) / 0.3)" }}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-background border-t-transparent" />
                    Sending…
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Send My Request
                  </span>
                )}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
