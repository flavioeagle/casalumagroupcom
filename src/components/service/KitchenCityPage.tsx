import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, ExternalLink, Lock, MapPin, Phone, Shield, Star } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Eyebrow, Photo, Reveal } from "@/components/service/ServicePage";
import { serviceLinks } from "@/data/servicePages";
import {
  KITCHEN_PRICE_RANGE,
  kitchenCities,
  kitchenPackages,
  kitchenProcess,
  type KitchenCity,
} from "@/data/kitchenCities";
import { SITE_URL } from "@/seo/routes";

// Real project photos from the /remodel gallery.
import luxuryBefore1 from "@/assets/gallery/kitchen-luxury-before-1.jpg";
import luxuryAfter1 from "@/assets/gallery/kitchen-luxury-after-1.jpg";
import luxuryAfter4 from "@/assets/gallery/kitchen-luxury-after-4.jpg";
import darkCabinetBefore1 from "@/assets/gallery/dark-cabinet-before-1.jpg";
import darkCabinetAfter1 from "@/assets/gallery/dark-cabinet-after-1.jpg";
import whiteAfter1 from "@/assets/gallery/kitchen-white-after-1.jpg";

const QUOTE_URL = "/quote#quote-form";

const projects = [
  {
    label: "Island kitchen with marble waterfall countertops",
    before: { src: luxuryBefore1, alt: "Kitchen island during construction", caption: "Island base installation in progress" },
    after: { src: luxuryAfter1, alt: "Completed luxury kitchen with marble countertops", caption: "Marble waterfall countertops with custom cabinetry" },
  },
  {
    label: "Dark cabinet island with granite and farmhouse sink",
    before: { src: darkCabinetBefore1, alt: "Dark cabinet island during construction", caption: "Dark cabinet island frame awaiting countertop" },
    after: { src: darkCabinetAfter1, alt: "Completed dark cabinet kitchen with granite", caption: "Granite countertop with farmhouse sink and dark cabinets" },
  },
];

const finished = [
  { src: luxuryAfter4, alt: "Kitchen island with pendant lighting", caption: "Completed kitchen with statement lighting" },
  { src: whiteAfter1, alt: "Completed modern white kitchen", caption: "Polished marble countertops with dark island" },
];

const jsonLdScript = (data: unknown) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);

/** One Kitchen Remodeling city page. Local copy comes from src/data/kitchenCities.ts. */
export const KitchenCityPage = ({ city }: { city: KitchenCity }) => {
  const url = `${SITE_URL}/kitchen-remodel/${city.slug}`;
  const siblings = kitchenCities.filter((c) => c.slug !== city.slug);
  const related = serviceLinks.filter((s) => s.path !== "/kitchen-remodel");

  return (
    <Layout>
      {jsonLdScript({
        "@context": "https://schema.org",
        "@type": "Service",
        name: `Kitchen Remodeling in ${city.name}, GA`,
        serviceType: "Kitchen Remodeling",
        description: city.metaDescription,
        url,
        provider: {
          "@type": "HomeAndConstructionBusiness",
          name: "CasaLuma Group",
          url: SITE_URL,
          telephone: "+1-470-833-8890",
        },
        areaServed: { "@type": "City", name: `${city.name}, GA` },
      })}
      {jsonLdScript({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: city.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      })}

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={luxuryAfter1} alt="Completed luxury kitchen with marble countertops" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background" />
        </div>
        <div className="relative z-10 container mx-auto px-4 pt-36 pb-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block text-gold text-sm font-semibold tracking-[0.25em] uppercase mb-6 border border-gold/40 px-4 py-1.5 rounded-full">
              {city.county}, Georgia
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-foreground leading-tight mb-6">
              Kitchen Remodeling in
              <br />
              <span className="text-gold-gradient">{city.name}, GA</span>
            </h1>
            <p className="text-foreground-muted text-base md:text-lg max-w-2xl mx-auto mb-10">
              Cabinets • Quartz Countertops • Full Kitchen Remodeling
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="gold" size="xl" className="text-base">
                <Link to={QUOTE_URL}>
                  Get Free Kitchen Estimate <ArrowRight className="w-5 h-5 ml-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="text-base border-gold/50 text-foreground">
                <a href="tel:+14708338890">
                  <Phone className="w-4 h-4 mr-1" /> (470) 833-8890
                </a>
              </Button>
            </div>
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

      {/* Local intro */}
      <section className="py-20 bg-background-deep">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start max-w-6xl mx-auto">
            <Reveal className="lg:col-span-2">
              <Eyebrow>Kitchens in {city.name}</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">{city.introHeading}</h2>
              {city.intro.map((p) => (
                <p key={p} className="text-foreground-muted text-lg leading-relaxed mb-4">
                  {p}
                </p>
              ))}
            </Reveal>
            <Reveal delay={0.1} className="card-premium rounded-2xl p-8">
              <h3 className="text-xl font-serif font-semibold text-foreground mb-5">Where We Work in {city.name}</h3>
              <ul className="space-y-3">
                {city.areas.map((area) => (
                  <li key={area} className="flex items-start gap-3 text-foreground-muted">
                    <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                    {area}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Packages: same names, prices and inclusions as /kitchen-remodel */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <Reveal className="text-center mb-14 max-w-2xl mx-auto">
            <Eyebrow>Fixed-Price Packages</Eyebrow>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Kitchen Remodel Packages</h2>
            <p className="text-foreground-muted text-lg">{KITCHEN_PRICE_RANGE}</p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {kitchenPackages.map((pkg, index) => (
              <Reveal
                key={pkg.title}
                delay={index * 0.08}
                className={`card-premium rounded-2xl overflow-hidden flex flex-col relative ${pkg.popular ? "ring-2 ring-gold" : ""}`}
              >
                {pkg.popular && (
                  <div className="bg-gold text-background text-center text-xs font-bold py-1.5 tracking-widest uppercase">
                    Most Popular
                  </div>
                )}
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="text-xl font-serif font-bold text-foreground mb-1">{pkg.title}</h3>
                  <p className="text-gold text-2xl font-bold mb-6">{pkg.price}</p>
                  <ul className="space-y-2 mb-8 flex-1">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-foreground-muted text-sm">
                        <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="gold" size="lg" className="w-full">
                    <Link to={QUOTE_URL}>Get Free Kitchen Estimate</Link>
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="text-center mt-8">
            <Link to="/kitchen-remodel" className="text-gold hover:underline">
              See the full Kitchen Remodeling page
            </Link>
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-background-deep">
        <div className="container mx-auto px-4">
          <Reveal className="text-center mb-12">
            <Eyebrow>Our Process</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">How a Kitchen Remodel Runs</h2>
          </Reveal>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {kitchenProcess.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.08} className="h-full rounded-xl border border-gold/20 p-6">
                  <span className="w-10 h-10 mb-4 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold font-semibold">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-serif font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-foreground-muted text-sm leading-relaxed">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Real project photos */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <Reveal className="text-center mb-12 max-w-2xl mx-auto">
            <Eyebrow>Our Work</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Kitchen Projects, Start to Finish</h2>
            <p className="text-foreground-muted text-lg">Photos from CasaLuma kitchen projects, during installation and completed.</p>
          </Reveal>
          <div className="space-y-10 max-w-5xl mx-auto mb-10">
            {projects.map((project) => (
              <Reveal key={project.label}>
                <p className="text-foreground text-sm font-semibold mb-3 text-center md:text-left">{project.label}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Photo photo={project.before} badge="In progress" />
                  <Photo photo={project.after} badge="Completed" badgeGold />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {finished.map((photo) => (
              <Reveal key={photo.src}>
                <Photo photo={photo} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-background-deep">
        <div className="container mx-auto px-4 max-w-3xl">
          <Reveal className="text-center mb-12">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Kitchen Remodeling Questions in {city.name}
            </h2>
          </Reveal>
          <div className="space-y-4">
            {city.faqs.map((faq) => (
              <details key={faq.q} className="group rounded-xl border border-gold/20 bg-background">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left text-foreground font-medium [&::-webkit-details-marker]:hidden">
                  <h3 className="font-sans text-base md:text-lg font-medium">{faq.q}</h3>
                  <ChevronDown className="w-5 h-5 text-gold shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-6 pb-6 text-foreground-muted leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Sibling cities + related services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Reveal>
              <Eyebrow>Nearby Cities</Eyebrow>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-6">Kitchen Remodeling Near {city.name}</h2>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
                {siblings.map((sibling) => (
                  <li key={sibling.slug}>
                    <Link
                      to={`/kitchen-remodel/${sibling.slug}`}
                      className="flex items-center gap-2 text-foreground hover:text-gold transition-colors"
                    >
                      <MapPin className="w-4 h-4 text-gold shrink-0" />
                      {sibling.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <Eyebrow>Related Services</Eyebrow>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-6">Often Done With a Kitchen</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {related.map((service) => (
                  <li key={service.path}>
                    <Link
                      to={service.path}
                      className="flex items-center justify-between gap-3 rounded-lg border border-gold/20 px-4 py-3 text-foreground hover:border-gold/50 hover:text-gold transition-colors"
                    >
                      {service.name}
                      <ArrowRight className="w-4 h-4 text-gold shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* For professionals */}
      <section className="py-12 bg-background-deep">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto rounded-xl border border-gold/20 px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <p className="text-gold text-xs font-medium tracking-[0.2em] uppercase mb-1">For Professionals</p>
              <p className="text-foreground text-lg font-medium">
                Are you a carpenter, cabinet installer or countertop installer?
              </p>
            </div>
            <a
              href="https://dayhand.app"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 text-gold font-semibold hover:underline shrink-0"
            >
              Get kitchen jobs in {city.name} on DayHand
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background-dark">
        <div className="container mx-auto px-4">
          <Reveal className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Get Your Free Kitchen Estimate in {city.name}
            </h2>
            <p className="text-foreground-muted text-lg mb-8">
              Tell us about your kitchen and we will schedule your consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="gold" size="xl">
                <Link to={QUOTE_URL}>
                  Get Free Kitchen Estimate <ArrowRight className="w-5 h-5 ml-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="border-gold/50 text-foreground">
                <a href="tel:+14708338890">
                  <Phone className="w-4 h-4 mr-1" /> Call / Text: (470) 833-8890
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};
