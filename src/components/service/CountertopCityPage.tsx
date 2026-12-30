import { Check } from "lucide-react";
import { CityEstimateButton, CityPage } from "@/components/service/CityPage";
import { Eyebrow, Photo, Reveal } from "@/components/service/ServicePage";
import { countertopCities } from "@/data/countertopCities";
import type { CityContent } from "@/data/cityContent";
import { getServicePage } from "@/data/servicePages";
import granite1 from "@/assets/gallery/countertop-granite-1.jpg";

const ESTIMATE = "Get Free Countertop Estimate";

/** One Granite & Quartz Countertops city page. Local copy comes from src/data/countertopCities.ts. */
export const CountertopCityPage = ({ city }: { city: CityContent }) => {
  // Scope tiers, process and real photos are the /countertops page's own.
  const mother = getServicePage("countertops");
  const gallery = typeof mother.gallery === "object" ? mother.gallery : undefined;

  return (
    <CityPage
      city={city}
      cities={countertopCities}
      service={{ name: "Granite & Quartz Countertops", path: "/countertops", estimateLabel: ESTIMATE }}
      hero={{
        image: { src: granite1, alt: "Large granite island with dramatic veining" },
        tagline: "Granite • Quartz • Islands • Vanity Tops",
        badges: ["Licensed & Insured", "Free Consultations", "Fixed-Price Estimates"],
      }}
      introAside={{
        heading: "Countertop Materials & Details",
        items: [
          "Natural granite and engineered quartz",
          "Kitchen perimeters, islands and vanities",
          "Sink and cooktop cutouts",
          "Waterfall edges and seating overhangs",
        ],
      }}
      offer={
        <section className="py-20 bg-background">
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
      }
      process={{ heading: "Template, Fabrication and Install Day", steps: mother.process.steps }}
      photos={{
        heading: "Countertop Projects",
        intro: gallery?.intro ?? "",
        content: gallery?.photos && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {gallery.photos.map((photo, index) => (
              <Reveal key={photo.src} delay={(index % 4) * 0.05}>
                <Photo photo={photo} />
              </Reveal>
            ))}
          </div>
        ),
      }}
      relatedHeading="Often Done With New Countertops"
      professionals={{
        question: "Are you a countertop installer?",
        link: `Get countertop jobs in ${city.name} on DayHand`,
      }}
      closing={{
        heading: `Get Your Free Countertop Estimate in ${city.name}`,
        text: "Tell us about your kitchen, island or vanity and we will schedule a time to measure.",
      }}
    />
  );
};
