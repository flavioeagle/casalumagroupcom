import { Check } from "lucide-react";
import { CityEstimateButton, CityPage } from "@/components/service/CityPage";
import { Eyebrow, Reveal } from "@/components/service/ServicePage";
import { drywallCities, type DrywallCity } from "@/data/drywallCities";
import { getServicePage } from "@/data/servicePages";

const ESTIMATE = "Get Free Drywall Estimate";

/** One Drywall & Repairs city page. Local copy comes from src/data/drywallCities.ts. */
export const DrywallCityPage = ({ city }: { city: DrywallCity }) => {
  // Scope tiers, process and the approved price range are the /drywall-repairs page's own.
  const mother = getServicePage("drywall-repairs");

  return (
    <CityPage
      city={city}
      cities={drywallCities}
      service={{ name: "Drywall & Repairs", path: "/drywall-repairs", estimateLabel: ESTIMATE }}
      hero={{
        tagline: "Patches • Water Damage • Texture Matching • Finishing",
        badges: ["Licensed & Insured", "Free Consultations", "Fixed-Price Estimates"],
      }}
      introAside={{
        heading: "Drywall Scope",
        items: [
          "Holes, cracks and nail pops",
          "Water-damaged walls and ceilings",
          "Texture matching and blended repairs",
          "New drywall and paint-ready finishing",
        ],
      }}
      offer={
        <>
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <Reveal className="text-center mb-12 max-w-2xl mx-auto">
                <Eyebrow>Drywall Scope</Eyebrow>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Patches, Water Damage, Texture and Finishing</h2>
                <p className="text-foreground-muted text-lg">The repair is planned around the damage, the surface underneath and the finish needed for the room.</p>
              </Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {city.scopes.map((scope, index) => (
                  <Reveal key={scope.title} delay={index * 0.06} className="card-premium rounded-2xl p-6">
                    <h3 className="text-xl font-serif font-semibold text-gold mb-3">{scope.title}</h3>
                    <p className="text-foreground-muted text-sm leading-relaxed">{scope.text}</p>
                  </Reveal>
                ))}
              </div>
              <Reveal className="max-w-3xl mx-auto mt-10 rounded-xl border border-gold/30 bg-gold/5 px-6 py-5 text-center">
                <p className="text-foreground leading-relaxed">{mother.tiers.priceNote}</p>
              </Reveal>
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
      relatedHeading="Often Done With Drywall Work"
      professionals={{
        question: "Are you a drywall installer or finisher?",
        link: `Get drywall jobs in ${city.name} on DayHand`,
      }}
      closing={{
        heading: `Get Your Free Drywall Estimate in ${city.name}`,
        text: "Tell us what needs repair, whether water was involved and what texture surrounds it. The estimate is free.",
      }}
    />
  );
};
