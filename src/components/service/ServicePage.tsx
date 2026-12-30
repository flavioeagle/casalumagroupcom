import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle, ChevronDown, ExternalLink, MapPin, Phone } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { WindowsGallery } from "@/components/gallery/WindowsGallery";
import { SERVICE_CITIES, getServicePage, serviceLinks, type ServicePhoto } from "@/data/servicePages";
import { bathroomCities } from "@/data/bathroomCities";
import { countertopCities } from "@/data/countertopCities";
import { flooringCities } from "@/data/flooringCities";
import { tileCities } from "@/data/tileCities";
import { paintingCities } from "@/data/paintingCities";
import { drywallCities } from "@/data/drywallCities";
import { SITE_URL } from "@/seo/routes";

/** Services that have city pages: their service-areas block links to them. */
const CITY_PAGES: Record<string, { slug: string; name: string }[]> = {
  "/bathroom-remodel": bathroomCities,
  "/countertops": countertopCities,
  "/flooring": flooringCities,
  "/tile-porcelain": tileCities,
  "/painting": paintingCities,
  "/drywall-repairs": drywallCities,
};

const QUOTE_URL = "/quote#quote-form";

export const Reveal = ({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.5, delay }}
  >
    {children}
  </motion.div>
);

export const Eyebrow = ({ children }: { children: ReactNode }) => (
  <span className="text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 block">{children}</span>
);

export const Photo = ({
  photo,
  badge,
  badgeGold,
  portrait,
}: {
  photo: ServicePhoto;
  badge?: string;
  badgeGold?: boolean;
  portrait?: boolean;
}) => (
  <figure className="relative rounded-xl overflow-hidden border border-gold/20 bg-background-deep">
    <img src={photo.src} alt={photo.alt} loading="lazy" className={`w-full object-cover ${portrait ? "aspect-[3/4]" : "aspect-[4/3]"}`}
    />
    {badge && (
      <span
        className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded uppercase tracking-wider ${
          badgeGold ? "bg-gold/90 text-background" : "bg-background/80 text-foreground"
        }`}
      >
        {badge}
      </span>
    )}
    <figcaption className="px-4 py-3 text-foreground-muted text-sm">{photo.caption}</figcaption>
  </figure>
);

/** One service "mother" page. Content comes from src/data/servicePages.ts. */
export const ServicePage = ({ id }: { id: string }) => {
  const page = getServicePage(id);
  const { hero, intro, cards, tiers, process, gallery, benefits, faqs, cta } = page;
  const related = serviceLinks.filter((s) => s.path !== page.path);
  const cityPages = CITY_PAGES[page.path];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.name,
    serviceType: page.name,
    description: page.schemaDescription,
    url: `${SITE_URL}${page.path}`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: "CasaLuma Group",
      url: SITE_URL,
      telephone: "+1-470-833-8890",
    },
    areaServed: SERVICE_CITIES.map((name) => ({ "@type": "City", name: `${name}, GA` })),
  };

  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <section className={`pt-32 bg-background relative ${hero.image ? "pb-0" : "pb-20"}`}>
        <div className="absolute inset-0 hero-rays opacity-40" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className={`max-w-3xl mx-auto text-center ${hero.image ? "mb-12" : ""}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              {hero.titleLead}
              <br />
              <span className="text-gold-gradient">{hero.titleAccent}</span>
            </h1>
            <p className="text-foreground-muted text-lg leading-relaxed">{hero.text}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Button asChild variant="gold" size="xl">
                <Link to={QUOTE_URL} className="flex items-center gap-2">
                  Get Free Estimate
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="border-gold/50 text-foreground">
                <a href="tel:+14708338890" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  (470) 833-8890
                </a>
              </Button>
            </div>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-8">
              {["Licensed & Insured", "Free Consultations", "Fixed-Price Estimates"].map((t) => (
                <span key={t} className="flex items-center gap-2 text-foreground-muted/80 text-sm">
                  <Check className="w-4 h-4 text-gold" />
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
        {hero.image && (
          <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
            <img src={hero.image.src} alt={hero.image.alt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background-deep via-transparent to-background/30" />
          </div>
        )}
      </section>

      {/* Intro */}
      {intro && (
        <section className="py-20 bg-background-deep">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
              <Reveal>
                <Eyebrow>{intro.eyebrow}</Eyebrow>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">{intro.heading}</h2>
                {intro.paragraphs.map((p) => (
                  <p key={p} className="text-foreground-muted text-lg leading-relaxed mb-4">
                    {p}
                  </p>
                ))}
              </Reveal>
              <Reveal delay={0.1} className="card-premium rounded-2xl p-8">
                <h3 className="text-xl font-serif font-semibold text-foreground mb-5">What We Handle</h3>
                <ul className="space-y-4">
                  {intro.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-foreground-muted">
                      <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* Service cards */}
      {cards && (
        <section className="py-20 bg-background-deep">
          <div className="container mx-auto px-4">
            <Reveal className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                {cards.heading} <span className="text-gold-gradient">{cards.accent}</span>
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cards.items.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05} className="card-premium rounded-xl p-8">
                  <h3 className="text-xl font-serif font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-foreground-muted text-sm leading-relaxed">{item.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tiers */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <Reveal className="text-center mb-12 max-w-2xl mx-auto">
            <Eyebrow>Essential · Premium · Signature</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">{tiers.heading}</h2>
            <p className="text-foreground-muted text-lg">{tiers.intro}</p>
          </Reveal>
          {tiers.priceNote && (
            <Reveal className="max-w-3xl mx-auto mb-10 rounded-xl border border-gold/30 bg-gold/5 px-6 py-5 text-center">
              <p className="text-foreground leading-relaxed">{tiers.priceNote}</p>
            </Reveal>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {tiers.items.map((tier, index) => (
              <Reveal key={tier.name} delay={index * 0.08} className="card-premium rounded-2xl p-8 flex flex-col">
                <h3 className="text-2xl font-serif font-bold text-gold mb-1">{tier.name}</h3>
                <p className="text-foreground font-medium mb-6">{tier.tagline}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-foreground-muted text-sm">
                      <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="gold" size="lg" className="w-full">
                  <Link to={QUOTE_URL}>Get Free Estimate</Link>
                </Button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-background-deep">
        <div className="container mx-auto px-4">
          <Reveal className="text-center mb-12">
            <Eyebrow>Our Process</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">{process.heading}</h2>
          </Reveal>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {process.steps.map((step, index) => (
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

      {/* Gallery: real project photos only */}
      {gallery === "windows" && <WindowsGallery />}
      {gallery && gallery !== "windows" && (
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <Reveal className="text-center mb-12 max-w-2xl mx-auto">
              <Eyebrow>Our Work</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">{gallery.heading}</h2>
              <p className="text-foreground-muted text-lg">{gallery.intro}</p>
            </Reveal>
            {gallery.pairs && (
              <div className="space-y-10 max-w-3xl mx-auto mb-10">
                {gallery.pairs.map((pair) => (
                  <Reveal key={pair.label}>
                    <p className="text-foreground text-sm font-semibold mb-3 text-center md:text-left">{pair.label}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Photo photo={pair.before} badge="Before" portrait={gallery.portrait} />
                      <Photo photo={pair.after} badge="After" badgeGold portrait={gallery.portrait} />
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
            {gallery.photos && (
              <div
                className={
                  gallery.photos.length === 1
                    ? "max-w-md mx-auto"
                    : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto"
                }
              >
                {gallery.photos.map((photo, index) => (
                  <Reveal key={photo.src} delay={(index % 4) * 0.05}>
                    <Photo photo={photo} portrait={gallery.portrait} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Benefits */}
      {benefits && (
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <Reveal className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                {benefits.heading} <span className="text-gold-gradient">{benefits.accent}</span>
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.items.map((benefit, index) => (
                <Reveal key={benefit.title} delay={index * 0.1} className="text-center">
                  <h3 className="text-lg font-serif font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-foreground-muted text-sm">{benefit.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service areas + related services */}
      <section className="py-20 bg-background-deep">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Reveal>
              <Eyebrow>Service Areas</Eyebrow>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Where We Offer {page.name}</h2>
              <p className="text-foreground-muted mb-6">We serve homeowners in these Georgia cities:</p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
                {cityPages
                  ? cityPages.map((city) => (
                      <li key={city.slug}>
                        <Link
                          to={`${page.path}/${city.slug}`}
                          className="flex items-center gap-2 text-foreground hover:text-gold transition-colors"
                        >
                          <MapPin className="w-4 h-4 text-gold shrink-0" />
                          {city.name}
                        </Link>
                      </li>
                    ))
                  : SERVICE_CITIES.map((city) => (
                      <li key={city} className="flex items-center gap-2 text-foreground">
                        <MapPin className="w-4 h-4 text-gold shrink-0" />
                        {city}
                      </li>
                    ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <Eyebrow>Related Services</Eyebrow>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Often Done Together</h2>
              <p className="text-foreground-muted mb-6">Other work our team can take on in the same project:</p>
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

      {/* FAQ: native <details> so answers are in the prerendered HTML */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <Reveal className="text-center mb-12">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">{page.name} Questions</h2>
          </Reveal>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-xl border border-gold/20 bg-background-deep">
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

      {/* For professionals */}
      <section className="py-12 bg-background-deep">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto rounded-xl border border-gold/20 px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <p className="text-gold text-xs font-medium tracking-[0.2em] uppercase mb-1">For Professionals</p>
              <p className="text-foreground text-lg font-medium">Are you a {page.trade}?</p>
            </div>
            <a
              href="https://dayhand.app"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 text-gold font-semibold hover:underline"
            >
              Get jobs like this on DayHand
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background-dark">
        <div className="container mx-auto px-4">
          <Reveal className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">{cta.heading}</h2>
            <p className="text-foreground-muted text-lg mb-8">{cta.text}</p>
            <Button asChild variant="gold" size="xl">
              <Link to={QUOTE_URL} className="flex items-center gap-2">
                {cta.button}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};
