import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { HomeMaintenanceLeadForm } from "@/components/forms/HomeMaintenanceLeadForm";
import { 
  Shield, 
  ClipboardCheck, 
  FileText, 
  Calendar, 
  Headphones,
  CheckCircle2,
  AlertTriangle,
  Building2,
  Home,
  MapPin,
  Phone
} from "lucide-react";

const HomeMaintenance = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 mb-6 leading-tight">
              We don't fix problems.<br />
              <span className="text-gold">We prevent them.</span>
            </h1>
            <p className="text-slate-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-10">
              Preventive home maintenance focused on protecting your home, reducing unexpected repairs, 
              and giving you peace of mind year-round.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <Button variant="gold" size="xl" asChild>
                <a href="#lead-form">Request a Home Maintenance Assessment</a>
              </Button>
              <Button variant="outline" size="xl" className="border-slate-300 text-slate-700 hover:bg-slate-50" asChild>
                <a href="#plans">View Maintenance Plans</a>
              </Button>
            </div>
            <a 
              href="tel:+14708338890"
              className="inline-flex items-center gap-2 text-slate-600 hover:text-gold text-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              Or call us: (470) 833-8890
            </a>
          </div>
        </div>
      </section>

      {/* Lead Form Section (Under Hero) */}
      <section id="lead-form" className="py-16 bg-slate-50 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <HomeMaintenanceLeadForm variant="light" />
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-8 h-8 text-amber-500" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
                The Problem Most Homeowners Face
              </h2>
            </div>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                Most homeowners don't think about maintenance until something breaks. 
                A small leak becomes water damage. A worn seal becomes a drafty room. 
                A minor crack becomes a costly repair.
              </p>
              <p>
                The result? Emergency calls, unexpected bills, and the stress of dealing 
                with problems that could have been avoided.
              </p>
              <p>
                Without a clear maintenance plan, it's easy to miss the warning signs—
                and harder to protect the home you've worked so hard to build.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CasaLuma Difference Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-gold" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
                The CasaLuma Home Maintenance System
              </h2>
            </div>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                At CasaLuma, we believe in prevention—not reaction. Our structured approach 
                keeps your home in top condition, so you never have to deal with surprise repairs.
              </p>
              <p>
                We inspect, document, monitor, and plan. Every detail is tracked. 
                Every risk is addressed before it becomes a problem.
              </p>
              <p>
                The result is simple: a healthier home, lower long-term costs, 
                and the peace of mind that comes from knowing your property is protected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 text-center mb-16">
              How Our Home Maintenance Works
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Step 1 */}
              <div className="bg-slate-50 p-8 rounded-lg border border-slate-200">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
                    <ClipboardCheck className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <span className="text-sm text-gold font-medium">Step 1</span>
                    <h3 className="text-xl font-serif font-semibold text-slate-900">
                      Initial Home Health Assessment
                    </h3>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  We perform a thorough visual inspection of your home's key systems—roof, 
                  HVAC, plumbing, electrical, exterior, and more. Everything is documented 
                  with photos and notes.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-slate-50 p-8 rounded-lg border border-slate-200">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
                    <FileText className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <span className="text-sm text-gold font-medium">Step 2</span>
                    <h3 className="text-xl font-serif font-semibold text-slate-900">
                      Home Maintenance Record
                    </h3>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Your home receives a detailed maintenance history with clear risk levels: 
                  <span className="text-green-600 font-medium"> Healthy</span>, 
                  <span className="text-amber-600 font-medium"> Monitor</span>, or 
                  <span className="text-red-600 font-medium"> Attention</span>. 
                  This record becomes your home's health profile.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-slate-50 p-8 rounded-lg border border-slate-200">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <span className="text-sm text-gold font-medium">Step 3</span>
                    <h3 className="text-xl font-serif font-semibold text-slate-900">
                      Preventive Maintenance Planning
                    </h3>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Based on our findings, we create a personalized maintenance plan with 
                  recommendations and timelines—so you know exactly what to address and when, 
                  avoiding costly emergencies.
                </p>
              </div>

              {/* Step 4 */}
              <div className="bg-slate-50 p-8 rounded-lg border border-slate-200">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
                    <Headphones className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <span className="text-sm text-gold font-medium">Step 4</span>
                    <h3 className="text-xl font-serif font-semibold text-slate-900">
                      Ongoing Support & Coordination
                    </h3>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  You get priority scheduling and direct coordination with trusted 
                  professionals. When something needs attention, we handle it—quickly, 
                  reliably, and professionally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maintenance Plans Section */}
      <section id="plans" className="py-20 bg-slate-50 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 text-center mb-16">
              Home Maintenance Plans
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Essential Plan */}
              <div className="bg-white p-8 rounded-lg border border-slate-200 flex flex-col">
                <div className="mb-6">
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">Essential Plan</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-slate-900">$79</span>
                    <span className="text-slate-500">/month</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-600">Annual inspection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-600">Home maintenance record</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-600">Risk alerts</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-600">Priority scheduling</span>
                  </li>
                </ul>
                <Button variant="outline" size="lg" className="w-full border-slate-300 text-slate-700 hover:bg-slate-50" asChild>
                  <a href="#lead-form">Request a Consultation</a>
                </Button>
              </div>

              {/* Standard Plan - Most Popular */}
              <div className="bg-white p-8 rounded-lg border-2 border-gold relative flex flex-col shadow-lg">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gold text-slate-900 text-sm font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
                <div className="mb-6">
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">Standard Plan</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-slate-900">$149</span>
                    <span className="text-slate-500">/month</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-600">Everything in Essential</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-600">Periodic follow-ups</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-600">Minor preventive adjustments</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-600">Maintenance recommendations</span>
                  </li>
                </ul>
                <Button variant="gold" size="lg" className="w-full" asChild>
                  <a href="#lead-form">Request a Consultation</a>
                </Button>
              </div>

              {/* Premium Plan */}
              <div className="bg-white p-8 rounded-lg border border-slate-200 flex flex-col">
                <div className="mb-6">
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">Premium Plan</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-slate-900">$299</span>
                    <span className="text-slate-500">/month</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-600">Everything in Standard</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-600">Maintenance coordination</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-600">Priority emergency support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-600">Annual planning</span>
                  </li>
                </ul>
                <Button variant="outline" size="lg" className="w-full border-slate-300 text-slate-700 hover:bg-slate-50" asChild>
                  <a href="#lead-form">Request a Consultation</a>
                </Button>
              </div>
            </div>

            {/* Safety Disclaimer */}
            <div className="mt-12 text-center">
              <p className="text-slate-500 text-sm max-w-3xl mx-auto leading-relaxed">
                CasaLuma provides preventive maintenance planning, inspections, coordination, and minor adjustments. 
                This is not a repair or emergency restoration service. Materials and major repairs are not included.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Business Plans Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Building2 className="w-8 h-8 text-gold" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">
                Business & Multi-Property Plans
              </h2>
            </div>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Managing multiple properties? We offer tailored solutions for landlords, 
              investors, and small commercial property owners.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed mb-4">
              Our business plans include detailed reporting, predictable maintenance costs, 
              and reduced headaches—so you can focus on your investments, not your problems.
            </p>
            <p className="text-gold text-xl font-semibold mb-8">
              Starting from $899/month
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="xl" asChild>
                <a href="#lead-form">Request a Business Consultation</a>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-gold/40 text-gold hover:bg-gold/10"
                asChild
              >
                <a href="tel:+14708338890" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why CasaLuma Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <Home className="w-8 h-8 text-gold" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
                Why Homeowners Choose CasaLuma
              </h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Preventive Approach</h3>
                  <p className="text-slate-600">We stop problems before they start.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Clear Documentation</h3>
                  <p className="text-slate-600">Your home's health, tracked and organized.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">No Surprise Repairs</h3>
                  <p className="text-slate-600">Plan ahead and avoid unexpected costs.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Transparent Communication</h3>
                  <p className="text-slate-600">Always know what's happening with your home.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 sm:col-span-2 sm:justify-center">
                <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Long-Term Property Care</h3>
                  <p className="text-slate-600">Protect your investment for years to come.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <MapPin className="w-8 h-8 text-gold" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
                Service Area
              </h2>
            </div>
            <p className="text-slate-600 text-lg leading-relaxed">
              Serving Atlanta and surrounding areas including Marietta, Smyrna, Sandy Springs, 
              Buckhead, and nearby cities.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Section with Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4 text-center">
              Protect Your Home Before Problems Start
            </h2>
            <p className="text-slate-600 text-lg text-center mb-10">
              Schedule your home maintenance assessment today.
            </p>
            
            <HomeMaintenanceLeadForm variant="light" showTitle={false} />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HomeMaintenance;
