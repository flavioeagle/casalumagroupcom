import { Check } from "lucide-react";
import { CityEstimateButton, CityPage } from "@/components/service/CityPage";
import { Eyebrow, Photo, Reveal } from "@/components/service/ServicePage";
import {
  KITCHEN_PRICE_RANGE,
  kitchenCities,
  kitchenPackages,
  kitchenProcess,
  type KitchenCity,
} from "@/data/kitchenCities";

// Real project photos from the /remodel gallery.
import luxuryBefore1 from "@/assets/gallery/kitchen-luxury-before-1.jpg";
import luxuryAfter1 from "@/assets/gallery/kitchen-luxury-after-1.jpg";
import luxuryAfter4 from "@/assets/gallery/kitchen-luxury-after-4.jpg";
import darkCabinetBefore1 from "@/assets/gallery/dark-cabinet-before-1.jpg";
import darkCabinetAfter1 from "@/assets/gallery/dark-cabinet-after-1.jpg";
import whiteAfter1 from "@/assets/gallery/kitchen-white-after-1.jpg";

const ESTIMATE = "Get Free Kitchen Estimate";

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

/** One Kitchen Remodeling city page. Local copy comes from src/data/kitchenCities.ts. */
export const KitchenCityPage = ({ city }: { city: KitchenCity }) => (
  <CityPage
    city={city}
    cities={kitchenCities}
    service={{ name: "Kitchen Remodeling", path: "/kitchen-remodel", estimateLabel: ESTIMATE }}
    hero={{
      image: { src: luxuryAfter1, alt: "Completed luxury kitchen with marble countertops" },
      tagline: "Cabinets • Quartz Countertops • Full Kitchen Remodeling",
      badges: ["Licensed", "Insured", "Professional Installation"],
    }}
    introAside={{ heading: `Where We Work in ${city.name}`, items: city.areas ?? [], pins: true }}
    offer={
      // Same names, prices and inclusions as /kitchen-remodel.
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
                  <CityEstimateButton label={ESTIMATE} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    }
    process={{ heading: "How a Kitchen Remodel Runs", steps: kitchenProcess }}
    photos={{
      heading: "Kitchen Projects, Start to Finish",
      intro: "Photos from CasaLuma kitchen projects, during installation and completed.",
      content: (
        <>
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
        </>
      ),
    }}
    relatedHeading="Often Done With a Kitchen"
    professionals={{
      question: "Are you a carpenter, cabinet installer or countertop installer?",
      link: `Get kitchen jobs in ${city.name} on DayHand`,
    }}
    closing={{
      heading: `Get Your Free Kitchen Estimate in ${city.name}`,
      text: "Tell us about your kitchen and we will schedule your consultation.",
    }}
  />
);
