import { CityPage } from "@/components/service/CityPage";
import { Eyebrow, Reveal } from "@/components/service/ServicePage";
import { RemodelGallery } from "@/components/gallery/RemodelGallery";
import { BATHROOM_PRICE_RANGE } from "@/data/bathroomCities";
import { KITCHEN_PRICE_RANGE } from "@/data/kitchenCities";
import { remodelProcess, renovationCities, type RenovationCity } from "@/data/renovationCities";
// Real project photo from the /remodel gallery.
import luxuryAfter1 from "@/assets/gallery/kitchen-luxury-after-1.jpg";

const ESTIMATE = "Get Free Renovation Estimate";

/** One Full Home Renovation city page. Local copy comes from src/data/renovationCities.ts; the mother page is /remodel. */
export const RenovationCityPage = ({ city }: { city: RenovationCity }) => (
  <CityPage
    city={city}
    cities={renovationCities}
    service={{
      name: "Full Home Renovation",
      path: "/full-renovation",
      estimateLabel: ESTIMATE,
      mother: { path: "/remodel", label: "See our remodeling services and project gallery" },
    }}
    hero={{
      image: { src: luxuryAfter1, alt: "Completed luxury kitchen with marble countertops" },
      tagline: "Kitchen • Bathrooms • Flooring • Painting",
      badges: ["Licensed & Insured", "Free Consultations", "Fixed-Price Estimates"],
    }}
    introAside={{
      heading: "What a Whole-Home Project Covers",
      items: ["Kitchen remodeling", "Bathroom remodeling", "Flooring through the house", "Drywall, tile and interior painting"],
    }}
    offer={
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <Reveal className="text-center mb-12 max-w-2xl mx-auto">
            <Eyebrow>Project Scope</Eyebrow>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">The Phases of a Whole-Home Project</h2>
            <p className="text-foreground-muted text-lg">Every full renovation moves through the same four phases. What each one involves depends on the house.</p>
          </Reveal>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {city.phases.map((phase, index) => (
              <li key={phase.title}>
                <Reveal delay={index * 0.06} className="card-premium rounded-2xl p-6 h-full">
                  <p className="text-gold/60 text-sm font-semibold tracking-[0.2em] mb-2">PHASE {index + 1}</p>
                  <h3 className="text-xl font-serif font-semibold text-gold mb-3">{phase.title}</h3>
                  <p className="text-foreground-muted text-sm leading-relaxed">{phase.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          {/* Approved component ranges only: no whole-home total is ever stated. */}
          <Reveal className="max-w-3xl mx-auto mt-10 rounded-xl border border-gold/30 bg-gold/5 px-6 py-5 text-center">
            <p className="text-foreground leading-relaxed mb-3">
              The cost of a whole-home renovation depends on which rooms are in the project, so it is set in your free estimate. As examples of two components:
            </p>
            <p className="text-foreground-muted leading-relaxed">{KITCHEN_PRICE_RANGE}</p>
            <p className="text-foreground-muted leading-relaxed mt-2">{BATHROOM_PRICE_RANGE}</p>
          </Reveal>
        </div>
      </section>
    }
    process={{ heading: "From Consultation to Completion", steps: remodelProcess }}
    gallery={<RemodelGallery />}
    relatedHeading="The Services Inside a Full Renovation"
    professionals={{
      question: "Are you a contractor or tradesperson?",
      link: `Get renovation work in ${city.name} on DayHand`,
    }}
    closing={{
      heading: `Plan Your Full Home Renovation in ${city.name}`,
      text: "Tell us which rooms are in the project and whether you want it built at once or in phases. The estimate is free.",
    }}
  />
);
