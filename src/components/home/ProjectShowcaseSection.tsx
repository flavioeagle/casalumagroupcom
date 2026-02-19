import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Kitchen projects
import kitchenLuxuryBefore from "@/assets/gallery/kitchen-luxury-before-1.jpg";
import kitchenLuxuryAfter from "@/assets/gallery/kitchen-luxury-after-1.jpg";
import kitchenWhiteAfter from "@/assets/gallery/kitchen-white-after-1.jpg";
import darkCabinetBefore from "@/assets/gallery/dark-cabinet-before-1.jpg";
import darkCabinetAfter from "@/assets/gallery/dark-cabinet-after-1.jpg";

// Bathroom projects
import bathroomTileBefore from "@/assets/gallery/bathroom-tile-before-1.jpg";
import bathroomMarbleAfter from "@/assets/gallery/bathroom-marble-after-1.jpg";
import bathroomTileBefore2 from "@/assets/gallery/bathroom-tile-before-2.jpg";
import bathroomMarbleFull from "@/assets/gallery/bathroom-marble-full-1.jpg";

const kitchenProjects = [
  {
    title: "Luxury Open-Concept Kitchen",
    location: "Buckhead, Atlanta",
    description: "Full gut renovation transforming a dated galley into a bright, open-concept kitchen with custom cabinetry and waterfall island.",
    before: kitchenLuxuryBefore,
    after: kitchenLuxuryAfter,
  },
  {
    title: "Modern White Kitchen",
    location: "Sandy Springs, GA",
    description: "Crisp white shaker cabinets, quartz countertops, and a herringbone backsplash elevate this family kitchen to magazine quality.",
    before: null,
    after: kitchenWhiteAfter,
  },
  {
    title: "Dark Cabinet Kitchen Refresh",
    location: "Alpharetta, GA",
    description: "Rich espresso cabinetry, brushed gold hardware, and new lighting transforms this space into a bold, contemporary kitchen.",
    before: darkCabinetBefore,
    after: darkCabinetAfter,
  },
];

const bathroomProjects = [
  {
    title: "Spa-Style Primary Bathroom",
    location: "Brookhaven, Atlanta",
    description: "Complete transformation with floor-to-ceiling marble tile, freestanding soaking tub, and frameless glass shower enclosure.",
    before: bathroomTileBefore,
    after: bathroomMarbleAfter,
  },
  {
    title: "Master Bath Full Renovation",
    location: "Vinings, GA",
    description: "Bold tile work, double vanity upgrade, and custom lighting turn a builder-grade bathroom into a luxury retreat.",
    before: bathroomTileBefore2,
    after: bathroomMarbleFull,
  },
];

type Project = {
  title: string;
  location?: string;
  description: string;
  before: string | null;
  after: string;
};

const ProjectCard = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  const hasBefore = !!project.before;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      className="group"
      style={{
        background: "hsl(var(--background-deep))",
        border: "1px solid hsl(var(--gold) / 0.12)",
      }}
    >
      {/* Images */}
      <div className={`relative overflow-hidden ${hasBefore ? 'grid grid-cols-2' : ''}`} style={{ height: "220px" }}>
        {hasBefore && (
          <>
            {/* Before */}
            <div className="relative overflow-hidden">
              <img
                src={project.before!}
                alt={`${project.title} - Before`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0" style={{ background: "hsl(var(--background-dark) / 0.35)" }} />
              <span
                className="absolute bottom-2 left-2 text-[9px] font-bold tracking-[0.25em] uppercase px-2 py-0.5"
                style={{
                  background: "hsl(var(--background-dark) / 0.85)",
                  color: "hsl(var(--foreground) / 0.7)",
                  backdropFilter: "blur(4px)",
                }}
              >
                Before
              </span>
            </div>
            {/* Center divider */}
            <div
              className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px z-10 pointer-events-none"
              style={{ background: "hsl(var(--gold) / 0.5)" }}
            />
          </>
        )}

        {/* After / Single image */}
        <div className="relative overflow-hidden w-full h-full">
          <img
            src={project.after}
            alt={`${project.title}${hasBefore ? ' - After' : ''}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {hasBefore && (
            <span
              className="absolute bottom-2 right-2 text-[9px] font-bold tracking-[0.25em] uppercase px-2 py-0.5"
              style={{
                background: "hsl(var(--gold) / 0.9)",
                color: "hsl(var(--background-dark))",
              }}
            >
              After
            </span>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h4 className="text-foreground font-serif text-base leading-snug">{project.title}</h4>
          {project.location && (
            <span className="text-[10px] tracking-wider uppercase shrink-0 mt-0.5" style={{ color: "hsl(var(--gold) / 0.7)" }}>
              {project.location}
            </span>
          )}
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "hsl(var(--foreground) / 0.55)" }}>
          {project.description}
        </p>
      </div>
    </motion.div>
  );
};

export const ProjectShowcaseSection = () => {
  return (
    <section className="py-24" style={{ background: "hsl(var(--background))" }} id="projects">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span
            className="text-xs font-semibold tracking-[0.3em] uppercase block mb-4"
            style={{ color: "hsl(var(--gold))" }}
          >
            Our Work
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-5 leading-tight">
            Real Transformations.{" "}
            <span className="italic font-normal" style={{ color: "hsl(var(--gold))" }}>
              Not Promises.
            </span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "hsl(var(--foreground) / 0.55)" }}>
            Every project is managed directly by our team—from design to final walkthrough.
          </p>
        </motion.div>

        {/* Kitchen Projects */}
        <div className="mb-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-8 h-px" style={{ background: "hsl(var(--gold))" }} />
            <h3
              className="text-sm font-bold tracking-[0.25em] uppercase"
              style={{ color: "hsl(var(--gold))" }}
            >
              Kitchen Remodeling
            </h3>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {kitchenProjects.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </div>

        {/* Bathroom Projects */}
        <div className="mb-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-8 h-px" style={{ background: "hsl(var(--gold))" }} />
            <h3
              className="text-sm font-bold tracking-[0.25em] uppercase"
              style={{ color: "hsl(var(--gold))" }}
            >
              Bathroom Remodeling
            </h3>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            {bathroomProjects.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-4"
        >
          <Button asChild variant="outline" className="rounded-none border-gold/40 text-gold hover:bg-gold/10 px-8">
            <Link to="/remodel" className="flex items-center gap-2 tracking-widest uppercase text-xs">
              View Full Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
