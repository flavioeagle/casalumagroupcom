import { useState, useRef, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { saveLead } from "@/lib/saveLead";
import { supabase } from "@/integrations/supabase/client";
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
  Clock,
  Users,
  DollarSign,
  Handshake,
  Calculator,
} from "lucide-react";

import heroKitchen from "@/assets/financing/hero-kitchen.jpg";
import contractorWork from "@/assets/financing/contractor-work.jpg";
import remodelBenefit from "@/assets/financing/remodel-benefit.jpg";
import projectKitchen from "@/assets/financing/project-kitchen.jpg";
import projectBathroom from "@/assets/financing/project-bathroom.jpg";
import projectHome from "@/assets/financing/project-home.jpg";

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

/* ── data ──────────────────────────────────────────────── */
const services = [
  { icon: ChefHat, label: "Kitchen Remodeling" },
  { icon: Bath, label: "Bathroom Remodeling" },
  { icon: LayoutGrid, label: "Cabinet Installation" },
  { icon: Layers, label: "Countertops" },
  { icon: Sparkles, label: "Flooring" },
  { icon: Home, label: "Whole Home Renovations" },
];

const projectCards = [
  { img: projectKitchen, title: "Luxury Kitchen Remodel", cost: 25000, monthly: 285 },
  { img: projectBathroom, title: "Modern Bathroom Remodel", cost: 15000, monthly: 165 },
  { img: projectHome, title: "Full Home Renovation", cost: 40000, monthly: 455 },
];

/* ── calculator helper ─────────────────────────────────── */
function calcMonthly(principal: number, annualRate: number, years: number) {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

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

  /* calculator */
  const [calcCost, setCalcCost] = useState(25000);
  const [calcTerm, setCalcTerm] = useState(7);
  const [calcApr, setCalcApr] = useState(11);

  const monthlyPayment = useMemo(() => calcMonthly(calcCost, calcApr, calcTerm), [calcCost, calcApr, calcTerm]);

  const submitHomeowner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hw.name || !hw.email || !hw.phone) return;
    setHwLoading(true);
    const message = [
      hw.budget ? `Estimated Budget: ${hw.budget}` : null,
      hw.zip ? `Zip Code: ${hw.zip}` : null,
    ].filter(Boolean).join("\n");
    await saveLead({
      name: hw.name, email: hw.email, phone: hw.phone,
      address: hw.zip, service_type: hw.projectType || "Not specified",
      message: message || undefined,
      form_source: "Financing Network – Homeowner",
    });
    try {
      await supabase.functions.invoke("send-contact-form", {
        body: {
          name: hw.name, email: hw.email, phone: hw.phone,
          address: hw.zip || undefined,
          serviceType: hw.projectType || "Not specified",
          message: message || "No additional details provided.",
          formSource: "New Homeowner Lead – CasaLuma Financing",
        },
      });
    } catch (err) { console.error("Email send error:", err); }
    setHwLoading(false);
    setHwDone(true);
    toast({ title: "Thank you!", description: "Your request has been received. Our team will contact you shortly." });
  };

  const submitContractor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ct.name || !ct.email || !ct.phone) return;
    setCtLoading(true);
    const message = [
      ct.company ? `Company: ${ct.company}` : null,
      ct.services ? `Services: ${ct.services}` : null,
      ct.experience ? `Experience: ${ct.experience}` : null,
    ].filter(Boolean).join("\n");
    await saveLead({
      name: ct.name, email: ct.email, phone: ct.phone,
      service_type: ct.services || "Contractor Application",
      message,
      form_source: "Financing Network – Contractor",
    });
    try {
      await supabase.functions.invoke("send-contact-form", {
        body: {
          name: ct.name, email: ct.email, phone: ct.phone,
          serviceType: ct.services || "Contractor Application",
          message: message || "No additional details provided.",
          formSource: "New Contractor Partner Request – CasaLuma",
        },
      });
    } catch (err) { console.error("Email send error:", err); }
    setCtLoading(false);
    setCtDone(true);
    toast({ title: "Thank you!", description: "Your application has been received. Our team will contact you shortly." });
  };

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-white text-[#0B1F3A] font-sans">
      {/* ── FIXED ANNOUNCEMENT BAR ───────────────────── */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-[#0B1F3A] border-b border-[#D4AF37]/30">
        <div className="container mx-auto px-4 flex items-center justify-between h-11">
          <span className="text-white/90 text-xs sm:text-sm font-medium">
            Kitchen Remodel from <span className="text-[#D4AF37] font-bold">$189/month</span>
          </span>
          <button
            onClick={() => scrollTo("calculator")}
            className="text-[#D4AF37] text-xs sm:text-sm font-semibold hover:text-[#c9a22e] transition-colors flex items-center gap-1"
          >
            Check Your Payment <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* ── HERO ──────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden pt-11">
        <div className="absolute inset-0">
          <img src={heroKitchen} alt="Modern remodeled kitchen" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/90 via-[#0B1F3A]/70 to-[#0B1F3A]/40" />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-20">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Remodel Your Home Now. Pay Over Time.
            </h1>
            <p className="text-lg md:text-xl text-white/85 mb-8 leading-relaxed">
              Flexible financing solutions for kitchen, bathroom, and home remodeling projects through the CasaLuma Partner Network.
            </p>

            <div className="flex flex-wrap gap-6 text-white/90 text-sm mb-10">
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

            <div className="flex flex-col sm:flex-row gap-4">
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
          </motion.div>
        </div>
      </section>

      {/* ── EXAMPLE PROJECT PAYMENTS ──────────────────── */}
      <Section className="py-20 md:py-28 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            See What Your Remodel Could Cost Per Month
          </motion.h2>
          <motion.div variants={fadeUp} className="w-20 h-1 bg-[#D4AF37] mx-auto mb-14 rounded-full" />

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {projectCards.map((p) => (
              <motion.div key={p.title} variants={fadeUp} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100 group">
                <div className="h-52 overflow-hidden">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-lg font-bold mb-2">{p.title}</h3>
                  <p className="text-gray-500 text-sm mb-3">Project Cost: ${p.cost.toLocaleString()}</p>
                  <div className="text-3xl font-bold text-[#D4AF37]">${p.monthly}</div>
                  <p className="text-gray-500 text-xs mt-1">/ month</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── PAYMENT CALCULATOR ────────────────────────── */}
      <Section id="calculator" className="py-20 md:py-28">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div variants={fadeUp} className="text-center mb-10">
            <div className="w-16 h-16 rounded-full bg-[#0B1F3A] flex items-center justify-center mx-auto mb-5">
              <Calculator className="w-7 h-7 text-[#D4AF37]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Estimate Your Monthly Remodeling Payment
            </h2>
            <p className="text-gray-600">Use this calculator to estimate your monthly payment for your remodeling project.</p>
          </motion.div>

          <motion.div variants={fadeUp} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            {/* Project Cost */}
            <div className="mb-8">
              <div className="flex justify-between mb-3">
                <label className="font-semibold text-sm">Project Cost</label>
                <span className="font-bold text-[#D4AF37]">${calcCost.toLocaleString()}</span>
              </div>
              <Slider
                value={[calcCost]}
                onValueChange={([v]) => setCalcCost(v)}
                min={5000} max={100000} step={1000}
                className="[&_[role=slider]]:bg-[#D4AF37] [&_[role=slider]]:border-[#D4AF37] [&_span:first-child_span]:bg-[#D4AF37]"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>$5,000</span><span>$100,000</span>
              </div>
            </div>

            {/* Loan Term */}
            <div className="mb-8">
              <label className="font-semibold text-sm block mb-3">Loan Term</label>
              <div className="grid grid-cols-4 gap-2">
                {[5, 7, 10, 12].map((y) => (
                  <button
                    key={y}
                    onClick={() => setCalcTerm(y)}
                    className={`py-3 rounded-lg text-sm font-semibold transition-all ${
                      calcTerm === y
                        ? "bg-[#0B1F3A] text-white shadow"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {y} years
                  </button>
                ))}
              </div>
            </div>

            {/* APR */}
            <div className="mb-8">
              <div className="flex justify-between mb-3">
                <label className="font-semibold text-sm">APR</label>
                <span className="font-bold text-[#D4AF37]">{calcApr}%</span>
              </div>
              <Slider
                value={[calcApr]}
                onValueChange={([v]) => setCalcApr(v)}
                min={7} max={18} step={0.5}
                className="[&_[role=slider]]:bg-[#D4AF37] [&_[role=slider]]:border-[#D4AF37] [&_span:first-child_span]:bg-[#D4AF37]"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>7%</span><span>18%</span>
              </div>
            </div>

            {/* Result */}
            <div className="bg-[#0B1F3A] rounded-xl p-6 text-center mb-6">
              <p className="text-white/70 text-sm mb-1">Estimated Monthly Payment</p>
              <div className="text-4xl font-bold text-[#D4AF37]">${Math.round(monthlyPayment).toLocaleString()}</div>
              <p className="text-white/50 text-xs mt-1">per month</p>
            </div>

            <p className="text-gray-400 text-xs text-center mb-6">
              This is a payment estimate. Final financing terms depend on credit approval.
            </p>

            <Link to="/financing/agreement">
              <Button className="w-full bg-[#D4AF37] hover:bg-[#c9a22e] text-[#0B1F3A] font-bold h-14 rounded-lg uppercase tracking-wide text-base">
                Apply for Financing <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* ── HOW IT WORKS ──────────────────────────────── */}
      <Section className="py-20 md:py-28 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            How Remodeling Financing Works
          </motion.h2>
          <motion.div variants={fadeUp} className="w-20 h-1 bg-[#D4AF37] mx-auto mb-14 rounded-full" />

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: ClipboardList, step: "Step 1", title: "Get Your Project Estimate", desc: "Connect with a remodeling contractor and receive a project estimate." },
              { icon: CreditCard, step: "Step 2", title: "Check Financing Options", desc: "Check financing options in minutes with flexible payment plans." },
              { icon: Hammer, step: "Step 3", title: "Start Your Remodeling Project", desc: "Once approved, your remodeling project can begin." },
            ].map((s) => (
              <motion.div key={s.step} variants={fadeUp} className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-xl transition-shadow border border-gray-100 group">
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
              <motion.div key={s.label} variants={fadeUp} className="bg-white border border-gray-200 rounded-2xl p-6 text-center hover:border-[#D4AF37] hover:shadow-lg transition-all cursor-default group">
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
              <img src={remodelBenefit} alt="Beautiful remodel" className="w-full h-[400px] object-cover" loading="lazy" />
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ── CONTRACTOR NETWORK ────────────────────────── */}
      <Section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div variants={fadeUp} className="order-2 lg:order-1 rounded-2xl overflow-hidden shadow-xl">
              <img src={contractorWork} alt="Contractor working" className="w-full h-[400px] object-cover" loading="lazy" />
            </motion.div>
            <motion.div variants={fadeUp} className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                CasaLuma Contractor Network
              </h2>
              <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                CasaLuma collaborates with independent remodeling contractors to deliver high-quality renovation projects while offering homeowners flexible financing solutions.
              </p>
              <Button
                asChild
                className="bg-[#D4AF37] hover:bg-[#c9a22e] text-[#0B1F3A] font-bold h-12 px-8 rounded-lg uppercase tracking-wide mt-4"
              >
                <a href="https://dayhand.app" target="_blank" rel="noopener">
                  Join the Contractor Network <ArrowRight className="ml-2 w-4 h-4" />
                </a>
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
              asChild
              className="bg-[#D4AF37] hover:bg-[#c9a22e] text-[#0B1F3A] font-bold h-14 px-10 rounded-lg uppercase tracking-wide text-base"
            >
              <a href="https://dayhand.app" target="_blank" rel="noopener">
                Join the Contractor Program
              </a>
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
                  <select value={hw.projectType} onChange={(e) => setHw({ ...hw, projectType: e.target.value })} className="w-full h-12 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm text-[#0B1F3A]">
                    <option value="">Project Type</option>
                    <option>Kitchen Remodeling</option>
                    <option>Bathroom Remodeling</option>
                    <option>Full Home Remodel</option>
                  </select>
                  <select value={hw.budget} onChange={(e) => setHw({ ...hw, budget: e.target.value })} className="w-full h-12 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm text-[#0B1F3A]">
                    <option value="">Estimated Budget</option>
                    <option>$10,000 – $20,000</option>
                    <option>$20,000 – $40,000</option>
                    <option>$40,000+</option>
                  </select>
                  <Button type="submit" disabled={hwLoading} className="w-full bg-[#D4AF37] hover:bg-[#c9a22e] text-[#0B1F3A] font-bold h-14 rounded-lg uppercase tracking-wide text-base">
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
                  <select value={ct.services} onChange={(e) => setCt({ ...ct, services: e.target.value })} className="w-full h-12 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm text-[#0B1F3A]">
                    <option value="">Services Offered</option>
                    <option>Kitchen Remodeling</option>
                    <option>Bathroom Remodeling</option>
                    <option>Cabinets</option>
                    <option>Flooring</option>
                    <option>Remodeling</option>
                  </select>
                  <select value={ct.experience} onChange={(e) => setCt({ ...ct, experience: e.target.value })} className="w-full h-12 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm text-[#0B1F3A]">
                    <option value="">Years of Experience</option>
                    <option>1–3 years</option>
                    <option>3–5 years</option>
                    <option>5–10 years</option>
                    <option>10+ years</option>
                  </select>
                  <Button type="submit" disabled={ctLoading} className="w-full bg-[#D4AF37] hover:bg-[#c9a22e] text-[#0B1F3A] font-bold h-14 rounded-lg uppercase tracking-wide text-base">
                    {ctLoading ? "Submitting…" : "Apply to Become a Contractor Partner"}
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
            <Link to="/financing/agreement">
              <Button className="bg-[#D4AF37] hover:bg-[#c9a22e] text-[#0B1F3A] font-bold h-14 px-10 rounded-lg uppercase tracking-wide text-base">
                Apply for Financing
              </Button>
            </Link>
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
              <Link to="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
              <button onClick={() => scrollTo("calculator")} className="hover:text-[#D4AF37] transition-colors">Financing</button>
              <button onClick={() => { setActiveForm("contractor"); scrollTo("lead-forms"); }} className="hover:text-[#D4AF37] transition-colors">Contractor Program</button>
              <Link to="/our-services" className="hover:text-[#D4AF37] transition-colors">Remodeling Services</Link>
              <Link to="/quote" className="hover:text-[#D4AF37] transition-colors">Contact</Link>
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
