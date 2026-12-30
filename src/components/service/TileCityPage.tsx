import { Check } from "lucide-react";
import { CityEstimateButton, CityPage } from "@/components/service/CityPage";
import { Eyebrow, Photo, Reveal } from "@/components/service/ServicePage";
import { tileCities, type TileCity } from "@/data/tileCities";
import { getServicePage, type ServicePhoto } from "@/data/servicePages";
import bathroomTileBefore1 from "@/assets/gallery/bathroom-tile-before-1.jpg";
import bathroomTileBefore2 from "@/assets/gallery/bathroom-tile-before-2.jpg";

const ESTIMATE = "Get Free Tile Estimate";

const tilePhotos: ServicePhoto[] = [
  {
    src: bathroomTileBefore1,
    alt: "Existing tile shower enclosure in a real bathroom project",
    caption: "Existing tile shower enclosure",
  },
  {
    src: bathroomTileBefore2,
    alt: "Existing tiled tub surround in a real bathroom project",
    caption: "Existing tiled tub surround",
  },
];

/** One Tile & Porcelain Installation city page. Local copy comes from src/data/tileCities.ts. */
export const TileCityPage = ({ city }: { city: TileCity }) => {
  // Scope tiers and process are the /tile-porcelain page's own.
  const mother = getServicePage("tile-porcelain");

  return (
    <CityPage
      city={city}
      cities={tileCities}
      service={{ name: "Tile & Porcelain Installation", path: "/tile-porcelain", estimateLabel: ESTIMATE }}
      hero={{
        tagline: "Showers • Backsplashes • Tile Floors • Waterproofing",
        badges: ["Licensed & Insured", "Free Consultations", "Fixed-Price Estimates"],
      }}
      introAside={{
        heading: "Tile Applications",
        items: [
          "Shower walls, floors and wet-area waterproofing",
          "Kitchen and bathroom backsplashes",
          "Bathroom, laundry and entry floors",
          "Layout, cuts, grout and transitions",
        ],
      }}
      offer={
        <>
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <Reveal className="text-center mb-12 max-w-2xl mx-auto">
                <Eyebrow>Tile Applications</Eyebrow>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Showers, Backsplashes and Floors</h2>
                <p className="text-foreground-muted text-lg">The right tile assembly depends on the room, the surface underneath and how the space is used.</p>
              </Reveal>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {city.applications.map((application, index) => (
                  <Reveal key={application.title} delay={index * 0.08} className="card-premium rounded-2xl p-8">
                    <h3 className="text-xl font-serif font-semibold text-gold mb-3">{application.title}</h3>
                    <p className="text-foreground-muted leading-relaxed">{application.text}</p>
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
      photos={{
        heading: "Real Tile Project Photos",
        intro: "Photos from a real bathroom project showing the existing tile shower and tub surround before the finishes were updated.",
        content: (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {tilePhotos.map((photo, index) => (
              <Reveal key={photo.src} delay={index * 0.08}>
                <Photo photo={photo} portrait />
              </Reveal>
            ))}
          </div>
        ),
      }}
      relatedHeading="Often Done With Tile Work"
      professionals={{
        question: "Are you a tile setter?",
        link: `Get tile jobs in ${city.name} on DayHand`,
      }}
      closing={{
        heading: `Get Your Free Tile Estimate in ${city.name}`,
        text: "Tell us which shower, backsplash or floor you want to update and whether you have chosen the tile. The estimate is free.",
      }}
    />
  );
};
