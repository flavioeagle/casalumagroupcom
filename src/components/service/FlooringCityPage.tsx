import { Check } from "lucide-react";
import { CityEstimateButton, CityPage } from "@/components/service/CityPage";
import { Eyebrow, Reveal } from "@/components/service/ServicePage";
import { flooringCities, type FlooringCity } from "@/data/flooringCities";
import { getServicePage } from "@/data/servicePages";

const ESTIMATE = "Get Free Flooring Estimate";

/** One Flooring Installation city page. Local copy comes from src/data/flooringCities.ts. */
export const FlooringCityPage = ({ city }: { city: FlooringCity }) => {
  // Scope tiers and process are the /flooring page's own; it has no real gallery.
  const mother = getServicePage("flooring");

  return (
    <CityPage
      city={city}
      cities={flooringCities}
      service={{ name: "Flooring Installation", path: "/flooring", estimateLabel: ESTIMATE }}
      hero={{
        tagline: "LVP • Hardwood • Laminate • Stairs & Transitions",
        badges: ["Licensed & Insured", "Free Consultations", "Fixed-Price Estimates"],
      }}
      introAside={{
        heading: "What We Plan Around",
        items: [
          "LVP, hardwood and laminate options",
          "Carpet removal and subfloor preparation",
          "Stairs, transitions and baseboards",
          "Furniture and room-by-room access",
        ],
      }}
      offer={
        <>
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <Reveal className="text-center mb-12 max-w-2xl mx-auto">
                <Eyebrow>Flooring Materials</Eyebrow>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">LVP, Hardwood or Laminate</h2>
                <p className="text-foreground-muted text-lg">The right floor depends on the room, the subfloor and how your household uses the space.</p>
              </Reveal>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {city.materials.map((material, index) => (
                  <Reveal key={material.title} delay={index * 0.08} className="card-premium rounded-2xl p-8">
                    <h3 className="text-xl font-serif font-semibold text-gold mb-3">{material.title}</h3>
                    <p className="text-foreground-muted leading-relaxed">{material.text}</p>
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
      relatedHeading="Often Done With New Floors"
      professionals={{
        question: "Are you a flooring installer?",
        link: `Get flooring jobs in ${city.name} on DayHand`,
      }}
      closing={{
        heading: `Get Your Free Flooring Estimate in ${city.name}`,
        text: "Tell us which rooms you want to update and what is on the floor today. The estimate is free.",
      }}
    />
  );
};
