import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { saveLead } from "@/lib/saveLead";
import {
  ClipboardList,
  CreditCard,
  Hammer,
  ChefHat,
  Bath,
  LayoutGrid,
  Layers,
  Home,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Shield,
  Clock,
  Users,
  DollarSign,
  TrendingUp,
  Handshake,
  Building2,
} from "lucide-react";

import heroKitchen from "@/assets/financing/hero-kitchen.jpg";
import contractorWork from "@/assets/financing/contractor-work.jpg";
import remodelBenefit from "@/assets/financing/remodel-benefit.jpg";

/* ── animation helpers ─────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};
const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

function Section({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ── services data ─────────────────────────────────────── */
const services = [
  { icon: ChefHat, label: "Kitchen Remodeling" },
  { icon: Bath, label: "Bathroom Remodeling" },
  { icon: LayoutGrid, label: "Cabinet Installation" },
  { icon: Layers, label: "Countertops" },
  { icon: Sparkles, label: "Flooring" },
  { icon: Home, label: "Whole Home Renovations" },
];

/* ── page ──────────────────────────────────────────────── */
const FinancingNetwork = () => {
  const { toast } = useToast();
  const [activeForm, setActiveForm] = useState<"homeowner" | "contractor">("homeowner");

  /* homeowner form */
  const [hw, setHw] = useState({ name: "", email: "", phone: "", zip: "", projectType: "", budget: "" });
  const [hwLoading, setHwLoading] = useState(false);
  const [hwDone, setHwDone] = useState(false);

  /* contractor form */
  const [ct, setCt] = useState({ company: "", name: "", phone: "", email: "", services: "", experience: "" });
  const [ctLoading, setCtLoading] = useState(false);
  const [ctDone, setCtDone] = useState(false);

  const submitHomeowner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hw.name || !hw.email || !hw.phone) return;
    setHwLoading(true);
    await saveLead({
      name: hw.name,
      email: hw.email,
      phone: hw.phone,
      address: hw.zip,
      service_type: hw.projectType,
      message: `Budget: ${hw.budget}`,
      form_source: "Financing Network – Homeowner",
    });
    setHwLoading(false);
    setHwDone(true);
    toast({ title: "Request received!", description: "Our team will contact you shortly." });
  };

  const submitContractor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ct.name || !ct.email || !ct.phone) return;
    setCtLoading(true);
    await saveLead({
      name: ct.name,
      email: ct.email,
      phone: ct.phone,
      service_type: ct.services,
      message: `Company: ${ct.company} | Experience: ${ct.experience}`,
      form_source: "Financing Network – Contractor",
    });
    setCtLoading(false);
    setCtDone(true);
    toast({ title: "Application received!", description: "We'll reach out soon." });
  };

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-white text-[#0B1F3A] font-sans">
      {/* ── HERO ──────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroKitchen} alt="Modern remodeled kitchen" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/90 via-[#0B1F3A]/70 to-[#0B1F3A]/40" />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-20">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Remodel Your Home Without Paying Everything Upfront
            </h1>
            <p className="text-lg md:text-xl text-white/85 mb-8 leading-relaxed">
              Flexible financing solutions for kitchen, bathroom, and home remodeling projects through the CasaLuma Partner Network.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button
                onClick={() => scrollTo("lead-forms")}
                className="bg-[#D4AF37] hover:bg-[#c9a22e] text-[#0B1F3A] font-bold text-base h-14 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all uppercase tracking-wide"
              >
                Check Financing Options
              </Button>
              <Button
                variant="outline"
                onClick={() => { setActiveForm("contractor"); scrollTo("lead-forms"); }}
                className="border-2 border-white/70 text-white hover:bg-white/10 font-semibold text-base h-14 px-8 rounded-lg uppercase tracking-wide"
              >
                Become a Contractor Partner
              </Button>
            </div>

            {/* trust indicators */}
            <div className="flex flex-wrap gap-6 text-white/90 text-sm">
              {[
                { icon: DollarSign, text: "Financing up to $100,000" },
                { icon: Clock, text: "Fast approvals in minutes" },
                { icon: Users, text: "Trusted contractor network" },
              ].map((t) => (
                <div key={t.text} className="flex items-center gap-2">
                  <t.icon className="w-5 h-5 text-[#D4AF37]" />
                  <span>{t.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────── */}
      <Section className="py-20 md:py-28 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            How Remodeling Financing Works
          </motion.h2>
          <motion.div variants={fadeUp} className="w-20 h-1 bg-[#D4AF37] mx-auto mb-14 rounded-full" />

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: ClipboardList, step: "Step 1", title: "Request a Project Estimate", desc: "Connect with a remodeling contractor and receive a project estimate." },
              { icon: CreditCard, step: "Step 2", title: "Apply for Financing", desc: "Check financing options in minutes with flexible payment plans." },
              { icon: Hammer, step: "Step 3", title: "Start Your Remodel", desc: "Once approved, your remodeling project can begin." },
            ].map((s) => (
              <motion.div
                key={s.step}
                variants={fadeUp}
                className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-xl transition-shadow border border-gray-100 group"
              >
                <div className="w-16 h-16 rounded-full bg-[#0B1F3A] flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                  <s.icon className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-2 block">{s.step}</span>
                <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── SERVICES WE FINANCE ───────────────────────── */}
      <Section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Projects Eligible for Financing
          </motion.h2>
          <motion.div variants={fadeUp} className="w-20 h-1 bg-[#D4AF37] mx-auto mb-14 rounded-full" />

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {services.map((s) => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                className="bg-white border border-gray-200 rounded-2xl p-6 text-center hover:border-[#D4AF37] hover:shadow-lg transition-all cursor-default group"
              >
                <div className="w-14 h-14 rounded-xl bg-[#0B1F3A]/5 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#D4AF37]/10 transition-colors">
                  <s.icon className="w-7 h-7 text-[#0B1F3A] group-hover:text-[#D4AF37] transition-colors" />
                </div>
                <h3 className="font-semibold text-sm md:text-base">{s.label}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── FINANCING BENEFITS ────────────────────────── */}
      <Section className="py-20 md:py-28 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div variants={fadeUp}>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Affordable Monthly Payments
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Many homeowners finance their remodeling projects through flexible payment plans instead of paying the full project cost upfront.
              </p>
              <div className="space-y-4">
                {[
                  "Financing up to $100,000",
                  "Fast approval process",
                  "Flexible repayment options",
                  "Competitive financing solutions",
                ].map((b) => (
                  <div key={b} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{b}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div variants={fadeUp} className="rounded-2xl overflow-hidden shadow-xl">
              <img src={remodelBenefit} alt="Beautiful bathroom remodel" className="w-full h-[400px] object-cover" loading="lazy" />
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ── CONTRACTOR NETWORK ────────────────────────── */}
      <Section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div variants={fadeUp} className="order-2 lg:order-1 rounded-2xl overflow-hidden shadow-xl">
              <img src={contractorWork} alt="Contractor installing cabinets" className="w-full h-[400px] object-cover" loading="lazy" />
            </motion.div>
            <motion.div variants={fadeUp} className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Powered by the CasaLuma Contractor Network
              </h2>
              <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                CasaLuma collaborates with experienced independent remodeling contractors to deliver high-quality renovation projects.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Homeowners gain access to qualified professionals while contractors benefit from financing solutions that help close more deals.
              </p>
              <Button
                onClick={() => scrollTo("lead-forms")}
                className="bg-[#D4AF37] hover:bg-[#c9a22e] text-[#0B1F3A] font-bold h-12 px-8 rounded-lg uppercase tracking-wide"
              >
                Find a Contractor Near You <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ── CONTRACTOR PARTNER PROGRAM ────────────────── */}
      <Section className="py-20 md:py-28 bg-[#0B1F3A] text-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <motion.div variants={fadeUp} className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-6">
            <Handshake className="w-8 h-8 text-[#D4AF37]" />
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Partner With CasaLuma
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/80 text-lg mb-10 leading-relaxed">
            Join the CasaLuma Contractor Network and offer financing solutions that help your clients move forward with remodeling projects.
          </motion.p>

          <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-4 mb-10 text-left max-w-lg mx-auto">
            {[
              "Offer financing to your clients",
              "Increase project approvals",
              "Collaborate on remodeling projects",
              "Grow your remodeling business",
            ].map((b) => (
              <div key={b} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <span className="text-white/90 font-medium text-sm">{b}</span>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp}>
            <Button
              onClick={() => { setActiveForm("contractor"); scrollTo("lead-forms"); }}
              className="bg-[#D4AF37] hover:bg-[#c9a22e] text-[#0B1F3A] font-bold h-14 px-10 rounded-lg uppercase tracking-wide text-base"
            >
              Join the Contractor Program
            </Button>
          </motion.div>
        </div>
      </Section>

      {/* ── LEAD FORMS ────────────────────────────────── */}
      <Section id="lead-forms" className="py-20 md:py-28 bg-gray-50">
        <div className="container mx-auto px-4 max-w-xl">
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Get Started Today
          </motion.h2>
          <motion.div variants={fadeUp} className="w-20 h-1 bg-[#D4AF37] mx-auto mb-8 rounded-full" />

          {/* tab toggle */}
          <motion.div variants={fadeUp} className="flex rounded-xl bg-white border border-gray-200 p-1 mb-8">
            {(["homeowner", "contractor"] as const).map((t) => (
              <button
                key={t}
                onClick={() => { setActiveForm(t); setHwDone(false); setCtDone(false); }}
                className={`flex-1 py-3 rounded-lg text-sm font-semibold uppercase tracking-wide transition-all ${
                  activeForm === t ? "bg-[#0B1F3A] text-white shadow" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {t === "homeowner" ? "Homeowner" : "Contractor"}
              </button>
            ))}
          </motion.div>

          {/* homeowner form */}
          {activeForm === "homeowner" && (
            <motion.div variants={fadeUp}>
              {hwDone ? (
                <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
                  <CheckCircle2 className="w-14 h-14 text-[#D4AF37] mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Thank You!</h3>
                  <p className="text-gray-600">Our team will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={submitHomeowner} className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 space-y-5">
                  <Input placeholder="Full Name *" required value={hw.name} onChange={(e) => setHw({ ...hw, name: e.target.value })} className="h-12 bg-gray-50 border-gray-200 text-[#0B1F3A] rounded-lg" />
                  <Input placeholder="Email *" type="email" required value={hw.email} onChange={(e) => setHw({ ...hw, email: e.target.value })} className="h-12 bg-gray-50 border-gray-200 text-[#0B1F3A] rounded-lg" />
                  <Input placeholder="Phone *" type="tel" required value={hw.phone} onChange={(e) => setHw({ ...hw, phone: e.target.value })} className="h-12 bg-gray-50 border-gray-200 text-[#0B1F3A] rounded-lg" />
                  <Input placeholder="Zip Code" value={hw.zip} onChange={(e) => setHw({ ...hw, zip: e.target.value })} className="h-12 bg-gray-50 border-gray-200 text-[#0B1F3A] rounded-lg" />
                  <select
                    value={hw.projectType}
                    onChange={(e) => setHw({ ...hw, projectType: e.target.value })}
                    className="w-full h-12 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm text-[#0B1F3A]"
                  >
                    <option value="">Project Type</option>
                    <option>Kitchen Remodeling</option>
                    <option>Bathroom Remodeling</option>
                    <option>Full Home Remodel</option>
                  </select>
                  <select
                    value={hw.budget}
                    onChange={(e) => setHw({ ...hw, budget: e.target.value })}
                    className="w-full h-12 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm text-[#0B1F3A]"
                  >
                    <option value="">Estimated Budget</option>
                    <option>$10,000 – $20,000</option>
                    <option>$20,000 – $40,000</option>
                    <option>$40,000+</option>
                  </select>
                  <Button
                    type="submit"
                    disabled={hwLoading}
                    className="w-full bg-[#D4AF37] hover:bg-[#c9a22e] text-[#0B1F3A] font-bold h-14 rounded-lg uppercase tracking-wide text-base"
                  >
                    {hwLoading ? "Submitting…" : "Check Financing Options"}
                  </Button>
                </form>
              )}
            </motion.div>
          )}

          {/* contractor form */}
          {activeForm === "contractor" && (
            <motion.div variants={fadeUp}>
              {ctDone ? (
                <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
                  <CheckCircle2 className="w-14 h-14 text-[#D4AF37] mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Application Received!</h3>
                  <p className="text-gray-600">We'll reach out to you soon.</p>
                </div>
              ) : (
                <form onSubmit={submitContractor} className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 space-y-5">
                  <Input placeholder="Company Name" value={ct.company} onChange={(e) => setCt({ ...ct, company: e.target.value })} className="h-12 bg-gray-50 border-gray-200 text-[#0B1F3A] rounded-lg" />
                  <Input placeholder="Full Name *" required value={ct.name} onChange={(e) => setCt({ ...ct, name: e.target.value })} className="h-12 bg-gray-50 border-gray-200 text-[#0B1F3A] rounded-lg" />
                  <Input placeholder="Phone *" type="tel" required value={ct.phone} onChange={(e) => setCt({ ...ct, phone: e.target.value })} className="h-12 bg-gray-50 border-gray-200 text-[#0B1F3A] rounded-lg" />
                  <Input placeholder="Email *" type="email" required value={ct.email} onChange={(e) => setCt({ ...ct, email: e.target.value })} className="h-12 bg-gray-50 border-gray-200 text-[#0B1F3A] rounded-lg" />
                  <Input placeholder="Services Offered" value={ct.services} onChange={(e) => setCt({ ...ct, services: e.target.value })} className="h-12 bg-gray-50 border-gray-200 text-[#0B1F3A] rounded-lg" />
                  <select
                    value={ct.experience}
                    onChange={(e) => setCt({ ...ct, experience: e.target.value })}
                    className="w-full h-12 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm text-[#0B1F3A]"
                  >
                    <option value="">Years of Experience</option>
                    <option>1–3 years</option>
                    <option>3–5 years</option>
                    <option>5–10 years</option>
                    <option>10+ years</option>
                  </select>
                  <Button
                    type="submit"
                    disabled={ctLoading}
                    className="w-full bg-[#D4AF37] hover:bg-[#c9a22e] text-[#0B1F3A] font-bold h-14 rounded-lg uppercase tracking-wide text-base"
                  >
                    {ctLoading ? "Submitting…" : "Join the Contractor Program"}
                  </Button>
                </form>
              )}
            </motion.div>
          )}
        </div>
      </Section>

      {/* ── FINAL CTA ─────────────────────────────────── */}
      <Section className="py-20 md:py-28 bg-[#0B1F3A]">
        <div className="container mx-auto px-4 text-center">
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-white mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
            Ready to Start Your Remodeling Project?
          </motion.h2>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => scrollTo("lead-forms")}
              className="bg-[#D4AF37] hover:bg-[#c9a22e] text-[#0B1F3A] font-bold h-14 px-10 rounded-lg uppercase tracking-wide text-base"
            >
              Apply for Financing
            </Button>
            <Button
              variant="outline"
              onClick={() => scrollTo("lead-forms")}
              className="border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10 font-bold h-14 px-10 rounded-lg uppercase tracking-wide text-base"
            >
              Request Project Estimate
            </Button>
          </motion.div>
        </div>
      </Section>

      {/* ── FOOTER ─────────────────────────────────────── */}
      <footer className="bg-[#0A0F18] text-white/70 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                CasaLuma Financing Network
              </h3>
              <p className="text-sm">Flexible financing solutions for home remodeling.</p>
            </div>
            <div className="flex flex-wrap gap-6 md:justify-end text-sm">
              <button onClick={() => scrollTo("lead-forms")} className="hover:text-[#D4AF37] transition-colors">Financing</button>
              <button onClick={() => { setActiveForm("contractor"); scrollTo("lead-forms"); }} className="hover:text-[#D4AF37] transition-colors">Contractor Program</button>
              <a href="/services" className="hover:text-[#D4AF37] transition-colors">Remodeling Services</a>
              <a href="/quote" className="hover:text-[#D4AF37] transition-colors">Contact</a>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-6 text-center text-xs text-white/40">
            © {new Date().getFullYear()} CasaLuma Financing Network. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FinancingNetwork;
