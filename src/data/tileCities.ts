/**
 * Tile & Porcelain Installation city pages (/tile-porcelain/{slug}).
 *
 * Keep this file free of React, DOM, asset and "@/" imports: src/seo/routes.ts
 * loads it in Node to generate one head entry per city.
 *
 * Owner rules: the structure repeats across cities, the text must not. No
 * prices appear here. Local copy uses only the housing and neighborhood facts
 * supplied for each city.
 */
import type { CityContent } from "./cityContent";

export interface TileCity extends CityContent {
  applications: { title: string; text: string }[];
}

export const tileCities: TileCity[] = [
  {
    slug: "marietta",
    name: "Marietta",
    county: "Cobb County",
    metaDescription:
      "Tile and porcelain installation in Marietta, GA: tiled showers replacing East Cobb fiberglass surrounds and kitchen backsplashes near Marietta Square. Free estimate.",
    introHeading: "Tiled Showers and Backsplashes With a Finished Layout",
    intro: [
      "In East Cobb, a common tile project is replacing a fiberglass shower surround with a properly waterproofed, tiled shower. The change lets the wall layout, niche and floor work together instead of following the seams of a one-piece unit.",
      "Homes around Marietta Square often call for a backsplash that respects an older kitchen's proportions. We plan the starting point, outlet cuts and edge finish so a new tile surface feels intentional in the room.",
    ],
    applications: [
      {
        title: "Showers",
        text: "East Cobb fiberglass surrounds can be removed and replaced with tiled walls and floors. Waterproofing, the shower base and any niche are planned before the tile is set.",
      },
      {
        title: "Backsplashes",
        text: "Near Marietta Square, backsplash layouts can be centered on the range or sink and adjusted to older walls, with cuts around outlets and cabinets decided first.",
      },
      {
        title: "Tile floors",
        text: "Porcelain floors suit bathrooms, laundry rooms and entries, with a flat substrate and transitions to the adjoining floor checked before installation.",
      },
    ],
    faqs: [
      {
        q: "How is a tiled shower waterproofed in an East Cobb conversion?",
        a: "The fiberglass surround is removed and the wall and floor assembly is prepared for a waterproofing system. Tile and grout go over that layer; they are not the waterproofing themselves. We also check the drain and curb before setting the new tile.",
      },
      {
        q: "What grout works for a Marietta Square backsplash?",
        a: "Grout color is chosen with the tile and the room's light. For a backsplash, we consider how much contrast you want between tiles and how the lines will meet outlets, corners and the countertop. A sample or dry layout helps settle that choice.",
      },
      {
        q: "How long is a shower out of use during a Marietta tile project?",
        a: "A shower conversion involves demolition, preparation, waterproofing, tile setting and curing before grout and final use. The exact number of days depends on the tile and the products used; we give you the sequence before work starts so you can plan another bathroom.",
      },
      {
        q: "Can new tile go over existing tile in an older Marietta bathroom?",
        a: "Only when the existing tile is firmly bonded, flat and suitable for the added height. In a wet area, removal is often needed to rebuild the waterproofing correctly. We inspect the surface and check door, fixture and transition clearances first.",
      },
    ],
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    county: "Fulton & DeKalb Counties",
    metaDescription:
      "Tile and porcelain installation in Atlanta, GA: Buckhead large-format porcelain and marble-look tile, plus period hex and subway tile for intown bungalows. Free estimate.",
    introHeading: "Large-Format Porcelain and Period Tile, Laid With Care",
    intro: [
      "Buckhead projects often use large-format porcelain or marble-look tile to give a shower or bathroom a broad, quiet surface. With fewer grout lines, the layout and the flatness of the substrate become especially visible.",
      "In Atlanta's intown bungalows, period hex and subway tile can suit the age of the house when the pattern is scaled to the room. Older walls and floors need to be checked before a new layout is committed.",
    ],
    applications: [
      {
        title: "Showers",
        text: "Large-format porcelain and marble-look tile can give a Buckhead shower a continuous appearance. The waterproofing, panel layout and cuts around fixtures are planned as one assembly.",
      },
      {
        title: "Backsplashes",
        text: "In intown bungalows, subway tile and period patterns can be laid to suit original trim and compact kitchens, with outlets and exposed edges placed deliberately.",
      },
      {
        title: "Tile floors",
        text: "Hex, subway and porcelain floors need a flat, stable base. In older intown homes, the subfloor and transitions are inspected before the pattern is selected.",
      },
    ],
    faqs: [
      {
        q: "How do you waterproof a large-format porcelain shower in Buckhead?",
        a: "The waterproofing is installed behind and below the tile as a complete shower system, with the walls, floor, corners and penetrations treated together. Large-format porcelain then requires a suitably flat surface and a layout that keeps cuts balanced around the fixtures.",
      },
      {
        q: "Which grout joints suit period hex and subway tile?",
        a: "The joint width and color should support the pattern rather than compete with it. We look at the tile's edge, the original room details and how much contrast you want, then mock up the layout before the backsplash or floor is set.",
      },
      {
        q: "How long will an Atlanta shower be unavailable for tile work?",
        a: "The room is unavailable through demolition, surface preparation, waterproofing, setting and the required curing time. A large-format Buckhead shower and a small bungalow bath have different sequences, so we outline the expected stages before the work is scheduled.",
      },
      {
        q: "Can you tile over an existing surface in an intown bungalow?",
        a: "Sometimes on a sound, well-bonded wall or floor, but older surfaces can hide movement or moisture problems. Added tile thickness also changes transitions and fixture clearances. We inspect the base before deciding whether removal is the better preparation.",
      },
    ],
  },
  {
    slug: "kennesaw",
    name: "Kennesaw",
    county: "Cobb County",
    metaDescription:
      "Tile and porcelain installation in Kennesaw, GA: convert builder fiberglass showers and choose durable porcelain for rentals near Kennesaw State University. Free estimate.",
    introHeading: "From Builder Fiberglass to Durable Tile",
    intro: [
      "Many Kennesaw subdivision homes still have the builder's fiberglass shower surround. Converting it to tile is a chance to rebuild the wet area properly and choose a layout that fits the bathroom instead of the original insert.",
      "Near Kennesaw State University, rental bathrooms and floors need finishes that can handle regular turnover. Durable porcelain and a straightforward grout layout can make cleaning and future maintenance easier.",
    ],
    applications: [
      {
        title: "Showers",
        text: "Builder fiberglass surrounds can be removed for a tiled shower conversion, with new waterproofing and a planned wall and floor layout replacing the one-piece unit.",
      },
      {
        title: "Backsplashes",
        text: "In subdivision kitchens, a porcelain or ceramic backsplash can add a finished surface without changing the cabinets. Outlet spacing and the countertop line guide the layout.",
      },
      {
        title: "Tile floors",
        text: "For rentals near KSU, porcelain floors provide a hard-wearing surface for bathrooms, entries and laundry areas, provided the subfloor is sound and the transitions are planned.",
      },
    ],
    faqs: [
      {
        q: "What happens to the waterproofing when a Kennesaw fiberglass shower is removed?",
        a: "The old insert comes out so the wall and floor assembly can be inspected and rebuilt with a waterproofing system. New tile is installed over that prepared system, not directly over the fiberglass.",
      },
      {
        q: "What grout is practical for a rental near Kennesaw State University?",
        a: "A grout color that does not show every mark and a joint layout that is easy to clean are useful starting points. We discuss the tile, expected traffic and maintenance preferences before choosing the grout and finish details.",
      },
      {
        q: "How long is a subdivision shower out of use during conversion?",
        a: "The shower stays out of service while the insert is removed, the surfaces are prepared, waterproofing is installed and the tile cures. We provide the expected sequence before demolition so everyone in the home can plan around it.",
      },
      {
        q: "Can you tile over a builder-grade shower or floor?",
        a: "A fiberglass shower is not a suitable base for a new tiled wet area. Existing tile on a wall or floor may sometimes be suitable if it is stable and flat, but the added height and waterproofing requirements must be checked first.",
      },
    ],
  },
  {
    slug: "roswell",
    name: "Roswell",
    county: "Fulton County",
    metaDescription:
      "Tile and porcelain installation in Roswell, GA: period-appropriate tile for historic homes and moisture-aware waterproofing near the Chattahoochee. Free estimate.",
    introHeading: "Period-Aware Tile and Moisture-Aware Waterproofing",
    intro: [
      "Historic Roswell homes can call for tile that respects the room's original scale and details. A period-appropriate pattern still needs a modern, properly prepared assembly underneath it.",
      "Near the Chattahoochee, moisture is part of the planning conversation. Shower waterproofing, ventilation and the condition of the substrate matter before a decorative tile selection is finalized.",
    ],
    applications: [
      {
        title: "Showers",
        text: "In historic homes, shower tile can be selected to suit the room's period character while the waterproofing and substrate are rebuilt to support the new wet area.",
      },
      {
        title: "Backsplashes",
        text: "A backsplash in a preservation-sensitive kitchen can use a restrained pattern and carefully finished edges so the new work sits comfortably with existing trim and cabinetry.",
      },
      {
        title: "Tile floors",
        text: "Porcelain can be considered for entries, lower-level rooms and bathrooms where moisture is a concern. We check the base and transitions rather than relying on the tile alone to manage water.",
      },
    ],
    faqs: [
      {
        q: "How do you handle shower waterproofing near the Chattahoochee?",
        a: "We treat the shower as a complete waterproofed assembly, including corners, seams and penetrations, and check the surrounding ventilation. Tile and grout are the finished surface; the membrane and preparation behind them manage the water.",
      },
      {
        q: "Can grout color help new tile suit a historic Roswell bathroom?",
        a: "Yes. A softer contrast can let a period pattern read more quietly, while a stronger contrast makes the geometry more prominent. We review samples with the tile and the room's existing finishes before choosing.",
      },
      {
        q: "How long will a historic-home shower be out of service?",
        a: "The schedule includes removal, any substrate repair, waterproofing, tile setting and curing. Older walls can require extra preparation, so we explain the stages and the expected downtime after inspecting the room.",
      },
      {
        q: "Can you tile over existing surfaces in a preservation-sensitive home?",
        a: "Only after the existing surface is assessed for bond, flatness and moisture. Keeping old tile may sound less disruptive, but it can conceal a failed base and change trim or fixture clearances; removal is sometimes the more appropriate repair.",
      },
    ],
  },
  {
    slug: "sandy-springs",
    name: "Sandy Springs",
    county: "Fulton County",
    metaDescription:
      "Tile and porcelain installation in Sandy Springs, GA: update original small-tile baths in 1960s–80s ranches and install Perimeter condo backsplashes. Free estimate.",
    introHeading: "Small-Tile Baths, Ranch Layouts and Condo Backsplashes",
    intro: [
      "Many Sandy Springs ranches from the 1960s through the 1980s still have original small-tile bathrooms. Replacing or extending that tile starts with understanding what is behind it and how the new pattern will meet the existing room.",
      "Perimeter condos often have compact kitchens where a backsplash is a focused upgrade. Careful outlet cuts, a clean termination at the cabinets and a layout that suits the short run make a visible difference.",
    ],
    applications: [
      {
        title: "Showers",
        text: "Original small-tile shower walls can be removed and rebuilt with a new waterproofed assembly, whether the replacement is a classic small tile or a larger porcelain format.",
      },
      {
        title: "Backsplashes",
        text: "Perimeter condo backsplashes benefit from a precise layout in a compact kitchen, with outlets, under-cabinet edges and the countertop line resolved before setting begins.",
      },
      {
        title: "Tile floors",
        text: "Ranch bathrooms and entries can receive porcelain or ceramic floors after the existing surface is checked for flatness, movement and the height of adjoining finishes.",
      },
    ],
    faqs: [
      {
        q: "How is an original small-tile shower waterproofed in a Sandy Springs ranch?",
        a: "The existing wet-area surface is removed as needed so the walls and floor can be prepared and waterproofed together. We do not treat new grout as a substitute for the membrane behind the replacement tile.",
      },
      {
        q: "How do you choose grout for small bathroom tile?",
        a: "Small tile creates more joints, so grout color has a bigger effect on the finished room. We compare samples against the tile and consider cleaning, contrast and how the joints will align at corners and niches.",
      },
      {
        q: "How long is a ranch bathroom shower unavailable?",
        a: "It depends on how much of the original assembly comes out and how long the selected setting and grout products need to cure. We set out the work sequence before the shower is taken out of service.",
      },
      {
        q: "Can a Perimeter condo backsplash go over existing tile?",
        a: "It may be possible when the old tile is secure and flat, but the added thickness can affect outlets, cabinet clearances and the finished edge. We inspect those details first; a clean removal can give a more predictable result.",
      },
    ],
  },
  {
    slug: "smyrna",
    name: "Smyrna",
    county: "Cobb County",
    metaDescription:
      "Tile and porcelain installation in Smyrna, GA: Vinings spa-style showers and Market Village townhome backsplashes, with planned layouts and waterproofing. Free estimate.",
    introHeading: "Spa-Style Showers and Townhome Backsplashes",
    intro: [
      "Vinings bathrooms often lend themselves to a spa-style shower with a calm tile palette, a well-placed niche and a floor that feels connected to the rest of the suite. Those details depend on the layout before installation.",
      "Market Village townhomes have kitchens where a backsplash can become a strong focal point without altering the floor plan. The pattern has to work with the cabinet heights, outlets and the room's natural light.",
    ],
    applications: [
      {
        title: "Showers",
        text: "Vinings spa-style showers can combine porcelain wall tile, a planned niche or bench and a properly waterproofed base. The tile layout is centered on the fixtures and visible sightlines.",
      },
      {
        title: "Backsplashes",
        text: "Market Village townhome kitchens can use a full-height or standard backsplash, with the pattern and edge trim chosen to fit the cabinets and the available wall space.",
      },
      {
        title: "Tile floors",
        text: "Porcelain floors work well for bathroom suites, entries and laundry areas. We check the subfloor and the transitions to wood or carpet before choosing the finished height.",
      },
    ],
    faqs: [
      {
        q: "What waterproofing does a Vinings spa-style shower need?",
        a: "The walls, floor, curb, corners and fixture penetrations need to work as one waterproofed system. A niche or bench adds more changes of plane, so those details are prepared before the decorative tile is installed.",
      },
      {
        q: "Should grout contrast with a Market Village backsplash?",
        a: "That depends on whether you want the individual tile shape or the overall surface to stand out. We review the tile and grout together in the kitchen's light, then choose a color that fits the cabinets and countertop.",
      },
      {
        q: "How long will a Smyrna shower be out of use?",
        a: "The downtime covers preparation, waterproofing, tile setting and curing, not just the days when tile is visibly going on the wall. We explain the sequence and the expected return to use before starting.",
      },
      {
        q: "Can you install new tile over an existing townhome backsplash?",
        a: "Sometimes, if the existing tile is firmly attached and the added thickness will not interfere with outlets or cabinet edges. We check the bond and clearances first, and recommend removal when the base is doubtful.",
      },
    ],
  },
  {
    slug: "woodstock",
    name: "Woodstock",
    county: "Cherokee County",
    metaDescription:
      "Tile and porcelain installation in Woodstock, GA: fiberglass-to-tile shower conversions in 2000s+ subdivisions, plus backsplashes and porcelain floors. Free estimate.",
    introHeading: "The Fiberglass-to-Tile Shower Conversion",
    intro: [
      "In Woodstock's newer subdivisions, replacing a builder fiberglass shower with tile is often the signature bathroom upgrade. It changes the look of the room, but the important work is the preparation and waterproofing behind the finished surface.",
      "The same homes often have kitchens and floors that are ready for a more durable finish. A backsplash or porcelain floor can be planned alongside the shower so the tile choices feel consistent throughout the home.",
    ],
    applications: [
      {
        title: "Showers",
        text: "Fiberglass-to-tile conversions are a natural fit for 2000s+ subdivision bathrooms. The insert is removed, the wet area is waterproofed and the new wall and floor layout is set to the room.",
      },
      {
        title: "Backsplashes",
        text: "A kitchen backsplash can replace a plain painted wall with ceramic or porcelain tile, with the layout centered on the range and the cuts around outlets planned in advance.",
      },
      {
        title: "Tile floors",
        text: "Porcelain is a practical choice for bathrooms, mudrooms and entries in newer homes, provided the subfloor is flat and the transitions to existing flooring are resolved.",
      },
    ],
    faqs: [
      {
        q: "Why remove the fiberglass surround before tiling a Woodstock shower?",
        a: "The surround is not the waterproofing system for a new tile assembly. Removing it lets us inspect the framing and base, prepare the surfaces and install the membrane and drain details that the new tile depends on.",
      },
      {
        q: "What grout color suits a subdivision shower conversion?",
        a: "A color close to the tile gives a quieter surface, while contrast emphasizes the pattern. We consider the tile size, the shower light and how much maintenance contrast you are comfortable with before selecting the grout.",
      },
      {
        q: "How long is a Woodstock shower out of use for a conversion?",
        a: "The shower remains unavailable through removal, preparation, waterproofing, setting and curing. The tile size and any niche or bench affect the schedule, so we review the expected stages before the old surround is removed.",
      },
      {
        q: "Can you tile over existing surfaces in a newer subdivision?",
        a: "A sound, flat existing tile surface may sometimes be suitable, but a fiberglass surround is not. We check the base, waterproofing needs and added height before deciding whether an overlay is appropriate.",
      },
    ],
  },
  {
    slug: "acworth",
    name: "Acworth",
    county: "Cobb County",
    metaDescription:
      "Tile and porcelain installation in Acworth, GA: waterproof porcelain for lake-home mudrooms, entries and baths near Lake Acworth and Lake Allatoona. Free estimate.",
    introHeading: "Waterproof Porcelain for Lake-Home Entries and Baths",
    intro: [
      "Lake homes near Lake Acworth and Lake Allatoona often need surfaces that can handle wet shoes, towels and changing humidity. Porcelain can be a practical finish, but the substrate and waterproofing still have to be right.",
      "Mudrooms, entries and bathrooms are natural places for tile in these homes. Planning the transitions and the route water takes through the room helps the finished surface perform as well as it looks.",
    ],
    applications: [
      {
        title: "Showers",
        text: "Lake-home showers need a complete waterproofed wall and floor assembly. Porcelain tile can provide the finished surface while the membrane, corners and drain details manage the water behind it.",
      },
      {
        title: "Backsplashes",
        text: "In a lake-home kitchen, a backsplash can be selected for easy cleaning around the sink and range, with grout and edge details chosen for the room's exposure to everyday moisture.",
      },
      {
        title: "Tile floors",
        text: "Mudrooms, entries and baths near Lake Acworth or Allatoona can use waterproof porcelain floors, with a stable base and transitions that account for adjoining wood or carpet.",
      },
    ],
    faqs: [
      {
        q: "How do you waterproof a lake-home shower near Lake Allatoona?",
        a: "We prepare the shower walls and floor as a continuous waterproofed assembly, paying attention to seams, corners and the drain. The porcelain tile is the visible finish, not the layer that keeps water out of the structure.",
      },
      {
        q: "Which grout is sensible for a mudroom or entry floor?",
        a: "A grout color that tolerates tracked-in dirt and a joint width suited to the tile are practical starting points. We discuss cleaning expectations and choose the grout with the tile rather than treating it as an afterthought.",
      },
      {
        q: "How long is an Acworth bathroom shower out of service?",
        a: "The schedule depends on removal, substrate condition, waterproofing and the curing requirements of the setting materials. We explain those stages before work begins so a lake home's other bathroom arrangements can be planned.",
      },
      {
        q: "Can you tile over an existing floor in a lake home?",
        a: "Only if the existing floor is stable, well bonded and suitable for the added height. Where moisture or movement is present, the base needs to be addressed first. We inspect the floor and the adjoining transitions before recommending an overlay.",
      },
    ],
  },
  {
    slug: "alpharetta",
    name: "Alpharetta",
    county: "Fulton County",
    metaDescription:
      "Tile and porcelain installation in Alpharetta, GA: oversized primary showers and heated-floor-ready porcelain in large Windward and Avalon homes. Free estimate.",
    introHeading: "Oversized Showers and Heated-Floor-Ready Porcelain",
    intro: [
      "Large primary suites in Alpharetta often have room for an oversized shower, a long vanity wall or a generous tiled floor. The larger the surface, the more important a balanced layout and a flat substrate become.",
      "In Windward and Avalon homes, porcelain can be selected for a floor planned to accommodate a heating system. We confirm the tile, the assembly and the transition heights before installation so the finish works with the room.",
    ],
    applications: [
      {
        title: "Showers",
        text: "Oversized primary showers can use large-format porcelain, benches and niches with a layout that keeps cuts balanced. Waterproofing and the shower floor are planned before the visible tile work.",
      },
      {
        title: "Backsplashes",
        text: "A large kitchen backsplash can carry a consistent tile pattern across a long wall or behind a range, with outlets and endpoints aligned to the cabinetry.",
      },
      {
        title: "Tile floors",
        text: "Heated-floor-ready porcelain can be considered for primary baths and other tiled rooms, provided the subfloor, heating assembly and finished transitions are coordinated first.",
      },
    ],
    faqs: [
      {
        q: "How is an oversized Alpharetta shower waterproofed?",
        a: "The larger wall and floor area is treated as one waterproofed system, including the curb, corners, niches and fixture penetrations. We then plan the porcelain layout so the finished tile does not hide an unprepared substrate.",
      },
      {
        q: "How do you choose grout for large-format porcelain?",
        a: "The joint should suit the tile's calibrated edges and the desired look. A close color can make a large shower feel more continuous, while contrast highlights the grid; we review the choice with the tile and the room's lighting.",
      },
      {
        q: "How long will a primary shower be out of use in Alpharetta?",
        a: "Oversized showers can require more layout and setting time, and the waterproofing and curing stages still need to be respected. We give you a project-specific sequence before the shower is taken offline.",
      },
      {
        q: "Can you tile over existing surfaces in a large primary suite?",
        a: "Sometimes, but the existing surface must be sound and the added height must work with doors, drains, fixtures and heating assemblies. We inspect those conditions before deciding whether removal is needed.",
      },
    ],
  },
  {
    slug: "decatur",
    name: "Decatur",
    county: "DeKalb County",
    metaDescription:
      "Tile and porcelain installation in Decatur, GA: restore period tile in 1920s–40s bungalows and repair failed DIY tile over old subfloors. Free estimate.",
    introHeading: "Period Tile Restoration and Sound Subfloors",
    intro: [
      "Decatur's 1920s–40s bungalows often have period tile details worth preserving or echoing. Restoring that look means more than finding a similar pattern: the walls, floors and transitions need to support the new work.",
      "We also see failed DIY tile installed over old subfloors. Before replacing it, we look for movement, unevenness and moisture so the next installation addresses the cause rather than repeating the surface problem.",
    ],
    applications: [
      {
        title: "Showers",
        text: "Period hex and subway tile can suit a bungalow shower when the layout respects the room's scale and the wet area is rebuilt with appropriate waterproofing behind the finish.",
      },
      {
        title: "Backsplashes",
        text: "A Decatur bungalow kitchen can use a simple subway or period-inspired backsplash, with cuts and edges planned around original trim, cabinets and outlets.",
      },
      {
        title: "Tile floors",
        text: "Where failed DIY tile has been installed over an old subfloor, the base is inspected and repaired as needed before new porcelain or ceramic tile is set.",
      },
    ],
    faqs: [
      {
        q: "How do you waterproof a shower in an older Decatur bungalow?",
        a: "The wet area is opened as needed so the wall and floor assembly can be prepared and waterproofed together. Period-style tile is then installed over that system; the tile itself is not relied on to stop water.",
      },
      {
        q: "What grout helps period hex or subway tile look right?",
        a: "The grout should support the scale of the original room. We compare joint width and color with the tile and existing trim, because a very high-contrast joint can change the character of a small bungalow bathroom.",
      },
      {
        q: "How long will a Decatur bungalow shower be out of use?",
        a: "Older walls and subfloors can add preparation time to the usual demolition, waterproofing, setting and curing sequence. We inspect first and explain the expected downtime before the shower is dismantled.",
      },
      {
        q: "Can you tile over failed DIY tile or an old subfloor?",
        a: "Not without finding out why the existing installation failed. Loose tile, movement or an unsuitable subfloor must be corrected first; simply adding another layer can hide the problem and create new height and transition issues.",
      },
    ],
  },
];

export const getTileCity = (slug?: string) => tileCities.find((city) => city.slug === slug);
