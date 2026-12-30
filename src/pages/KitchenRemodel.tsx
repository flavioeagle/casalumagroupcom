import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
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
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { saveLead } from "@/lib/saveLead";
import { SmsConsentDisclaimer } from "@/components/forms/SmsConsentDisclaimer";
import { Link, useNavigate } from "react-router-dom";
import { kitchenCities } from "@/data/kitchenCities";
import {
  ArrowRight,
  Shield,
  Clock,
  Star,
  CheckCircle,
  AlertTriangle,
  DollarSign,
  Lock,
  Users,
  Check,
  CreditCard,
  TrendingDown,
  MapPin,
} from "lucide-react";

import heroKitchen from "@/assets/landing/hero-kitchen.jpg";
import contractorInstalling from "@/assets/landing/contractor-installing.jpg";
import premiumKitchen from "@/assets/landing/premium-kitchen.jpg";
import luxuryKitchen from "@/assets/landing/luxury-kitchen.jpg";

import transformBefore1 from "@/assets/landing/transform-before-1.jpg";
import transformAfter1 from "@/assets/landing/transform-after-1.jpg";
import transformBefore2 from "@/assets/landing/transform-before-2.jpg";
import transformAfter2 from "@/assets/landing/transform-after-2.jpg";
import transformBefore3 from "@/assets/landing/transform-before-3.jpg";
import transformAfter3 from "@/assets/landing/transform-after-3.jpg";
import transformBefore4 from "@/assets/landing/transform-before-4.jpg";
import transformAfter4 from "@/assets/landing/transform-after-4.jpg";
import transformBefore5 from "@/assets/landing/transform-before-5.jpg";
import transformAfter5 from "@/assets/landing/transform-after-5.jpg";

const budgetRanges = [
  "Under $15,000",
  "$15,000 – $25,000",
  "$25,000 – $40,000",
  "$40,000 – $60,000",
  "$60,000+",
];

const projectTypes = [
  "Kitchen Remodel – Essential",
  "Kitchen Remodel – Premium",
  "Kitchen Remodel – Signature",
  "Not Sure Yet",
];

/* ─── Animated Section Wrapper ─── */
const AnimatedSection = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ─── Before / After Slider ─── */
const BeforeAfterSlider = ({ before, after, label }: { before: string; after: string; label?: string }) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  };

  return (
    <div className="relative group">
      {label && (
        <p className="text-foreground-muted text-sm mb-2 text-center">{label}</p>
      )}
      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] rounded-xl overflow-hidden cursor-col-resize select-none border border-gold/20"
        onMouseMove={(e) => e.buttons === 1 && handleMove(e.clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      >
        <img src={after} alt="After renovation" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <img src={before} alt="Before renovation" className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-gold z-10"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gold flex items-center justify-center shadow-lg">
            <span className="text-background font-bold text-xs">↔</span>
          </div>
        </div>
        <span className="absolute top-3 left-3 bg-background/80 text-foreground text-xs font-semibold px-2 py-1 rounded z-20">BEFORE</span>
        <span className="absolute top-3 right-3 bg-gold/90 text-background text-xs font-semibold px-2 py-1 rounded z-20">AFTER</span>
      </div>
    </div>
  );
};

/* ─── Package Card ─── */
const PackageCard = ({
  title, price, monthlyEstimate, features, image, beforeImg, afterImg, popular, onCTA,
}: {
  title: string; price: string; monthlyEstimate: string; features: string[]; image: string;
  beforeImg: string; afterImg: string; popular?: boolean; onCTA: () => void;
}) => (
  <div className={`card-premium rounded-2xl overflow-hidden flex flex-col ${popular ? "ring-2 ring-gold relative" : ""}`}>
    {popular && (
      <div className="absolute top-0 left-0 right-0 bg-gold text-background text-center text-xs font-bold py-1.5 tracking-widest uppercase z-10">
        Most Popular
      </div>
    )}
    <img src={image} alt={title} className="w-full h-48 object-cover" />
    <div className="p-6 flex flex-col flex-1">
      <h3 className="text-xl font-serif font-bold text-foreground mb-1">{title}</h3>
      <p className="text-gold text-2xl font-bold mb-1">{price}</p>
      <p className="text-foreground-muted text-sm mb-4">
        <CreditCard className="w-3.5 h-3.5 inline mr-1 text-gold" />
        From about {monthlyEstimate}/mo*
      </p>
      <ul className="space-y-2 mb-6 flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-foreground-muted text-sm">
            <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
            {f}
          </li>
        ))}
      </ul>
      <BeforeAfterSlider before={beforeImg} after={afterImg} />
      <Button variant="gold" size="lg" className="w-full mt-6" onClick={onCTA}>
        Check If I Qualify <ArrowRight className="w-4 h-4 ml-1" />
      </Button>
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════════════════
   MAIN PAGE — FINANCING-FIRST STRATEGY
   ═══════════════════════════════════════════════════════════════ */
const KitchenRemodel = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const formRef = useRef<HTMLDivElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [legalAccepted, setLegalAccepted] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [formData, setFormData] = useState({
    name: "", phone: "", email: "", city: "", projectType: "", budget: "", message: "",
  });

  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth" });
  const handleInput = (field: string, value: string) => setFormData((p) => ({ ...p, [field]: value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!legalAccepted) {
      toast({ title: "Agreement required", description: "Please accept the terms to continue.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);

    const msg = [
      formData.message || "No details provided.",
      formData.budget ? `Budget: ${formData.budget}` : null,
      formData.city ? `City: ${formData.city}` : null,
    ].filter(Boolean).join("\n");

    await saveLead({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.city,
      service_type: formData.projectType,
      message: msg,
      form_source: "Kitchen Remodel Landing Page",
    });

    try {
      const { error } = await supabase.functions.invoke("send-contact-form", {
        body: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.city,
          serviceType: formData.projectType,
          message: `${msg}\n\nSMS Consent: ${smsConsent ? "Yes" : "No"}`,
          formSource: "Kitchen Remodel Landing Page",
          legalAcceptanceTimestamp: new Date().toISOString(),
        },
      });
      if (error) throw error;
      navigate("/kitchen-remodel/thank-you");
    } catch {
      toast({
        title: "Unable to Submit",
        description: "Please try again or call (470) 833-8890.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* ── HERO — Financing-First ── */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroKitchen} alt="Luxury modern kitchen" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/70 to-background" />
        </div>
        <div className="relative z-10 container mx-auto px-4 py-32 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block text-gold text-sm font-semibold tracking-[0.25em] uppercase mb-6 border border-gold/40 px-4 py-1.5 rounded-full">
              Flexible Payment Options Available
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight mb-6">
              Remodel Your Kitchen<br />
              <span className="text-gold-gradient">Without Paying Everything Upfront</span>
            </h1>
            <p className="text-foreground-muted text-lg md:text-2xl max-w-3xl mx-auto mb-3 font-medium">
              Flexible Payment Options Available — Many Projects From About{" "}
              <span className="text-gold font-bold">$130–$390 Per Month</span>
            </p>
            <p className="text-foreground-muted text-base md:text-lg max-w-2xl mx-auto mb-2">
              Cabinets • Quartz Countertops • Full Kitchen Remodeling
            </p>
            <p className="text-foreground-muted/70 mb-10">
              Serving North Georgia and Western North Carolina.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="xl" onClick={scrollToForm} className="text-base">
                Check If I Qualify <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
              <Button variant="outline" size="xl" onClick={scrollToForm} className="text-base border-gold/50 text-foreground">
                Get Free Kitchen Estimate
              </Button>
            </div>
            <p className="text-foreground-muted/60 text-xs mt-6 max-w-lg mx-auto">
              Financing options may be available for qualified homeowners after consultation.
            </p>
            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-6 mt-10">
              {[
                { icon: Shield, text: "Licensed" },
                { icon: Lock, text: "Insured" },
                { icon: Star, text: "Professional Installation" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-foreground-muted/80 text-sm">
                  <Icon className="w-4 h-4 text-gold" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── THE PROBLEM ── */}
      <section className="py-20 bg-background-deep">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-destructive" />
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Why Many Homeowners<br />Delay Remodeling
            </h2>
            <p className="text-foreground-muted text-lg leading-relaxed mb-4">
              Most homeowners want a modern kitchen — but they put it off because they believe the entire cost must be paid upfront. The fear of draining savings, unpredictable expenses, and contractors changing prices keeps families stuck with outdated kitchens.
            </p>
            <p className="text-foreground-muted text-lg leading-relaxed">
              <span className="text-gold font-semibold">What if you didn't have to wait?</span> What if you could start your kitchen remodel today with manageable monthly payments?
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── THE SOLUTION ── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">The CasaLuma Way</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
                Upgrade Your Kitchen With<br />Flexible Payment Options
              </h2>
              <p className="text-foreground-muted text-lg leading-relaxed mb-6">
                CasaLuma helps homeowners explore financing options that can make remodeling projects affordable. Instead of paying everything at once, many qualified homeowners can spread the cost into predictable monthly payments.
              </p>
              <ul className="space-y-3">
                {[
                  "Many projects from about $130–$390/month",
                  "Fixed-price packages — no surprise add-ons",
                  "Professional crews, not random labor",
                  "One point of contact from start to finish",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-foreground-muted">
                    <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="text-foreground-muted/60 text-xs mt-4">
                *Monthly estimates are illustrative. Actual terms depend on credit approval and project scope.
              </p>
            </AnimatedSection>
            <AnimatedSection>
              <img src={contractorInstalling} alt="Contractor installing cabinets" className="rounded-2xl border border-gold/20 shadow-lg w-full" />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── REAL KITCHEN TRANSFORMATIONS ── */}
      <section className="py-20 bg-background-deep">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-14">
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">Proof of Quality</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">
              Real Kitchen Transformations
            </h2>
            <p className="text-foreground-muted text-lg mt-4 max-w-xl mx-auto">
              Every project features new cabinets, quartz countertops, and updated lighting.
            </p>
          </AnimatedSection>
          <div className="space-y-10 max-w-5xl mx-auto">
            {[
              { before: transformBefore1, after: transformAfter1, label: "Oak Cabinet Kitchen → White Shaker & Quartz" },
              { before: transformBefore2, after: transformAfter2, label: "Dark Wood Galley → Gray Cabinets & Subway Tile" },
              { before: transformBefore3, after: transformAfter3, label: "Cherry Cabinet Kitchen → Navy Blue & Quartz Island" },
              { before: transformBefore4, after: transformAfter4, label: "Outdated Melamine → Modern White & Herringbone" },
              { before: transformBefore5, after: transformAfter5, label: "Open-Concept Oak → Two-Tone Waterfall Island" },
            ].map(({ before, after, label }, i) => (
              <AnimatedSection key={i}>
                <p className="text-foreground text-sm font-semibold mb-3 text-center md:text-left">{label}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative rounded-xl overflow-hidden border border-gold/20 aspect-[4/3]">
                    <img src={before} alt={`Before - ${label}`} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-background/80 text-foreground text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">Before</span>
                  </div>
                  <div className="relative rounded-xl overflow-hidden border border-gold/30 aspect-[4/3]">
                    <img src={after} alt={`After - ${label}`} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-gold/90 text-background text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">After</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── KITCHEN PACKAGES ── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-14">
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">Fixed-Price Packages</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">
              Kitchen Remodel Packages
            </h2>
            <p className="text-foreground-muted text-lg mt-4 max-w-xl mx-auto">
              Flexible payment options may be available for each package.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedSection>
              <PackageCard
                title="Essential Kitchen Refresh"
                price="Starting at $18,900"
                monthlyEstimate="$130"
                features={[
                  "Shaker cabinets",
                  "Quartz countertop",
                  "Sink and faucet",
                  "Professional cabinet installation",
                  "Standard kitchen size",
                ]}
                image={transformAfter1}
                beforeImg={transformBefore1}
                afterImg={transformAfter1}
                onCTA={scrollToForm}
              />
            </AnimatedSection>
            <AnimatedSection>
              <PackageCard
                title="Premium Kitchen Upgrade"
                price="Starting at $28,900"
                monthlyEstimate="$250"
                features={[
                  "Premium shaker cabinets",
                  "Quartz countertops",
                  "Tile backsplash",
                  "Sink and faucet",
                  "Full professional installation",
                ]}
                image={premiumKitchen}
                beforeImg={transformBefore2}
                afterImg={transformAfter2}
                popular
                onCTA={scrollToForm}
              />
            </AnimatedSection>
            <AnimatedSection>
              <PackageCard
                title="Signature Kitchen Transformation"
                price="Starting at $39,900"
                monthlyEstimate="$390"
                features={[
                  "Custom cabinetry options",
                  "Premium quartz countertops",
                  "Backsplash",
                  "Kitchen island upgrade option",
                  "Lighting upgrade options",
                ]}
                image={luxuryKitchen}
                beforeImg={transformBefore3}
                afterImg={transformAfter3}
                onCTA={scrollToForm}
              />
            </AnimatedSection>
          </div>
          <p className="text-foreground-muted/50 text-xs text-center mt-6 max-w-lg mx-auto">
            *Monthly estimates are illustrative and based on sample financing terms. Actual monthly payments depend on credit approval, loan terms, and project scope.
          </p>
        </div>
      </section>

      {/* ── SCARCITY ── */}
      <section className="py-16 bg-background-deep">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-2xl mx-auto text-center card-premium rounded-2xl p-10">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-gold/10 flex items-center justify-center">
              <Clock className="w-7 h-7 text-gold" />
            </div>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Limited Project Availability
            </h2>
            <p className="text-foreground-muted text-lg leading-relaxed">
              To maintain quality, CasaLuma accepts only a limited number of kitchen remodeling projects each month. Check if your project qualifies today.
            </p>
            <Button variant="gold" size="lg" onClick={scrollToForm} className="mt-6">
              See If My Project Qualifies <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* ── SERVICE AREAS ── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-4xl mx-auto text-center">
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">Service Areas</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-10">
              Kitchen Remodeling Near You
            </h2>
            <ul className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {kitchenCities.map((city) => (
                <li key={city.slug}>
                  <Link
                    to={`/kitchen-remodel/${city.slug}`}
                    className="flex items-center justify-center gap-2 rounded-lg border border-gold/20 px-3 py-3 text-foreground hover:border-gold/50 hover:text-gold transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-gold shrink-0" />
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </section>

      {/* ── LEAD FORM ── */}
      <section ref={formRef} id="kitchen-form" className="py-20 bg-background-deep scroll-mt-20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">Get Started</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
              See If Your Project Qualifies
            </h2>
            <p className="text-foreground-muted text-lg max-w-xl mx-auto">
              Tell us about your kitchen and we'll help you explore your options — no obligation.
            </p>
          </AnimatedSection>

          <form onSubmit={handleSubmit} className="card-premium rounded-2xl p-6 sm:p-10 max-w-2xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-foreground text-sm font-medium">Full Name *</label>
                <Input required placeholder="John Smith" value={formData.name} onChange={(e) => handleInput("name", e.target.value)} className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-foreground text-sm font-medium">Phone *</label>
                <Input required type="tel" placeholder="(470) 000-0000" value={formData.phone} onChange={(e) => handleInput("phone", e.target.value)} className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-foreground text-sm font-medium">Email *</label>
                <Input required type="email" placeholder="john@example.com" value={formData.email} onChange={(e) => handleInput("email", e.target.value)} className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-foreground text-sm font-medium">City *</label>
                <Input required placeholder="Marietta, GA" value={formData.city} onChange={(e) => handleInput("city", e.target.value)} className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-foreground text-sm font-medium">Project Type</label>
                <Select value={formData.projectType} onValueChange={(v) => handleInput("projectType", v)}>
                  <SelectTrigger className="bg-background border-gold/20 focus:border-gold text-foreground">
                    <SelectValue placeholder="Select package…" />
                  </SelectTrigger>
                  <SelectContent className="bg-background-deep border-gold/20">
                    {projectTypes.map((t) => (
                      <SelectItem key={t} value={t} className="text-foreground hover:bg-gold/10">{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <label className="text-foreground text-sm font-medium">Estimated Budget</label>
                <Select value={formData.budget} onValueChange={(v) => handleInput("budget", v)}>
                  <SelectTrigger className="bg-background border-gold/20 focus:border-gold text-foreground">
                    <SelectValue placeholder="Select budget…" />
                  </SelectTrigger>
                  <SelectContent className="bg-background-deep border-gold/20">
                    {budgetRanges.map((b) => (
                      <SelectItem key={b} value={b} className="text-foreground hover:bg-gold/10">{b}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-foreground text-sm font-medium">Tell us about your project</label>
                <Textarea rows={4} placeholder="Describe your current kitchen and what you'd like to change…" value={formData.message} onChange={(e) => handleInput("message", e.target.value)} className="bg-background border-gold/20 focus:border-gold text-foreground placeholder:text-foreground-muted/50 resize-none" />
              </div>
              <div className="sm:col-span-2">
                <SmsConsentDisclaimer checked={smsConsent} onCheckedChange={setSmsConsent} variant="dark" />
              </div>
            </div>

            {/* Legal */}
            <div className="flex items-start gap-3 mt-6">
              <Checkbox
                id="legal"
                checked={legalAccepted}
                onCheckedChange={(c) => setLegalAccepted(c === true)}
                className="mt-1 border-gold/50 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                required
              />
              <label htmlFor="legal" className="text-sm text-foreground-muted leading-relaxed cursor-pointer">
                I have read and agree to the CasaLuma{" "}
                <a href="/legal/terms-privacy" target="_blank" className="underline hover:text-gold">Terms of Service, Privacy Policy, and Cookies Policy</a>.
              </label>
            </div>

            <Button type="submit" variant="gold" size="xl" className="w-full mt-8 tracking-widest" disabled={isSubmitting}>
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin rounded-full h-4 w-4 border-2 border-background border-t-transparent" />
                  Sending…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Check My Project
                  <ArrowRight className="w-5 h-5" />
                </span>
              )}
            </Button>

            <p className="text-foreground-muted/50 text-xs text-center mt-4">
              Financing options may be available for qualified homeowners after consultation and project approval.
            </p>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default KitchenRemodel;
