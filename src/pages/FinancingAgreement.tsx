import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { saveLead } from "@/lib/saveLead";
import { ArrowRight, FileText, ShieldCheck } from "lucide-react";

const AGREEMENT_TEXT = `Client acknowledges that the financing obtained for this project is specifically intended for the remodeling services provided by CasaLuma or its contractor partners.

Upon approval and receipt of financing funds, the client agrees to allocate those funds exclusively toward the remodeling project described in the estimate provided by CasaLuma or its contractor partners.

The client agrees not to redirect financing funds to other contractors without written consent from CasaLuma.

If financing is approved but the client chooses not to proceed with the remodeling project through CasaLuma or its contractor network, the client agrees to pay a cancellation fee.

The cancellation fee will be the greater of:

• $1,500
  or
• 10% of the approved project amount.

This fee compensates for project planning, contractor scheduling, administrative costs, and financing preparation.`;

const FinancingAgreement = () => {
  const { toast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSigned, setHasSigned] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    budget: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  /* ── signature canvas ─────────────────────────────── */
  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if ("touches" in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#0B1F3A";
    ctx.lineTo(x, y);
    ctx.stroke();
    setHasSigned(true);
  };

  const stopDraw = () => setIsDrawing(false);

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
    setHasSigned(false);
  };

  const canSubmit = form.name && form.email && form.phone && form.address && form.budget && agreed && hasSigned;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    await saveLead({
      name: form.name,
      email: form.email,
      phone: form.phone,
      address: form.address,
      service_type: "Financing Agreement",
      message: `Budget: ${form.budget} | Agreement signed digitally`,
      form_source: "Financing Agreement",
    });
    setLoading(false);
    setDone(true);
    toast({ title: "Agreement submitted!", description: "You can now proceed to the financing application." });
  };

  if (done) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center"
        >
          <ShieldCheck className="w-16 h-16 text-[#D4AF37] mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-[#0B1F3A] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Agreement Submitted
          </h1>
          <p className="text-gray-600 mb-8">
            Your project financing agreement has been received. Click below to continue to the financing application.
          </p>
          <a
            href="https://www.acornfinance.com/pre-qualify/?d=98Y1R&utm_medium=web_pre_qual_link_copy"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              if (typeof window !== "undefined" && (window as any).gtag) {
                (window as any).gtag("event", "FinancingApplicationStarted");
              }
            }}
          >
            <Button className="bg-[#D4AF37] hover:bg-[#c9a22e] text-[#0B1F3A] font-bold h-14 px-10 rounded-lg uppercase tracking-wide text-base w-full">
              Continue to Secure Financing Application <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </a>
          <p className="text-xs text-gray-400 mt-3 text-center leading-relaxed">
            You will now be redirected to our financing partner to check available loan options. This process does not impact your credit score.
          </p>
          <Link to="/financing" className="block mt-4 text-sm text-gray-500 hover:text-[#D4AF37] transition-colors">
            ← Back to Financing
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-[#0B1F3A] font-sans">
      {/* Header */}
      <div className="bg-[#0B1F3A] py-6">
        <div className="container mx-auto px-4">
          <Link to="/financing" className="text-[#D4AF37] text-sm hover:underline">← Back to Financing</Link>
          <h1 className="text-3xl md:text-4xl font-bold text-white mt-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Project Financing Agreement
          </h1>
          <p className="text-white/70 mt-2">
            Before applying for financing, please review and agree to the project commitment terms.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-2xl">
        {/* Agreement Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-gray-200 shadow-md mb-8"
        >
          <div className="flex items-center gap-3 p-6 border-b border-gray-100">
            <FileText className="w-5 h-5 text-[#D4AF37]" />
            <h2 className="font-bold text-lg">Project Financing Agreement</h2>
          </div>
          <div className="p-6 max-h-72 overflow-y-auto">
            <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed font-sans">
              {AGREEMENT_TEXT}
            </pre>
          </div>
        </motion.div>

        {/* Signature Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 space-y-5"
        >
          <h2 className="text-xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Signature & Contact Information
          </h2>

          <Input placeholder="Full Name *" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-12 bg-gray-50 border-gray-200 text-[#0B1F3A] rounded-lg" />
          <Input placeholder="Email *" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-12 bg-gray-50 border-gray-200 text-[#0B1F3A] rounded-lg" />
          <Input placeholder="Phone *" type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="h-12 bg-gray-50 border-gray-200 text-[#0B1F3A] rounded-lg" />
          <Input placeholder="Project Address *" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="h-12 bg-gray-50 border-gray-200 text-[#0B1F3A] rounded-lg" />

          <select
            required
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="w-full h-12 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm text-[#0B1F3A]"
          >
            <option value="">Estimated Project Budget *</option>
            <option>$10,000 – $20,000</option>
            <option>$20,000 – $40,000</option>
            <option>$40,000+</option>
          </select>

          {/* Digital Signature */}
          <div>
            <label className="font-semibold text-sm block mb-2">Digital Signature *</label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl overflow-hidden bg-white relative">
              <canvas
                ref={canvasRef}
                width={600}
                height={150}
                className="w-full h-[120px] touch-none cursor-crosshair"
                onMouseDown={startDraw}
                onMouseMove={draw}
                onMouseUp={stopDraw}
                onMouseLeave={stopDraw}
                onTouchStart={startDraw}
                onTouchMove={draw}
                onTouchEnd={stopDraw}
              />
              {!hasSigned && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-gray-300 text-sm">Sign here</span>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={clearSignature}
              className="text-xs text-gray-400 hover:text-[#D4AF37] mt-1 transition-colors"
            >
              Clear signature
            </button>
          </div>

          {/* Agreement checkbox */}
          <div className="flex items-start gap-3 pt-2">
            <Checkbox
              id="agree"
              checked={agreed}
              onCheckedChange={(v) => setAgreed(v === true)}
              className="mt-1 border-gray-300 data-[state=checked]:bg-[#D4AF37] data-[state=checked]:border-[#D4AF37]"
            />
            <label htmlFor="agree" className="text-sm text-gray-600 leading-relaxed cursor-pointer">
              I confirm that I have read and agree to the Project Financing Agreement and intend to proceed with the CasaLuma remodeling project if financing is approved.
            </label>
          </div>

          <Button
            type="submit"
            disabled={!canSubmit || loading}
            className="w-full bg-[#D4AF37] hover:bg-[#c9a22e] text-[#0B1F3A] font-bold h-14 rounded-lg uppercase tracking-wide text-base disabled:opacity-40"
          >
            {loading ? "Submitting…" : "Continue to Financing Application"}
            {!loading && <ArrowRight className="ml-2 w-4 h-4" />}
          </Button>
        </motion.form>
      </div>
    </div>
  );
};

export default FinancingAgreement;
