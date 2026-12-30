import { Check } from "lucide-react";
import { CityEstimateButton, CityPage } from "@/components/service/CityPage";
import { Eyebrow, Photo, Reveal } from "@/components/service/ServicePage";
import { BATHROOM_PRICE_RANGE, bathroomCities, bathroomScope } from "@/data/bathroomCities";
import type { CityContent } from "@/data/cityContent";
import { getServicePage } from "@/data/servicePages";
import bathroomMarbleFull1 from "@/assets/gallery/bathroom-marble-full-1.jpg";

const ESTIMATE = "Get Free Bathroom Estimate";

/** One Bathroom Remodeling city page. Local copy comes from src/data/bathroomCities.ts. */
export const BathroomCityPage = ({ city }: { city: CityContent }) => {
  // Tiers, process and real photos are the /bathroom-remodel page's own.
  const mother = getServicePage("bathroom-remodel");
  const gallery = typeof mother.gallery === "object" ? mother.gallery : undefined;

  return (
    <CityPage
      city={city}
      cities={bathroomCities}
      service={{ name: "Bathroom Remodeling", path: "/bathroom-remodel", estimateLabel: ESTIMATE }}
      hero={{
        image: { src: bathroomMarbleFull1, alt: "Full bathroom with marble tub surround and walk-in shower" },
        tagline: "Shower & Tub Conversions • Tile • Vanities • Fixtures",
        badges: ["Licensed & Insured", "Free Consultations", "Fixed-Price Estimates"],
      }}
      introAside={{ heading: "What Gets Remodeled", items: bathroomScope.map((s) => s.title) }}
      offer={
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <Reveal className="text-center mb-10 max-w-2xl mx-auto">
              <Eyebrow>Scope and Price Range</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">What Gets Remodeled</h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-10">
              {bathroomScope.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.06} className="rounded-xl border border-gold/20 p-6">
                  <h3 className="text-lg font-serif font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-foreground-muted text-sm leading-relaxed">{item.text}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="max-w-3xl mx-auto mb-10 rounded-xl border border-gold/30 bg-gold/5 px-6 py-5 text-center">
              <p className="text-foreground leading-relaxed">{BATHROOM_PRICE_RANGE}</p>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {mother.tiers.items.map((tier, index) => (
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
                  <CityEstimateButton label={ESTIMATE} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      }
      process={mother.process}
      photos={{
        heading: "Bathroom Projects",
        intro: gallery?.intro ?? "",
        content: gallery && (
          <>
            <div className="space-y-10 max-w-3xl mx-auto mb-10">
              {gallery.pairs?.map((pair) => (
                <Reveal key={pair.label}>
                  <p className="text-foreground text-sm font-semibold mb-3 text-center md:text-left">{pair.label}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Photo photo={pair.before} badge="Before" portrait />
                    <Photo photo={pair.after} badge="After" badgeGold portrait />
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="max-w-md mx-auto">
              {gallery.photos?.map((photo) => (
                <Reveal key={photo.src}>
                  <Photo photo={photo} portrait />
                </Reveal>
              ))}
            </div>
          </>
        ),
      }}
      relatedHeading="Often Done With a Bathroom"
      professionals={{
        question: "Are you a plumber or tile setter?",
        link: `Get bathroom jobs in ${city.name} on DayHand`,
      }}
      closing={{
        heading: `Get Your Free Bathroom Estimate in ${city.name}`,
        text: "Tell us about the room and what you want to change. The estimate is free.",
      }}
    />
  );
};
