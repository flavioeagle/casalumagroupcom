import { useEffect } from "react";
import { Phone, MessageSquare, Zap, Clock, Shield, CheckCircle, AlertTriangle, ArrowRight, Users, Calendar, Globe, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const DEMO_NUMBER = "4708338890";
const DEMO_NUMBER_DISPLAY = "(470) 833-8890";

const problems = [
  { icon: AlertTriangle, text: "Leads are expensive and you miss them after hours" },
  { icon: Clock, text: "Slow replies = prospects book your competitor" },
  { icon: Users, text: "No follow-up = lost estimates" },
  { icon: Phone, text: "Owner stuck answering calls all day" },
];

const steps = [
  { num: "1", title: "Lead texts or calls", desc: "Customer reaches out via SMS or phone call", icon: MessageSquare },
  { num: "2", title: "System replies instantly", desc: "Asks 3 key questions: service, zip, urgency", icon: Zap },
  { num: "3", title: "Hot leads trigger alert", desc: "You get notified immediately to call them first", icon: Phone },
];

const deliverables = [
  "Dedicated SMS + call number (or connect your existing number)",
  "Instant reply + qualification flow",
  "Hot-lead alert (SMS + optional auto-call)",
  "Basic appointment routing (to your phone / calendar)",
  "3 language support option (EN/ES/PT) as add-on",
];

const faqs = [
  {
    q: "Do I need to change my business number?",
    a: "No. We can use call forwarding from your existing number, or provide you a new dedicated line.",
  },
  {
    q: "Will this replace my receptionist?",
    a: "It handles first response + qualification automatically. You (or your team) close the deal.",
  },
  {
    q: "How fast is setup?",
    a: "48 hours after onboarding. We handle everything.",
  },
  {
    q: "Does it work after hours?",
    a: "Yes. The system works 24/7, capturing leads even at 2 AM.",
  },
  {
    q: "Can you customize questions?",
    a: "Yes, within a simple scope. We tailor the qualification flow to your business.",
  },
];

const LeadResponseSystem = () => {
  // Set noindex meta tag
  useEffect(() => {
    // Add noindex meta tag
    const metaRobots = document.createElement('meta');
    metaRobots.name = 'robots';
    metaRobots.content = 'noindex, nofollow';
    document.head.appendChild(metaRobots);

    // Update title
    const originalTitle = document.title;
    document.title = 'Lead Response System | SMS + Call Automation';

    return () => {
      document.head.removeChild(metaRobots);
      document.title = originalTitle;
    };
  }, []);

  const handleTextDemo = () => {
    window.location.href = `sms:+1${DEMO_NUMBER}?body=HI`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Hero Section */}
      <section className="relative py-16 px-4 md:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-slate-950 to-slate-950" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-emerald-500/20 text-emerald-400 px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-emerald-500/30">
              Built for Windows & Doors • Roofing • Remodeling
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Stop Losing Leads.{" "}
              <span className="text-emerald-400">Reply in Seconds.</span>{" "}
              Book More Estimates.
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              We install an SMS + Call system that responds instantly, qualifies prospects, and alerts you when a lead is hot — <span className="text-emerald-400 font-semibold">delivered in 48 hours.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button
                onClick={handleTextDemo}
                size="xl"
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold text-lg px-8 py-6 rounded-full shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all"
              >
                <MessageSquare className="w-6 h-6 mr-2" />
                Text HI to See Demo
              </Button>
              
              <Button
                asChild
                variant="outline"
                size="xl"
                className="border-2 border-white/30 text-white hover:bg-white/10 font-semibold text-lg px-8 py-6 rounded-full"
              >
                <a href={`tel:+1${DEMO_NUMBER}`} className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-2 text-slate-400">
              <Shield className="w-5 h-5 text-emerald-400" />
              <span className="text-sm">No commitment required. See it working in 30 seconds.</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 px-4 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              You're <span className="text-red-400">Bleeding Money</span> Every Day
            </h2>
            <p className="text-center text-slate-400 mb-12 text-lg">
              Here's what's happening to your leads right now:
            </p>
            
            <div className="grid md:grid-cols-2 gap-4">
              {problems.map((problem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-4 bg-slate-800/50 rounded-xl p-5 border border-red-500/20"
                >
                  <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <problem.icon className="w-6 h-6 text-red-400" />
                  </div>
                  <span className="text-lg text-slate-200">{problem.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 px-4 bg-slate-950">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              The <span className="text-emerald-400">Solution</span> Is Simple
            </h2>
            <p className="text-center text-slate-400 mb-12 text-lg">
              Respond first. Win the job.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.15 }}
                  className="relative"
                >
                  <div className="bg-slate-800/50 rounded-2xl p-6 border border-emerald-500/20 h-full">
                    <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center mb-4 text-2xl font-bold text-slate-900">
                      {step.num}
                    </div>
                    <step.icon className="w-8 h-8 text-emerald-400 mb-3" />
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-slate-400">{step.desc}</p>
                  </div>
                  {index < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                      <ArrowRight className="w-6 h-6 text-emerald-500" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-emerald-900/20 to-slate-950">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              See It in <span className="text-emerald-400">30 Seconds</span>
            </h2>
            <p className="text-slate-400 mb-8 text-lg">
              Experience the system yourself. No signup required.
            </p>
            
            <div className="bg-slate-800/80 rounded-2xl p-8 border border-emerald-500/30 backdrop-blur">
              <div className="space-y-6 text-left max-w-md mx-auto">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 text-slate-900 font-bold">1</div>
                  <div>
                    <p className="font-semibold text-lg">Text "HI" to {DEMO_NUMBER_DISPLAY}</p>
                    <p className="text-slate-400">Opens your SMS app automatically</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 text-slate-900 font-bold">2</div>
                  <div>
                    <p className="font-semibold text-lg">Watch the system qualify you</p>
                    <p className="text-slate-400">See the automated questions in action</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 text-slate-900 font-bold">3</div>
                  <div>
                    <p className="font-semibold text-lg">Reply "ASAP" to trigger an alert</p>
                    <p className="text-slate-400">Experience the hot-lead notification</p>
                  </div>
                </div>
              </div>
              
              <Button
                onClick={handleTextDemo}
                size="xl"
                className="mt-8 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold text-lg px-10 py-6 rounded-full shadow-lg shadow-emerald-500/30"
              >
                <MessageSquare className="w-6 h-6 mr-2" />
                Text HI Now
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="py-16 px-4 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              What You <span className="text-emerald-400">Get</span>
            </h2>
            
            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700">
              <div className="space-y-4">
                {deliverables.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                    </div>
                    <span className="text-lg">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-4 bg-slate-950">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Simple <span className="text-emerald-400">Pricing</span>
            </h2>
            
            <div className="bg-gradient-to-br from-emerald-900/30 to-slate-800/50 rounded-2xl p-8 md:p-10 border border-emerald-500/30 text-center">
              <div className="mb-8">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="text-center">
                    <p className="text-slate-400 text-sm uppercase tracking-wide mb-1">Setup</p>
                    <p className="text-4xl md:text-5xl font-bold text-white">$1,000</p>
                  </div>
                  <div className="text-3xl text-slate-600">+</div>
                  <div className="text-center">
                    <p className="text-slate-400 text-sm uppercase tracking-wide mb-1">Monthly</p>
                    <p className="text-4xl md:text-5xl font-bold text-white">$100<span className="text-xl text-slate-400">/mo</span></p>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-900/50 rounded-xl p-6 mb-6">
                <div className="flex items-center justify-center gap-3 text-emerald-400 mb-4">
                  <Clock className="w-6 h-6" />
                  <span className="font-bold text-xl">Delivered in 48 Hours</span>
                </div>
                <p className="text-slate-400">After onboarding call, your system is live and working.</p>
              </div>
              
              <p className="text-slate-400 text-sm">
                No long-term contract. Cancel anytime. No hidden fees.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Placeholder */}
      <section className="py-16 px-4 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              Client Results
            </h2>
            <p className="text-center text-slate-500 mb-8">(Coming soon)</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2].map((_, index) => (
                <div key={index} className="bg-slate-800/30 rounded-xl p-6 border border-slate-700/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-slate-700 rounded-full" />
                    <div>
                      <div className="w-32 h-4 bg-slate-700 rounded mb-2" />
                      <div className="w-24 h-3 bg-slate-700/50 rounded" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-3 bg-slate-700/50 rounded" />
                    <div className="w-4/5 h-3 bg-slate-700/50 rounded" />
                    <div className="w-3/4 h-3 bg-slate-700/50 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-slate-950">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Frequently Asked <span className="text-emerald-400">Questions</span>
            </h2>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.details
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="group bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden"
                >
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                    <span className="font-semibold text-lg pr-4">{faq.q}</span>
                    <ChevronDown className="w-5 h-5 text-emerald-400 transition-transform group-open:rotate-180 flex-shrink-0" />
                  </summary>
                  <div className="px-5 pb-5 text-slate-400">
                    {faq.a}
                  </div>
                </motion.details>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-slate-950 to-emerald-900/20">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Want More Estimates <span className="text-emerald-400">This Week?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Stop letting leads slip through. Start responding in seconds.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleTextDemo}
                size="xl"
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold text-xl px-10 py-7 rounded-full shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all"
              >
                <MessageSquare className="w-7 h-7 mr-2" />
                Text HI to See Demo
              </Button>
              
              <Button
                asChild
                variant="outline"
                size="xl"
                className="border-2 border-emerald-400/50 text-emerald-400 hover:bg-emerald-400/10 font-bold text-xl px-10 py-7 rounded-full"
              >
                <a href={`tel:+1${DEMO_NUMBER}`} className="flex items-center gap-3">
                  <Phone className="w-6 h-6" />
                  Call Now
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-8 px-4 bg-slate-950 border-t border-slate-800">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-slate-400 font-medium mb-2">Lead Response System</p>
          <p className="text-slate-600 text-sm">
            Results vary based on lead volume and response time.
          </p>
        </div>
      </footer>

      {/* Fixed Mobile CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-3 bg-slate-900/95 backdrop-blur border-t border-slate-700 md:hidden z-50">
        <div className="flex gap-3">
          <Button
            onClick={handleTextDemo}
            className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold py-4 rounded-full"
          >
            <MessageSquare className="w-5 h-5 mr-2" />
            Text HI
          </Button>
          <Button
            asChild
            variant="outline"
            className="flex-1 border-2 border-white/30 text-white hover:bg-white/10 font-bold py-4 rounded-full"
          >
            <a href={`tel:+1${DEMO_NUMBER}`} className="flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </Button>
        </div>
      </div>

      {/* Bottom padding for fixed button on mobile */}
      <div className="h-20 md:hidden" />
    </div>
  );
};

export default LeadResponseSystem;
