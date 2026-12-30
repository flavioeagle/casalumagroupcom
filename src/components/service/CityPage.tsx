import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, ExternalLink, MapPin, Phone } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Eyebrow, Reveal } from "@/components/service/ServicePage";
import { serviceLinks } from "@/data/servicePages";
import type { CityContent } from "@/data/cityContent";
import { SITE_URL } from "@/seo/routes";

const QUOTE_URL = "/quote#quote-form";

const jsonLdScript = (data: unknown) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);

export const CityEstimateButton = ({ label, className = "w-full" }: { label: string; className?: string }) => (
  <Button asChild variant="gold" size="lg" className={className}>
    <Link to={QUOTE_URL}>{label}</Link>
  </Button>
);

export interface CityPageProps {
  city: CityContent;
  /** All cities of this service, for the sibling links. */
  cities: CityContent[];
  service: {
    /** "Kitchen Remodeling" */
    name: string;
    /** "/kitchen-remodel" */
    path: string;
    /** "Get Free Kitchen Estimate" */
    estimateLabel: string;
    /** Mother page, when it is not at `path` (Full Home Renovation -> /remodel). */
    mother?: { path: string; label: string };
  };
  hero: { image?: { src: string; alt: string }; tagline: string; badges: string[] };
  /** Card beside the local intro. */
  introAside: { heading: string; items: string[]; pins?: boolean };
  /** Packages or scope: the shared, non-local part of the offer. */
  offer: ReactNode;
  process: { heading: string; steps: { title: string; text: string }[] };
  photos?: { heading: string; intro: string; content: ReactNode };
  /** A complete gallery section with its own heading, used instead of `photos`. */
  gallery?: ReactNode;
  relatedHeading: string;
  professionals: { question: string; link: string };
  closing: { heading: string; text: string };
}

/** Template of every service x city page. Local copy comes from the city data files. */
export const CityPage = ({
  city,
  cities,
  service,
  hero,
  introAside,
  offer,
  process,
  photos,
  gallery,
  relatedHeading,
  professionals,
  closing,
}: CityPageProps) => {
  const url = `${SITE_URL}${service.path}/${city.slug}`;
  const siblings = cities.filter((c) => c.slug !== city.slug);
  const related = serviceLinks.filter((s) => s.path !== service.path);

  return (
    <Layout>
      {jsonLdScript({
        "@context": "https://schema.org",
        "@type": "Service",
        name: `${service.name} in ${city.name}, GA`,
        serviceType: service.name,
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
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-background">
        <div className="absolute inset-0">
          {hero.image && <img src={hero.image.src} alt={hero.image.alt} className="w-full h-full object-cover" />}
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background" />
        </div>
        <div className="relative z-10 container mx-auto px-4 pt-36 pb-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block text-gold text-sm font-semibold tracking-[0.25em] uppercase mb-6 border border-gold/40 px-4 py-1.5 rounded-full">
              {city.county}, Georgia
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-foreground leading-tight mb-6">
              {service.name} in
              <br />
              <span className="text-gold-gradient">{city.name}, GA</span>
            </h1>
            <p className="text-foreground-muted text-base md:text-lg max-w-2xl mx-auto mb-10">{hero.tagline}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="gold" size="xl" className="text-base">
                <Link to={QUOTE_URL}>
                  {service.estimateLabel} <ArrowRight className="w-5 h-5 ml-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="text-base border-gold/50 text-foreground">
                <a href="tel:+14708338890">
                  <Phone className="w-4 h-4 mr-1" /> (470) 833-8890
                </a>
              </Button>
            </div>
            <div className="flex flex-wrap justify-center gap-6 mt-10">
              {hero.badges.map((text) => (
                <div key={text} className="flex items-center gap-2 text-foreground-muted/80 text-sm">
                  <Check className="w-4 h-4 text-gold" />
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
              <Eyebrow>
                {service.name} in {city.name}
              </Eyebrow>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">{city.introHeading}</h2>
              {city.intro.map((p) => (
                <p key={p} className="text-foreground-muted text-lg leading-relaxed mb-4">
                  {p}
                </p>
              ))}
            </Reveal>
            <Reveal delay={0.1} className="card-premium rounded-2xl p-8">
              <h3 className="text-xl font-serif font-semibold text-foreground mb-5">{introAside.heading}</h3>
              <ul className="space-y-3">
                {introAside.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-foreground-muted">
                    {introAside.pins ? (
                      <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                    ) : (
                      <Check className="w-4 h-4 text-gold shrink-0 mt-1" />
                    )}
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {offer}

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

      {/* Real project photos, when the service has a real gallery. */}
      {photos && (
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <Reveal className="text-center mb-12 max-w-2xl mx-auto">
              <Eyebrow>Our Work</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">{photos.heading}</h2>
              <p className="text-foreground-muted text-lg">{photos.intro}</p>
            </Reveal>
            {photos.content}
          </div>
        </section>
      )}

      {gallery}

      {/* FAQ: native <details> so answers are in the prerendered HTML */}
      <section className="py-20 bg-background-deep">
        <div className="container mx-auto px-4 max-w-3xl">
          <Reveal className="text-center mb-12">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              {service.name} Questions in {city.name}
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
              <h2 className="text-3xl font-serif font-bold text-foreground mb-6">
                {service.name} Near {city.name}
              </h2>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
                {siblings.map((sibling) => (
                  <li key={sibling.slug}>
                    <Link
                      to={`${service.path}/${sibling.slug}`}
                      className="flex items-center gap-2 text-foreground hover:text-gold transition-colors"
                    >
                      <MapPin className="w-4 h-4 text-gold shrink-0" />
                      {sibling.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6">
                <Link to={service.mother?.path ?? service.path} className="text-gold hover:underline">
                  {service.mother?.label ?? `See the full ${service.name} page`}
                </Link>
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Eyebrow>Related Services</Eyebrow>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-6">{relatedHeading}</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {related.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="flex items-center justify-between gap-3 rounded-lg border border-gold/20 px-4 py-3 text-foreground hover:border-gold/50 hover:text-gold transition-colors"
                    >
                      {item.name}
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
              <p className="text-foreground text-lg font-medium">{professionals.question}</p>
            </div>
            <a
              href="https://dayhand.app"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 text-gold font-semibold hover:underline shrink-0"
            >
              {professionals.link}
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background-dark">
        <div className="container mx-auto px-4">
          <Reveal className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">{closing.heading}</h2>
            <p className="text-foreground-muted text-lg mb-8">{closing.text}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="gold" size="xl">
                <Link to={QUOTE_URL}>
                  {service.estimateLabel} <ArrowRight className="w-5 h-5 ml-1" />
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
