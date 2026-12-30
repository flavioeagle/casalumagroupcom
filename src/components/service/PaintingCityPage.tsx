import { Check } from "lucide-react";
import { CityEstimateButton, CityPage } from "@/components/service/CityPage";
import { Eyebrow, Reveal } from "@/components/service/ServicePage";
import { paintingCities, type PaintingCity } from "@/data/paintingCities";
import { getServicePage } from "@/data/servicePages";

const ESTIMATE = "Get Free Painting Estimate";

/** One Interior Painting city page. Local copy comes from src/data/paintingCities.ts. */
export const PaintingCityPage = ({ city }: { city: PaintingCity }) => {
  // Scope tiers and process are the /painting page's own; it has no real painting gallery.
  const mother = getServicePage("painting");

  return (
    <CityPage
      city={city}
      cities={paintingCities}
      service={{ name: "Interior Painting", path: "/painting", estimateLabel: ESTIMATE }}
      hero={{
        tagline: "Walls • Ceilings • Cabinets • Prep & Repairs",
        badges: ["Licensed & Insured", "Free Consultations", "Fixed-Price Estimates"],
      }}
      introAside={{
        heading: "Painting Scope",
        items: [
          "Walls, ceilings and connected rooms",
          "Cabinet painting where suitable",
          "Patching, sanding and priming",
          "Wallpaper and older-surface preparation",
        ],
      }}
      offer={
        <>
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <Reveal className="text-center mb-12 max-w-2xl mx-auto">
                <Eyebrow>Interior Painting Scope</Eyebrow>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Walls, Ceilings, Cabinets and Prep</h2>
                <p className="text-foreground-muted text-lg">The finish depends on the surface underneath, the rooms involved and how your household uses them.</p>
              </Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {city.scopes.map((scope, index) => (
                  <Reveal key={scope.title} delay={index * 0.06} className="card-premium rounded-2xl p-6">
                    <h3 className="text-xl font-serif font-semibold text-gold mb-3">{scope.title}</h3>
                    <p className="text-foreground-muted text-sm leading-relaxed">{scope.text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
          <section className="py-20 bg-background-deep">
            <div className="container mx-auto px-4">
              <Reveal className="text-center mb-14 max-w-2xl mx-auto">
                <Eyebrow>Essential · Premium · Signature</Eyebrow>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">{mother.tiers.heading}</h2>
                <p className="text-foreground-muted text-lg">{mother.tiers.intro}</p>
              </Reveal>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {mother.tiers.items.map((tier, index) => (
                  <Reveal key={tier.name} delay={index * 0.08} className="card-premium rounded-2xl p-8 flex flex-col">
                    <h3 className="text-2xl font-serif font-bold text-gold mb-1">{tier.name}</h3>
                    <p className="text-foreground font-medium mb-6">{tier.tagline}</p>
                    <ul className="space-y-3 mb-8 flex-1">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-foreground-muted text-sm">
                          <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <CityEstimateButton label={ESTIMATE} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </>
      }
      process={mother.process}
      relatedHeading="Often Done With Interior Painting"
      professionals={{
        question: "Are you a painter?",
        link: `Get painting jobs in ${city.name} on DayHand`,
      }}
      closing={{
        heading: `Get Your Free Painting Estimate in ${city.name}`,
        text: "Tell us which rooms and surfaces you want painted, and whether repairs or wallpaper removal are part of the project. The estimate is free.",
      }}
    />
  );
};
