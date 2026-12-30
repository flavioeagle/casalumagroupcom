/**
 * Content for the service "mother" pages rendered by
 * src/components/service/ServicePage.tsx. One entry per page; copy is unique
 * per service. Head tags live in src/seo/routes.ts.
 *
 * Content rules (from the owner):
 * - Prices: only bathroom ($8,000–$25,000) and drywall ($500–$3,000) ranges.
 *   Every other page uses scope tiers with no prices.
 * - Photos: only real project photos from src/assets/gallery. A page without
 *   real photos of that work has no gallery.
 */
import bathroomTileBefore1 from "@/assets/gallery/bathroom-tile-before-1.jpg";
import bathroomTileBefore2 from "@/assets/gallery/bathroom-tile-before-2.jpg";
import bathroomMarbleAfter1 from "@/assets/gallery/bathroom-marble-after-1.jpg";
import bathroomMarbleTub1 from "@/assets/gallery/bathroom-marble-tub-1.jpg";
import bathroomMarbleFull1 from "@/assets/gallery/bathroom-marble-full-1.jpg";
import farmhouse1 from "@/assets/gallery/countertop-farmhouse-1.jpg";
import quartz1 from "@/assets/gallery/countertop-quartz-1.jpg";
import quartz2 from "@/assets/gallery/countertop-quartz-2.jpg";
import granite1 from "@/assets/gallery/countertop-granite-1.jpg";
import granite2 from "@/assets/gallery/countertop-granite-2.jpg";
import rustic1 from "@/assets/gallery/kitchen-rustic-1.jpg";
import rustic3 from "@/assets/gallery/kitchen-rustic-3.jpg";
import custom4 from "@/assets/gallery/kitchen-custom-4.jpg";
import windowsComplete1 from "@/assets/gallery/windows-complete-1.jpg";

export const SERVICE_CITIES = [
  "Marietta",
  "Atlanta",
  "Kennesaw",
  "Roswell",
  "Sandy Springs",
  "Smyrna",
  "Woodstock",
  "Acworth",
  "Alpharetta",
  "Decatur",
];

export interface ServicePhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface ServicePageContent {
  /** Taxonomy ID (matches service_id on leads). */
  id: string;
  path: string;
  /** Short name used in links, headings and JSON-LD. */
  name: string;
  schemaDescription: string;
  hero: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    text: string;
    image?: { src: string; alt: string };
  };
  intro?: { eyebrow: string; heading: string; paragraphs: string[]; points: string[] };
  /** Card grid of individual services (used by /windows). */
  cards?: { heading: string; accent: string; items: { title: string; description: string }[] };
  tiers: {
    heading: string;
    intro: string;
    /** Only where the owner approved a price range. */
    priceNote?: string;
    items: { name: string; tagline: string; features: string[] }[];
  };
  process: { heading: string; steps: { title: string; text: string }[] };
  /** "windows" renders the existing WindowsGallery component. */
  gallery?:
    | "windows"
    | {
        heading: string;
        intro: string;
        /** Photos are 3:4 phone shots; show them uncropped. */
        portrait?: boolean;
        pairs?: { before: ServicePhoto; after: ServicePhoto; label: string }[];
        photos?: ServicePhoto[];
      };
  benefits?: { heading: string; accent: string; items: { title: string; description: string }[] };
  faqs: { q: string; a: string }[];
  /** "Are you a {trade}?" */
  trade: string;
  cta: { heading: string; text: string; button: string };
}

export const servicePages: ServicePageContent[] = [
  /* ───────────────────────── Bathroom ───────────────────────── */
  {
    id: "bathroom-remodel",
    path: "/bathroom-remodel",
    name: "Bathroom Remodeling",
    schemaDescription:
      "Bathroom remodeling in Marietta and Greater Atlanta: tub and shower surrounds, walk-in shower conversions, vanities, fixtures and flooring.",
    hero: {
      eyebrow: "Bathroom Remodeling",
      titleLead: "Bathroom Remodeling in",
      titleAccent: "Marietta & Greater Atlanta",
      text: "From replacing a dated tub surround to rebuilding a primary bath, one team handles demolition, fixtures, surfaces and finish work. Bathroom remodels range from $8,000 to $25,000 depending on scope.",
    },
    intro: {
      eyebrow: "How We Think About Bathrooms",
      heading: "A Small Room With a Lot Going On",
      paragraphs: [
        "A bathroom packs plumbing, waterproofing, ventilation, electrical and finish carpentry into the tightest footprint in the house. That is why the order of the work matters as much as the materials you pick.",
        "We start with how the room is used: who showers here, what needs storage, what has to be easier to clean. The scope is built from those answers, so you pay for the changes that matter to you and keep what still works.",
      ],
      points: [
        "Tub and shower surround replacement",
        "Tub-to-walk-in-shower conversions",
        "Vanities, tops, faucets and fixtures",
        "Bathroom flooring and wall finishes",
      ],
    },
    tiers: {
      heading: "Three Levels of Bathroom Remodel",
      intro: "Pick the level closest to what you have in mind. We adjust the details at your in-home visit.",
      priceNote:
        "Bathroom remodels range from $8,000 to $25,000. Where your project lands depends on the size of the room, whether plumbing moves, and the materials you choose.",
      items: [
        {
          name: "Essential",
          tagline: "Refresh the room, keep the layout",
          features: [
            "New vanity, top and faucet",
            "Toilet replacement",
            "New bathroom flooring",
            "Paint, mirror and light fixture swap",
            "Existing tub or shower stays in place",
          ],
        },
        {
          name: "Premium",
          tagline: "Replace the wet area",
          features: [
            "Everything in Essential",
            "Tub or shower surround removed and replaced",
            "New shower valve and trim",
            "Niche, bench or grab bar options",
            "Glass door or enclosure options",
          ],
        },
        {
          name: "Signature",
          tagline: "Rebuild the whole bathroom",
          features: [
            "Demolition back to the walls",
            "Tub-to-shower conversion or layout changes",
            "Floor-to-ceiling surfaces in the wet area",
            "Double vanity and storage options",
            "Lighting and ventilation upgrades",
          ],
        },
      ],
    },
    process: {
      heading: "How a Bathroom Remodel Runs",
      steps: [
        { title: "In-home visit", text: "We measure the room, look at the existing plumbing and talk through how you use the space." },
        { title: "Scope and estimate", text: "You receive a written scope with what stays, what goes and what it costs." },
        { title: "Selections", text: "Surfaces, vanity and fixtures are chosen before demolition, so work does not stall waiting on a decision." },
        { title: "Build and walkthrough", text: "Demolition, rough work, surfaces, fixtures and finish, followed by a walkthrough of the finished room with you." },
      ],
    },
    gallery: {
      heading: "Bathroom Projects",
      portrait: true,
      intro: "Photos from a primary bathroom we upgraded: the original tile shower and tub surround, and the marble surfaces that replaced them.",
      pairs: [
        {
          label: "Tile shower enclosure → marble walk-in shower",
          before: { src: bathroomTileBefore1, alt: "Bathroom with tile shower enclosure before the remodel", caption: "Original tile shower and tub surround" },
          after: { src: bathroomMarbleAfter1, alt: "Marble walk-in shower with bench and grab bar after the remodel", caption: "Custom marble shower with grab bar and bench" },
        },
        {
          label: "Tile tub surround → marble tub surround",
          before: { src: bathroomTileBefore2, alt: "Jetted tub with tile surround before the remodel", caption: "Existing jetted tub with tile and glass shower" },
          after: { src: bathroomMarbleTub1, alt: "Jetted tub with marble surround after the remodel", caption: "Marble surround with jetted soaking tub" },
        },
      ],
      photos: [
        { src: bathroomMarbleFull1, alt: "Full bathroom with marble tub surround and walk-in shower", caption: "Complete bathroom with marble tub surround and walk-in shower" },
      ],
    },
    faqs: [
      {
        q: "What does the $8,000–$25,000 range depend on?",
        a: "Mostly three things: the size of the bathroom, whether any plumbing has to move, and the materials you select for the shower, vanity and floor. Keeping the layout and replacing surfaces sits toward the lower end; a full rebuild with a tub-to-shower conversion sits toward the upper end.",
      },
      {
        q: "Do I need a permit to remodel a bathroom in Georgia?",
        a: "Permit rules are set by your city or county, not statewide. Replacing finishes and fixtures in the same location is commonly treated as cosmetic, while moving plumbing, adding circuits or changing walls usually is not. We go over what your scope is likely to require during the estimate.",
      },
      {
        q: "Can you convert my bathtub into a walk-in shower?",
        a: "Yes. A conversion involves removing the tub, adapting the drain for a shower base, waterproofing the walls and installing the new surround. We check the drain location and the framing at the in-home visit, because those decide how straightforward the conversion is.",
      },
      {
        q: "How long will my bathroom be out of service?",
        a: "It depends on scope. A vanity-and-floor refresh is a much shorter job than a full rebuild with a new shower. We walk you through the expected schedule before work starts so you can plan around the room being unavailable.",
      },
      {
        q: "Can I keep my existing tub or vanity?",
        a: "Often, yes. If a tub, vanity or floor is in good condition, it can stay and the work happens around it. In the project shown above, the jetted tub stayed and its surround was replaced.",
      },
      {
        q: "How does the estimate work?",
        a: "Request a free estimate, and we visit the home, take measurements and review the room with you. You then receive a written scope and price for the work discussed.",
      },
    ],
    trade: "plumber or tile setter",
    cta: {
      heading: "Plan Your Bathroom Remodel",
      text: "Tell us about the room and what you want to change. The estimate is free.",
      button: "Get Free Estimate",
    },
  },

  /* ───────────────────────── Countertops ───────────────────────── */
  {
    id: "countertops",
    path: "/countertops",
    name: "Countertops",
    schemaDescription:
      "Granite and quartz countertop fabrication and installation for kitchens, islands and vanities in Marietta and Greater Atlanta.",
    hero: {
      eyebrow: "Countertops & Stone Work",
      titleLead: "Granite & Quartz Countertops in",
      titleAccent: "Marietta & Greater Atlanta",
      text: "New stone tops for kitchens, islands and vanities, measured to your cabinets and installed with the sink cutouts, edges and seams planned in advance.",
      image: { src: granite1, alt: "Large granite island with dramatic veining" },
    },
    intro: {
      eyebrow: "Stone, Measured to Your Kitchen",
      heading: "The Surface You Touch Every Day",
      paragraphs: [
        "Countertops are the part of a kitchen that takes the most contact: hot pans, knives, homework, coffee. The stone you choose decides how it looks; the measuring and installation decide how it lives.",
        "Tops are templated against the cabinets as they actually sit in your home, including out-of-square walls and the exact sink and cooktop positions. That is what keeps seams tight and overhangs even.",
      ],
      points: [
        "Granite and quartz tops",
        "Kitchen perimeters, islands and bar tops",
        "Undermount and farmhouse sink cutouts",
        "Bathroom vanity tops",
      ],
    },
    tiers: {
      heading: "Countertop Scope Options",
      intro: "Countertop pricing depends on your measurements and the slab you choose, so these tiers describe scope. Your free estimate puts a number on it.",
      items: [
        {
          name: "Essential",
          tagline: "Replace the tops",
          features: [
            "Removal of existing countertops",
            "Template of your cabinet layout",
            "Granite or quartz with a standard edge",
            "Undermount sink cutout",
            "Installation on your existing cabinets",
          ],
        },
        {
          name: "Premium",
          tagline: "Tops plus the details around them",
          features: [
            "Everything in Essential",
            "Island or peninsula top",
            "Upgraded edge profile",
            "Farmhouse sink or cooktop cutouts",
            "Tile backsplash to finish the wall",
          ],
        },
        {
          name: "Signature",
          tagline: "Stone as the centerpiece",
          features: [
            "Slabs with dramatic veining",
            "Waterfall edge on the island",
            "Full-height stone backsplash",
            "Bar-height or seating overhangs",
            "Coordinated with cabinet changes",
          ],
        },
      ],
    },
    process: {
      heading: "From Slab to Installed Countertop",
      steps: [
        { title: "Visit and measurements", text: "We look at your cabinets and layout and talk through granite versus quartz for how you cook." },
        { title: "Material and edge selection", text: "You choose the stone, the edge profile and the sink style; the estimate is written around those choices." },
        { title: "Template and fabrication", text: "A precise template of your cabinets is made, and the tops are cut and finished to it." },
        { title: "Installation", text: "Old tops come out, new tops are set and leveled, seams are joined and the sink is mounted." },
      ],
    },
    gallery: {
      heading: "Countertop Projects",
      intro: "Granite and quartz tops we have installed.",
      photos: [
        { src: granite1, alt: "Large granite island with dramatic veining", caption: "Premium granite island with waterfall veining" },
        { src: quartz1, alt: "Kitchen with white quartz countertops", caption: "White quartz with blue painted cabinets" },
        { src: quartz2, alt: "Kitchen with white quartz island", caption: "White quartz L-shaped island with undermount sink" },
        { src: granite2, alt: "Granite island countertop installation", caption: "Polished granite island with natural stone pattern" },
        { src: farmhouse1, alt: "Kitchen island with farmhouse sink", caption: "Gray granite with farmhouse apron sink" },
        { src: rustic1, alt: "Kitchen with granite countertop and sink", caption: "Granite countertops with undermount sink" },
        { src: rustic3, alt: "Kitchen island with bar seating", caption: "Large island with granite and bar seating" },
        { src: custom4, alt: "Gray granite countertops installation", caption: "Gray granite with waterfall edge detail" },
      ],
    },
    faqs: [
      {
        q: "Granite or quartz: which is right for my kitchen?",
        a: "Granite is natural stone, so every slab is one of a kind, and it tolerates heat well; it is typically sealed from time to time. Quartz is engineered, non-porous and consistent in pattern, and it does not need sealing, but its resins can be damaged by very hot cookware. If you want a unique slab, look at granite; if you want low upkeep and a uniform look, look at quartz.",
      },
      {
        q: "Can new countertops go on my existing cabinets?",
        a: "In most kitchens, yes, as long as the cabinets are solid and level. We check that at the visit, because stone needs continuous, even support.",
      },
      {
        q: "Will my countertop have seams?",
        a: "It depends on the length of your runs and the size of the slab. L-shaped layouts and long perimeters usually need at least one seam. Seam locations are planned at the template stage so they fall where they are least noticeable.",
      },
      {
        q: "How long will I be without a working kitchen sink?",
        a: "The tops are templated and fabricated before the old ones are removed wherever possible, which keeps the gap short. Installation itself is usually the quickest part of the job. We tell you what to expect for your layout before work is scheduled.",
      },
      {
        q: "Do I need a permit to replace countertops?",
        a: "Swapping countertops in the same layout is generally considered cosmetic work. Requirements come from your city or county, and they change if plumbing or electrical is being moved at the same time.",
      },
      {
        q: "How is a countertop estimate calculated?",
        a: "From the measured square footage of your tops, the material you pick, the edge profile and the number of cutouts for sinks and cooktops. The estimate is free and based on measurements taken in your home.",
      },
    ],
    trade: "countertop installer",
    cta: {
      heading: "Get a Countertop Estimate",
      text: "Send us your layout or a few photos of your kitchen and we will schedule a time to measure.",
      button: "Get Free Estimate",
    },
  },

  /* ───────────────────────── Flooring ───────────────────────── */
  {
    id: "flooring",
    path: "/flooring",
    name: "Flooring Installation",
    schemaDescription:
      "Flooring installation and repairs in Marietta and Greater Atlanta, including luxury vinyl plank (LVP), subfloor preparation, baseboards and transitions.",
    hero: {
      eyebrow: "Flooring Installation",
      titleLead: "Flooring Installation in",
      titleAccent: "Marietta & Greater Atlanta",
      text: "Luxury vinyl plank and flooring repairs, installed over a properly prepared subfloor with clean transitions, trim and doorways.",
    },
    intro: {
      eyebrow: "Below the Surface",
      heading: "A Floor Is Only as Good as What's Under It",
      paragraphs: [
        "Most flooring problems — hollow spots, gaps opening at the seams, planks that click when you walk — trace back to the subfloor, not the plank. Leveling and preparation are part of the job, not an extra.",
        "Luxury vinyl plank is our core flooring offering: it handles kitchens, baths, pets and kids, and it can run through connected rooms without a break. The edges are finished with baseboard, quarter round and transitions that match the rest of the house.",
      ],
      points: [
        "Luxury vinyl plank (LVP) installation",
        "Flooring repairs",
        "Subfloor preparation and leveling",
        "Baseboards, quarter round and transitions",
      ],
    },
    tiers: {
      heading: "Flooring Scope Options",
      intro: "Flooring is priced from your measured square footage and the condition of the subfloor, so these tiers describe scope. Your free estimate gives you the number.",
      items: [
        {
          name: "Essential",
          tagline: "One room or one area",
          features: [
            "LVP installed in a single room or area",
            "Installation over a sound, level subfloor",
            "Transitions at doorways",
            "Quarter round at existing baseboards",
          ],
        },
        {
          name: "Premium",
          tagline: "A whole level, done as one floor",
          features: [
            "Multiple connected rooms on one level",
            "Removal and disposal of old flooring",
            "Subfloor leveling and repairs",
            "New baseboards or quarter round",
            "Door trim undercut for a clean fit",
          ],
        },
        {
          name: "Signature",
          tagline: "The whole home, stairs included",
          features: [
            "Flooring throughout the home",
            "Stairs with matching treads and nosing",
            "Plank direction planned room to room",
            "Flush transitions to tile and other floors",
            "Baseboards replaced throughout",
          ],
        },
      ],
    },
    process: {
      heading: "How a Flooring Project Runs",
      steps: [
        { title: "Measure and inspect", text: "We measure each room and check the existing floor and subfloor for moisture, dips and squeaks." },
        { title: "Product and layout", text: "You choose the plank; we plan the direction, starting wall and where transitions will sit." },
        { title: "Removal and preparation", text: "Old flooring comes up where needed and the subfloor is repaired and leveled." },
        { title: "Installation and trim", text: "Planks go down, then baseboards, quarter round and transitions are installed and the rooms are cleaned up." },
      ],
    },
    faqs: [
      {
        q: "Is LVP really waterproof?",
        a: "Most luxury vinyl plank is waterproof at the plank level, which means spills and wet shoes will not swell it the way they do laminate or hardwood. Water that gets under the floor at the edges can still affect the subfloor, so perimeter details matter in kitchens and bathrooms.",
      },
      {
        q: "Can new flooring be installed over my existing floor?",
        a: "Sometimes. LVP can go over some hard, flat surfaces such as sheet vinyl or tile in good condition. Carpet always comes out, and anything loose, uneven or damp has to be dealt with first. We check this when we measure.",
      },
      {
        q: "How soon can I walk on the new floor and move furniture back?",
        a: "Click-together floating plank can be walked on as soon as it is installed. Glue-down products need the adhesive to set first, following the manufacturer's instructions. We tell you which applies to the product you choose.",
      },
      {
        q: "Do you install flooring other than LVP?",
        a: "LVP is our core flooring offering. Tile and porcelain floors are covered on our Tile & Porcelain page. For other materials, tell us what you have in mind when you request your estimate.",
      },
      {
        q: "Do I need a permit to replace flooring?",
        a: "Replacing floor coverings is generally treated as cosmetic work. Requirements are set by your city or county, and some condominiums and HOAs have their own rules about flooring and underlayment.",
      },
      {
        q: "How is a flooring estimate calculated?",
        a: "From the measured square footage plus an allowance for cuts and waste, the amount of removal and subfloor preparation, and the trim work at the edges. The estimate is free.",
      },
    ],
    trade: "flooring installer",
    cta: {
      heading: "Get a Flooring Estimate",
      text: "Tell us which rooms you want to do and what is on the floor today.",
      button: "Get Free Estimate",
    },
  },

  /* ───────────────────────── Tile & Porcelain ───────────────────────── */
  {
    id: "tile-porcelain",
    path: "/tile-porcelain",
    name: "Tile & Porcelain Installation",
    schemaDescription:
      "Tile and porcelain installation in Marietta and Greater Atlanta: kitchen backsplashes, shower walls, and bathroom and entry floors.",
    hero: {
      eyebrow: "Tile & Porcelain",
      titleLead: "Tile & Porcelain Installation in",
      titleAccent: "Marietta & Greater Atlanta",
      text: "Backsplashes, showers and floors set on a properly prepared surface, with the layout, cuts and grout lines decided before the first tile goes down.",
    },
    intro: {
      eyebrow: "Layout First",
      heading: "Tile Is Permanent. The Layout Should Be Deliberate.",
      paragraphs: [
        "Once tile is set, every decision is on display for years: where the pattern starts, how the cuts land at the edges, whether the grout lines meet at the corner. Those are settled on paper and with a dry layout, not improvised on the wall.",
        "What is behind the tile matters just as much. Flat substrates keep large tiles from lipping, and in wet areas the waterproofing layer, not the tile, is what keeps water out of the wall.",
      ],
      points: [
        "Kitchen and bathroom backsplashes",
        "Shower walls and shower floors",
        "Bathroom, laundry and entry floors",
        "Ceramic and porcelain tile",
      ],
    },
    tiers: {
      heading: "Tile Scope Options",
      intro: "Tile work is priced from the area, the tile and the pattern, so these tiers describe scope. Your free estimate gives you the number.",
      items: [
        {
          name: "Essential",
          tagline: "A backsplash or a small floor",
          features: [
            "Kitchen or bathroom backsplash",
            "Or one small floor area",
            "Straight or offset layout",
            "Grout, caulk and finished edges",
          ],
        },
        {
          name: "Premium",
          tagline: "A tiled shower or a full bathroom",
          features: [
            "Removal of existing tile",
            "Substrate preparation and waterproofing in wet areas",
            "Shower walls and floor, or the full bathroom floor",
            "Niche and bench options",
            "Trim profiles at exposed edges",
          ],
        },
        {
          name: "Signature",
          tagline: "Large format and pattern work",
          features: [
            "Large-format porcelain",
            "Herringbone and other patterned layouts",
            "Floor-to-ceiling tiled walls",
            "Multiple areas in one project",
            "Transitions matched to adjoining floors",
          ],
        },
      ],
    },
    process: {
      heading: "How a Tile Project Runs",
      steps: [
        { title: "Visit and measurements", text: "We measure the area and check what the tile will be set on: wall board, subfloor or existing tile." },
        { title: "Tile and layout plan", text: "You choose the tile and grout color; we plan the pattern, the starting point and where cuts will fall." },
        { title: "Preparation", text: "Old tile is removed where needed, surfaces are flattened and wet areas are waterproofed." },
        { title: "Setting, grout and finish", text: "Tile is set and allowed to cure, then grouted, caulked at the changes of plane and cleaned." },
      ],
    },
    faqs: [
      {
        q: "What is the difference between porcelain and ceramic tile?",
        a: "Porcelain is denser and absorbs less water, which makes it the usual choice for floors, showers and high-traffic areas. Ceramic is lighter and easier to cut, and works well on walls and backsplashes.",
      },
      {
        q: "Can you tile over my existing tile?",
        a: "Sometimes, if the old tile is firmly bonded, flat and not in a wet area that needs new waterproofing. Tiling over adds height, which affects door clearances, transitions and fixtures, so removal is often the better route. We assess this at the visit.",
      },
      {
        q: "How is a shower waterproofed before it is tiled?",
        a: "Tile and grout are not waterproof on their own. A waterproofing layer is installed over the shower walls and floor before any tile is set, and the tile goes on top of it.",
      },
      {
        q: "How soon can I use the shower or walk on the floor?",
        a: "Tile adhesive and grout need time to cure, and the wait depends on the products used. We tell you when the area can take foot traffic and when a shower can get wet.",
      },
      {
        q: "How much extra tile should be ordered?",
        a: "Some overage is always needed for cuts and breakage, and more for diagonal or herringbone patterns than for a straight layout. Keeping a few spare tiles from the same batch is also worthwhile for future repairs, since colors vary between production runs.",
      },
      {
        q: "How is a tile estimate calculated?",
        a: "From the measured area, the size and type of tile, the pattern, and the preparation the surface needs. The estimate is free.",
      },
    ],
    trade: "tile setter",
    cta: {
      heading: "Get a Tile Estimate",
      text: "Tell us where the tile is going and whether you have already chosen it.",
      button: "Get Free Estimate",
    },
  },

  /* ───────────────────────── Painting ───────────────────────── */
  {
    id: "painting",
    path: "/painting",
    name: "Interior Painting",
    schemaDescription:
      "Interior painting in Marietta and Greater Atlanta: walls, ceilings, trim and doors, with surface preparation before paint.",
    hero: {
      eyebrow: "Interior Painting",
      titleLead: "Interior Painting in",
      titleAccent: "Marietta & Greater Atlanta",
      text: "Walls, ceilings, trim and doors painted with premium finishes and meticulous surface preparation.",
    },
    intro: {
      eyebrow: "Preparation Comes First",
      heading: "The Finish Shows the Prep",
      paragraphs: [
        "Paint does not hide a wall; it highlights it. Nail pops, old patches and rough caulk lines all read through a fresh coat, especially in afternoon light. Most of the time on a good paint job is spent before a can is opened.",
        "Holes are filled, repairs are sanded flat, stains are primed and trim is caulked. Then the paint goes on, with cut lines kept straight at ceilings, trim and corners.",
      ],
      points: [
        "Walls and ceilings",
        "Trim, baseboards and interior doors",
        "Accent walls",
        "Patching and priming before paint",
      ],
    },
    tiers: {
      heading: "Painting Scope Options",
      intro: "Painting is priced from the rooms, surfaces and preparation involved, so these tiers describe scope. Your free estimate gives you the number.",
      items: [
        {
          name: "Essential",
          tagline: "Walls in the rooms you choose",
          features: [
            "Walls in selected rooms",
            "Nail holes and minor dings filled",
            "Floors and furniture protected",
            "Clean cut lines at ceilings and trim",
          ],
        },
        {
          name: "Premium",
          tagline: "Walls, ceilings and trim",
          features: [
            "Walls and ceilings",
            "Baseboards, casings and interior doors",
            "Drywall patches sanded and primed",
            "Caulking at trim joints",
            "Sheen chosen room by room",
          ],
        },
        {
          name: "Signature",
          tagline: "The whole interior, with feature walls",
          features: [
            "Full interior repaint",
            "Color changes with primer where needed",
            "Accent walls: shiplap, board and batten or textured finishes",
            "Stairwells and high walls",
            "Final touch-up walkthrough",
          ],
        },
      ],
    },
    process: {
      heading: "How a Painting Project Runs",
      steps: [
        { title: "Walkthrough", text: "We walk the rooms with you, note the repairs needed and confirm which surfaces are being painted." },
        { title: "Colors and sheens", text: "You settle on colors and we agree the sheen for each surface." },
        { title: "Protection and preparation", text: "Floors and furniture are covered; walls are patched, sanded and primed where needed." },
        { title: "Paint and touch-up", text: "Ceilings, walls and trim are painted in sequence, followed by a touch-up pass and cleanup." },
      ],
    },
    faqs: [
      {
        q: "Which paint sheen should go where?",
        a: "Flat hides surface imperfections and is common on ceilings. Eggshell or satin is easier to wipe down, which suits living areas, halls and bedrooms. Semi-gloss stands up to moisture and scrubbing, so it is typical for trim, doors, kitchens and bathrooms.",
      },
      {
        q: "How should I prepare my home before painting starts?",
        a: "Take down wall hangings and move small or fragile items out of the rooms being painted. Larger furniture is moved away from the walls and covered.",
      },
      {
        q: "How soon can I use the room again?",
        a: "Interior paint is typically dry to the touch within hours, so rooms are usable quickly. Paint takes longer than that to cure fully, so go easy on scrubbing or washing the walls for the first few weeks.",
      },
      {
        q: "Can you repair damaged drywall before painting?",
        a: "Yes. Small holes and dings are part of normal preparation. Larger repairs, such as water-damaged sections or cracks that keep returning, are handled as drywall work and then painted.",
      },
      {
        q: "Do I need a permit to paint the inside of my house?",
        a: "Interior painting is cosmetic work and generally does not require a permit.",
      },
      {
        q: "How is a painting estimate calculated?",
        a: "From the number and size of rooms, which surfaces are included (walls, ceilings, trim, doors), the amount of repair and priming needed, and the height of the walls. The estimate is free.",
      },
    ],
    trade: "painter",
    cta: {
      heading: "Get a Painting Estimate",
      text: "Tell us which rooms and surfaces you want painted.",
      button: "Get Free Estimate",
    },
  },

  /* ───────────────────────── Drywall ───────────────────────── */
  {
    id: "drywall-repairs",
    path: "/drywall-repairs",
    name: "Drywall & Repairs",
    schemaDescription:
      "Drywall installation and repairs in Marietta and Greater Atlanta: holes, cracks, water-damaged sections, texture matching and paint-ready finishing.",
    hero: {
      eyebrow: "Drywall & Repairs",
      titleLead: "Drywall Installation & Repairs in",
      titleAccent: "Marietta & Greater Atlanta",
      text: "Holes, cracks, water damage and new drywall for remodels, finished flat and ready for paint. Drywall and repair projects range from $500 to $3,000.",
    },
    intro: {
      eyebrow: "Invisible When It's Done",
      heading: "The Repair You Shouldn't Be Able to Find",
      paragraphs: [
        "A drywall repair has one measure of success: nobody can tell where it was. That comes down to feathering the compound wide enough, sanding it flat and matching the surrounding texture.",
        "We take on the repairs that are too big for a tub of spackle and too small for most contractors to return a call about, as well as new drywall for rooms being remodeled.",
      ],
      points: [
        "Holes, dents and doorknob damage",
        "Cracks at seams and corners",
        "Water-damaged walls and ceilings",
        "New drywall for remodeled rooms",
      ],
    },
    tiers: {
      heading: "Drywall Scope Options",
      intro: "Pick the level closest to your project. We confirm the details when we see the damage.",
      priceNote:
        "Drywall and repair projects range from $500 to $3,000. Where yours lands depends on the size of the area, whether it is a wall or a ceiling, texture matching, and whether painting is included.",
      items: [
        {
          name: "Essential",
          tagline: "Patch and repair",
          features: [
            "Holes, dents and nail pops",
            "Cracks at seams and corners",
            "Compound feathered and sanded flat",
            "Primed, ready for paint",
          ],
        },
        {
          name: "Premium",
          tagline: "Replace damaged sections",
          features: [
            "Damaged drywall cut out and replaced",
            "Water-damaged ceiling and wall sections",
            "Taped, finished and sanded",
            "Texture matched to the surrounding surface",
            "Primed, with painting available",
          ],
        },
        {
          name: "Signature",
          tagline: "Drywall for a whole room",
          features: [
            "New drywall hung on walls or ceilings",
            "Full tape and finish",
            "Corners and openings finished square",
            "Ready for paint, or painted by our team",
          ],
        },
      ],
    },
    process: {
      heading: "How a Drywall Repair Runs",
      steps: [
        { title: "Assessment", text: "We look at the damage and its cause; send photos with your request to speed this up." },
        { title: "Cut out and replace", text: "Damaged material is removed back to solid drywall and new board is fastened in." },
        { title: "Tape, finish and texture", text: "Joints are taped and coated, sanded flat and textured to match the rest of the surface." },
        { title: "Prime and paint", text: "The repair is primed, and painted if painting is part of your scope." },
      ],
    },
    faqs: [
      {
        q: "What decides where my project falls in the $500–$3,000 range?",
        a: "The size and number of repairs, whether they are on a wall or a ceiling, whether a texture has to be matched, and whether painting is included. A few patches sit toward the lower end; replacing water-damaged ceiling sections or drywalling a room sits toward the upper end.",
      },
      {
        q: "Will the patch be visible after it is painted?",
        a: "A properly finished patch is flush with the wall and primed so the paint absorbs evenly. For the repair to disappear completely, the usual recommendation is to repaint the whole wall from corner to corner, because fresh touch-up paint rarely matches paint that has aged on the wall.",
      },
      {
        q: "Can you match my wall or ceiling texture?",
        a: "Common textures such as orange peel and knockdown can be matched closely. Older or heavier ceiling textures are harder to blend, and we will tell you when re-texturing a larger area would give a better result.",
      },
      {
        q: "There is a water stain on my ceiling. Can it just be painted over?",
        a: "Not until the source of the water is fixed. After that, drywall that has softened, sagged or grown mold should be cut out and replaced. Stains on sound drywall are sealed with a stain-blocking primer before painting.",
      },
      {
        q: "Why does a small drywall repair take more than one visit?",
        a: "Joint compound is applied in several thin coats, and each coat has to dry before the next one goes on and before sanding. Rushing that step is what causes patches to show through later.",
      },
      {
        q: "Do I need a permit for drywall repairs?",
        a: "Repairs to existing walls and ceilings generally do not need one. New walls built as part of a larger remodel may fall under that project's permit, which is decided by your city or county.",
      },
    ],
    trade: "drywall installer",
    cta: {
      heading: "Get a Drywall Repair Estimate",
      text: "Describe the damage, and include photos if you can.",
      button: "Get Free Estimate",
    },
  },

  /* ───────────────────────── Windows & Doors ───────────────────────── */
  {
    id: "windows-doors",
    path: "/windows",
    name: "Windows & Doors",
    schemaDescription:
      "Window and door installation and replacement in Atlanta, GA: window replacement, exterior and interior doors, sliding glass doors and French doors.",
    hero: {
      eyebrow: "Windows & Doors Division",
      titleLead: "Premium Windows &",
      titleAccent: "Doors in Atlanta",
      text: "Elevate your home with our expert window and door installation services. Energy-efficient, beautifully crafted, and built to last a lifetime.",
      image: { src: windowsComplete1, alt: "Modern home with floor-to-ceiling windows and stone accents" },
    },
    cards: {
      heading: "Our",
      accent: "Services",
      items: [
        { title: "Window Installation", description: "Professional installation of new windows with precision fit and superior finish." },
        { title: "Window Replacement", description: "Upgrade outdated windows with energy-efficient, modern solutions." },
        { title: "Exterior Doors", description: "Front doors, back doors, and storm doors installed with expert precision." },
        { title: "Interior Doors", description: "Bedroom, bathroom, and closet doors for every room in your home." },
        { title: "Sliding Glass Doors", description: "Elegant sliding doors that seamlessly connect indoor and outdoor living." },
        { title: "French Doors", description: "Sophisticated French doors that add timeless elegance to any space." },
      ],
    },
    tiers: {
      heading: "Window & Door Scope Options",
      intro: "Windows and doors are priced from your measurements and the products you select, so these tiers describe scope. Your free estimate gives you the number.",
      items: [
        {
          name: "Essential",
          tagline: "Replace what is failing",
          features: [
            "Selected windows or a single door",
            "Replacement in the existing openings",
            "Sealing and insulation around the frame",
            "Repairs and adjustments to units that stay",
          ],
        },
        {
          name: "Premium",
          tagline: "A whole-home package",
          features: [
            "All windows on the home or on one level",
            "Exterior and interior door replacement",
            "Weatherproofing",
            "Seal and insulation upgrades",
            "Consistent style across the house",
          ],
        },
        {
          name: "Signature",
          tagline: "New openings and statement pieces",
          features: [
            "Sliding glass or French doors",
            "Bow and arched windows",
            "Sunroom window walls",
            "New or enlarged openings",
            "Custom entry doors",
          ],
        },
      ],
    },
    process: {
      heading: "How a Window or Door Project Runs",
      steps: [
        { title: "Free in-home consultation", text: "We look at the existing units and take precise measurements of every opening." },
        { title: "Product selection", text: "You choose styles, glass and hardware; the estimate is written to those selections." },
        { title: "Ordering", text: "Units are ordered to the measured sizes of your openings." },
        { title: "Installation and sealing", text: "Old units come out, new ones are set, leveled, insulated and sealed, and the trim is finished." },
      ],
    },
    gallery: "windows",
    benefits: {
      heading: "The CasaLuma",
      accent: "Advantage",
      items: [
        { title: "Complimentary Measurements", description: "Free in-home consultations and precise measurements" },
        { title: "Comprehensive Warranty", description: "Full coverage protection on all installations" },
        { title: "Energy Efficient", description: "Reduce utility costs with modern, efficient solutions" },
        { title: "Weather Resistant", description: "Engineered to withstand Georgia's diverse climate" },
      ],
    },
    faqs: [
      {
        q: "How do I know whether a window should be repaired or replaced?",
        a: "Fog or condensation between the panes means the glass seal has failed. Drafts, soft or rotted frames, and sashes that will not stay open or lock are the other common signs. Hardware and weatherstripping problems can often be repaired; failed seals and rot usually mean replacement.",
      },
      {
        q: "Should I replace all my windows at once or in phases?",
        a: "Either works. Doing the whole house at once keeps the look consistent and means one installation visit. Phasing lets you start with the worst units or the side of the house that takes the most weather.",
      },
      {
        q: "Do I need a permit to replace windows or doors in Georgia?",
        a: "It depends on your city or county. Replacing a unit in the same-size opening is often treated differently from cutting a new opening or enlarging one, which is structural work. We go over what your project is likely to require at the consultation.",
      },
      {
        q: "What makes a window energy efficient?",
        a: "Double-pane insulated glass, low-E coatings that reflect heat, gas fill between the panes, and frames that insulate well. Installation matters just as much: an efficient window that is poorly sealed around the frame will still leak air. The NFRC label on the unit lists its rated performance.",
      },
      {
        q: "Can you install a sliding or French door where I have a window today?",
        a: "Yes, in many cases. Turning a window into a door means enlarging the opening down to the floor, which involves the wall framing and sometimes wiring or plumbing in that wall. We check what is in the wall at the consultation.",
      },
      {
        q: "How does the estimate work?",
        a: "Our experts visit your home, take precise measurements and provide a comprehensive estimate, all at no cost.",
      },
    ],
    trade: "window & door installer",
    cta: {
      heading: "Schedule Your Free Consultation",
      text: "Our experts will visit your home, take precise measurements, and provide a comprehensive estimate—all at no cost.",
      button: "Book Consultation",
    },
  },
];

/** Every service page that related-service links point at (kitchen has its own page component). */
export const serviceLinks: { path: string; name: string }[] = [
  { path: "/kitchen-remodel", name: "Kitchen Remodeling" },
  ...servicePages.map(({ path, name }) => ({ path, name })),
];

export function getServicePage(id: string): ServicePageContent {
  const page = servicePages.find((p) => p.id === id);
  if (!page) throw new Error(`Unknown service page: ${id}`);
  return page;
}
