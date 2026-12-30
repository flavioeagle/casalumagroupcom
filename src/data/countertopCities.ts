/**
 * Countertop city pages (/countertops/{slug}).
 *
 * Keep this file free of React, DOM, asset and "@/" imports: src/seo/routes.ts
 * loads it in Node to generate one head entry per city.
 *
 * Owner rules: the structure repeats across cities, the text must not. Local
 * copy is built only from the facts the owner supplied for each city. No prices
 * appear on these pages; the mother page's scope tiers are reused unchanged.
 */
import type { CityContent } from "./cityContent";

export const countertopCities: CityContent[] = [
  {
    slug: "marietta",
    name: "Marietta",
    county: "Cobb County",
    metaDescription:
      "Granite and quartz countertops in Marietta, GA: replace laminate and Formica in East Cobb kitchens and update older homes near Marietta Square. Free estimate.",
    introHeading: "From Laminate to Stone in East Cobb",
    intro: [
      "In many East Cobb homes built in the 1980s and 1990s, the cabinets are still doing their job but the laminate or Formica counters have reached the end of theirs. Replacing the tops with quartz changes the whole kitchen without changing the layout.",
      "Closer to Marietta Square, older kitchens often have shorter runs, uneven walls and less room for a slab to maneuver. Templating those spaces carefully matters as much as the stone selection.",
    ],
    faqs: [
      {
        q: "How long will my Marietta kitchen be without a countertop?",
        a: "The new tops are templated and fabricated before the old laminate is removed whenever the layout allows. On installation day the old tops come off, the stone is set and the sink is mounted. We confirm the expected gap and the water-off period for your kitchen before the date is set.",
      },
      {
        q: "Can you replace Formica counters without replacing my East Cobb cabinets?",
        a: "Usually, if the cabinet boxes are solid and level. Cabinets from the 1980s and 1990s can support new stone, but we check the rails, corners and any long overhang first. If reinforcement or leveling is needed, it is included in the scope before fabrication.",
      },
      {
        q: "When are the sink and faucet reconnected?",
        a: "An undermount sink is mounted as part of the countertop installation. The faucet and drain are connected after the top is set and the sink is secure. If you are changing sink styles, we confirm the cutout and plumbing needs at the template appointment.",
      },
      {
        q: "What does install day look like in an older Marietta Square kitchen?",
        a: "We plan access before the slabs arrive, because older kitchens can have narrow doorways and tight turns. Floors and nearby trim are protected, the old counters are removed, and the new pieces are set against the template. Out-of-square walls are accounted for in fabrication rather than forced on site.",
      },
    ],
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    county: "Fulton & DeKalb Counties",
    metaDescription:
      "Granite and quartz countertops in Atlanta, GA: Buckhead waterfall islands and stone for luxury kitchens, plus precise templates for small intown bungalow counters. Free estimate.",
    introHeading: "Waterfall Islands and Every-Inch-Counts Kitchens",
    intro: [
      "In Buckhead, a countertop is often the centerpiece of a large kitchen: a dramatic stone island, a waterfall edge or a full-height slab backsplash. Those details depend on careful slab layout and fabrication, not just on picking a color.",
      "In Atlanta's intown bungalows, the challenge is the opposite. The counters are small and every inch counts, so the template has to make the most of the existing footprint while fitting walls and cabinets that may not be square.",
    ],
    faqs: [
      {
        q: "Can a small intown bungalow kitchen still get stone countertops?",
        a: "Yes. In a compact bungalow, the template is especially important because every inch of landing space matters. We plan the seams, sink cutout and overhangs around the actual cabinet run so the new top makes the small kitchen easier to use.",
      },
      {
        q: "How long will my Atlanta kitchen be without countertops?",
        a: "Fabrication happens before removal, so the kitchen is not open-ended while the slab is being made. A small bungalow top and a large Buckhead island have different installation times, and we give you the expected sequence for your rooms before the old tops come out.",
      },
      {
        q: "What does install day look like for a Buckhead waterfall island?",
        a: "The horizontal island top and the vertical waterfall panels are set and aligned as one assembly. Seams, veining and the overhang are checked as the pieces go in. Because the island is the centerpiece, we protect the surrounding floor and confirm the slab layout before installation.",
      },
      {
        q: "When are the sink and faucet installed in a Buckhead kitchen?",
        a: "The sink is mounted with the countertops and the faucet is installed after the stone is in place. If there is a prep sink in the island as well as a main sink, we coordinate both cutouts and the plumbing sequence at the template stage.",
      },
    ],
  },
  {
    slug: "kennesaw",
    name: "Kennesaw",
    county: "Cobb County",
    metaDescription:
      "Granite and quartz countertops in Kennesaw, GA: replace builder laminate in 1990s–2000s subdivisions and choose durable quartz for rentals near KSU. Free estimate.",
    introHeading: "Builder Laminate, Ready for Stone",
    intro: [
      "Many Kennesaw subdivision homes from the 1990s and 2000s still have the laminate counters installed by the builder. The cabinet layout usually works, which makes a granite or quartz replacement a focused upgrade rather than a full kitchen rebuild.",
      "Near Kennesaw State University, rental kitchens need a surface that can handle frequent turnover. Durable quartz is a practical choice when easy cleaning and low maintenance matter as much as appearance.",
    ],
    faqs: [
      {
        q: "Is quartz a good countertop for a rental near Kennesaw State University?",
        a: "Quartz is a practical rental choice because it is non-porous and does not need sealing. It still deserves basic care, including trivets for hot pans, but it stands up well to everyday spills and is easy to wipe down between tenants. We can help you choose a pattern that hides everyday wear.",
      },
      {
        q: "How long will my Kennesaw kitchen be without a countertop?",
        a: "For a 1990s or 2000s subdivision kitchen, the layout is usually straightforward. We template and fabricate first, then remove the laminate on the scheduled installation day. Your estimate includes the expected timing for the sink, faucet and any plumbing reconnection.",
      },
      {
        q: "Can granite go on the original builder cabinets?",
        a: "Yes, provided the boxes are sound and level. We check the cabinet tops and support at the measuring visit, especially across a dishwasher opening or a seating overhang. Stone needs continuous support, so any correction is made before the template is finalized.",
      },
      {
        q: "Can you coordinate the work around a rental vacancy?",
        a: "Tell us the lease dates when you request the estimate. The measuring, fabrication and installation appointments can then be planned around the vacancy, and you will know which day the kitchen sink will be unavailable.",
      },
    ],
  },
  {
    slug: "roswell",
    name: "Roswell",
    county: "Fulton County",
    metaDescription:
      "Granite and quartz countertops in Roswell, GA: preservation-sensitive updates for historic kitchens and replacement of worn granite in mature subdivisions. Free estimate.",
    introHeading: "New Stone With Respect for the Room",
    intro: [
      "A historic Roswell kitchen calls for a countertop that belongs in the room. The stone, edge profile and backsplash can be chosen to complement original cabinetry and proportions instead of erasing the character that makes the house special.",
      "In Roswell's mature subdivisions, the project is often different: worn granite or dated tops are ready to be replaced while the layout stays. In both cases, the template is what turns a material choice into a clean installation.",
    ],
    faqs: [
      {
        q: "Can new countertops suit a preservation-sensitive Roswell kitchen?",
        a: "Yes. The stone and edge can be selected to complement the existing kitchen rather than overpower it. Tell us about any preservation requirements before selections are made, so the scope respects them and the template works with the room's original cabinetry and proportions.",
      },
      {
        q: "Can you replace worn granite but keep my existing sink?",
        a: "Often, yes. We check the sink's condition, its mounting style and whether the new cutout can accommodate it. An undermount sink may be reused or replaced, and the decision is made before fabrication so the new top is cut correctly.",
      },
      {
        q: "How long will a mature Roswell subdivision kitchen be without countertops?",
        a: "The new stone is fabricated from the template before the old granite is removed. Replacement of existing tops is usually a focused installation day, but the exact timing depends on the number of pieces, seams and sink cutouts. We outline that sequence before work begins.",
      },
      {
        q: "What does install day look like in a historic Roswell kitchen?",
        a: "We protect original floors and trim and plan the carry route through the house. The old tops are removed carefully, the new slabs are set to the template, and seams are joined without changing the surrounding cabinetry. Any special preservation concern is discussed before the appointment.",
      },
    ],
  },
  {
    slug: "sandy-springs",
    name: "Sandy Springs",
    county: "Fulton County",
    metaDescription:
      "Granite and quartz countertops in Sandy Springs, GA: replace original laminate in 1960s–80s ranches and template compact Perimeter condo kitchens. Free estimate.",
    introHeading: "Ranch Counters and Compact Condo Kitchens",
    intro: [
      "Sandy Springs ranches from the 1960s through the 1980s can still have their original laminate counters. Replacing them with granite or quartz updates the kitchen while keeping the cabinet layout and the room's familiar footprint.",
      "Around Perimeter, condo kitchens are compact and the building adds its own requirements. Access, deliveries and water shut-offs are planned alongside the template so the installation fits both the kitchen and the property rules.",
    ],
    faqs: [
      {
        q: "Can you install countertops in a Perimeter condo?",
        a: "Yes. The building's rules for contractors, elevator use, deliveries and water shut-offs are settled first. The template then accounts for the compact kitchen and the existing plumbing locations, so the new top fits without trying to relocate shared services.",
      },
      {
        q: "How long will a Sandy Springs ranch kitchen be without a countertop?",
        a: "We fabricate the replacement before removing the original laminate wherever possible. A ranch kitchen with a simple run has a shorter installation sequence than one with several seams or an island. You receive the expected schedule before demolition day.",
      },
      {
        q: "Can original laminate be removed without replacing the cabinets?",
        a: "It can, if the cabinets underneath are solid and level. In a 1960s–80s ranch, we check for sagging rails, uneven runs and old water damage around the sink. Those conditions are corrected before the stone is templated.",
      },
      {
        q: "When are the sink and faucet reconnected in a condo?",
        a: "After the countertops are set and the sink is secured. In a condo, the plumbing work may also need to follow the building's shut-off procedures. We coordinate that timing with you so the water-off period is clear in advance.",
      },
    ],
  },
  {
    slug: "smyrna",
    name: "Smyrna",
    county: "Cobb County",
    metaDescription:
      "Granite and quartz countertops in Smyrna, GA: high-end stone in Vinings, townhome kitchens near Market Village and tile-counter replacement in ranches. Free estimate.",
    introHeading: "Tile Counters, Townhomes and Vinings Stone",
    intro: [
      "Smyrna's brick ranches can still have tile countertops, with grout lines that have become harder to maintain. Replacing them with a continuous granite or quartz surface changes how the whole kitchen looks and cleans.",
      "Townhomes near Smyrna Market Village need a plan for stairs, shared walls and working hours. In Vinings, larger kitchens often call for high-end stone, a statement island and carefully matched veining.",
    ],
    faqs: [
      {
        q: "Can old tile countertops be replaced with quartz in a Smyrna ranch?",
        a: "Yes. The tile and its old substrate are removed, and the cabinet tops are checked for level and support before the new surface is templated. Replacing tile with quartz gives the kitchen a continuous, easy-to-clean work surface.",
      },
      {
        q: "How long will a Market Village townhome kitchen be without a countertop?",
        a: "The tops are fabricated before removal, and the installation is planned around townhome access and any association working-hour rules. We confirm the day the old tops come out and when the sink will be back in service before scheduling.",
      },
      {
        q: "What does install day look like in a Vinings kitchen?",
        a: "Larger kitchens often involve several pieces, an island and planned seams. We protect the finished floors, set the perimeter tops and island in sequence, and check the vein direction and overhangs as each piece is placed.",
      },
      {
        q: "When are the sink and faucet reconnected?",
        a: "Once the stone is set and the sink is mounted. A farmhouse or undermount sink has its own cutout and support requirements, which are settled during selection and templating. The faucet and drain follow after the top is secure.",
      },
    ],
  },
  {
    slug: "woodstock",
    name: "Woodstock",
    county: "Cherokee County",
    metaDescription:
      "Granite and quartz countertops in Woodstock, GA: replace builder-grade laminate with quartz in newer subdivision kitchens. Free estimate.",
    introHeading: "The First Upgrade in a Builder-Grade Kitchen",
    intro: [
      "In Woodstock's newer subdivisions, the kitchen layout is often the part that works. It is the builder-grade laminate that owners want to change first, and quartz is a natural upgrade when the cabinets and plumbing stay where they are.",
      "Because these homes are newer, the work usually centers on selection, templating and a clean installation rather than rebuilding the room. The result is a more finished kitchen without turning a countertop project into a full remodel.",
    ],
    faqs: [
      {
        q: "Why replace builder laminate with quartz first?",
        a: "In many newer Woodstock kitchens the layout already works, so changing the tops is a direct way to improve the room without moving plumbing or walls. Quartz also gives a consistent pattern and a non-porous surface that does not need sealing.",
      },
      {
        q: "How long will my Woodstock kitchen be without a countertop?",
        a: "The template and fabrication come first. On installation day the builder laminate is removed and the new quartz is set, with the sink and faucet sequence planned in advance. We give you the expected timing for your specific layout before the work is scheduled.",
      },
      {
        q: "Can I keep my existing sink when replacing laminate?",
        a: "Usually, if it is in good condition and compatible with the new top. The template confirms the cutout and mounting style. If you want to switch from a top-mount sink to an undermount sink, that decision is made before fabrication.",
      },
      {
        q: "What happens on install day in a newer subdivision home?",
        a: "We remove the old tops, check the cabinet support, set the new pieces and join any seams. Because the layout is often unchanged, the focus is on a clean fit, the sink cutout and a careful reconnection rather than rebuilding the kitchen.",
      },
    ],
  },
  {
    slug: "acworth",
    name: "Acworth",
    county: "Cobb County",
    metaDescription:
      "Granite and quartz countertops in Acworth, GA: lake-home kitchens near Lake Acworth and Lake Allatoona, including outdoor-kitchen countertop planning. Free estimate.",
    introHeading: "Countertops for Lake Homes and Outdoor Kitchens",
    intro: [
      "Near Lake Acworth and Lake Allatoona, kitchens often connect to outdoor living. Inside, a new stone top can update the main kitchen; outside, the countertop has to be chosen for the exposure it will actually face.",
      "That makes material selection especially important for an outdoor kitchen. Sun, temperature and weather are part of the specification, and the base must be complete before the top can be templated.",
    ],
    faqs: [
      {
        q: "Can you fabricate countertops for an outdoor kitchen near the lake?",
        a: "Yes, when the outdoor base is built and ready to be measured. Material selection has to account for sun, temperature and exposure; some quartz products are not rated for exterior use. We confirm the manufacturer's rating before you choose a surface.",
      },
      {
        q: "How long will my lake-home kitchen be without a countertop?",
        a: "The stone is templated and fabricated before the old tops are removed. Indoor and outdoor counters may have different installation sequences, so we schedule each area separately and explain when the sink and faucet will be unavailable.",
      },
      {
        q: "What does install day look like near Lake Acworth or Lake Allatoona?",
        a: "We plan the route for the slabs and protect the floors and any outdoor living surfaces. The tops are set on the prepared cabinets or outdoor base, seams are joined, and the cutouts are checked before the sink is mounted.",
      },
      {
        q: "Does an outdoor sink change the plumbing timing?",
        a: "It can. The sink and faucet are connected after the countertop is secure, and any exterior shut-off or drainage requirements need to be considered before installation. We review those details with you during the measuring visit.",
      },
    ],
  },
  {
    slug: "alpharetta",
    name: "Alpharetta",
    county: "Fulton County",
    metaDescription:
      "Granite and quartz countertops in Alpharetta, GA: large islands, waterfall edges and stone for kitchens near Windward and Avalon. Free estimate.",
    introHeading: "Big Islands and Waterfall Edges",
    intro: [
      "Alpharetta's large homes from the 1990s through 2010 often have kitchens built around a generous island. Replacing the countertops can mean a long perimeter run, a statement island and seating overhangs all in one scope.",
      "Around Windward and Avalon, waterfall edges are a natural fit for these larger rooms. They require the horizontal top and vertical panels to be planned together, with the veining and seam locations decided before fabrication.",
    ],
    faqs: [
      {
        q: "Can my large Alpharetta island be made from one slab?",
        a: "It depends on the island dimensions, the slab size and where a seam would be least noticeable. We check that at the template stage and lay out the stone before fabrication. A waterfall edge adds vertical pieces that are planned with the island top.",
      },
      {
        q: "How long will my kitchen be without countertops when the island has a waterfall edge?",
        a: "The island top and waterfall panels are fabricated before the old counters come out. Installation takes more alignment than a simple perimeter replacement, so we give you a sequence for the island, perimeter tops and sink reconnection rather than a generic estimate.",
      },
      {
        q: "What does install day look like in a Windward or Avalon kitchen?",
        a: "Large kitchens usually mean more pieces and more seams to align. We protect the open-plan floors, set the perimeter and island tops in order, and check the waterfall edges and seating overhangs before the sink and faucet are finished.",
      },
      {
        q: "When are the sink and faucet reconnected?",
        a: "After the relevant top is set and the sink is secured. If the island has a prep sink, its cutout and plumbing are coordinated with the main sink during templating, so the water-off period is predictable.",
      },
    ],
  },
  {
    slug: "decatur",
    name: "Decatur",
    county: "DeKalb County",
    metaDescription:
      "Granite and quartz countertops in Decatur, GA: quartz that suits 1920s–40s bungalow kitchens, small footprints and butcher-block replacements. Free estimate.",
    introHeading: "Stone That Fits a Period Kitchen",
    intro: [
      "Decatur's 1920s–40s bungalows often have small kitchens with a history of butcher-block counters. New quartz can bring an easy-to-clean surface to that footprint while respecting the room's original scale and character.",
      "These are not kitchens to measure from a floor plan alone. Walls can be out of square and cabinets can be out of level, so the template is made in the room and the stone is fabricated to fit it.",
    ],
    faqs: [
      {
        q: "Can quartz work in a 1920s–40s Decatur bungalow?",
        a: "Yes. A quieter pattern and a simple edge can sit comfortably in a period kitchen. Because the footprint is small, we plan the template around the existing cabinets and make sure the new top adds usable workspace rather than visual bulk.",
      },
      {
        q: "Can you replace butcher block without changing the cabinets?",
        a: "Yes, if the cabinet boxes are sound. Older bungalow cabinets can be out of level, so we check and correct the support before the template is finalized. The new top is then made to the room as it actually is.",
      },
      {
        q: "How long will my small Decatur kitchen be without a countertop?",
        a: "The replacement is fabricated before removal, but older walls and plumbing can add steps. We explain the expected sequence, including any sink or faucet work, before the old butcher block is taken out.",
      },
      {
        q: "When are the sink and faucet reconnected in an older bungalow?",
        a: "After the new top is set and the sink is mounted. If the existing plumbing needs attention, that is identified before or during the work and discussed with you. We plan the water-off period so you know when the kitchen will be unavailable.",
      },
    ],
  },
];

export function getCountertopCity(slug: string | undefined): CityContent | undefined {
  return countertopCities.find((c) => c.slug === slug);
}
