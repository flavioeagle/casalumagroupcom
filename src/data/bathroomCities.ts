/**
 * Bathroom Remodeling city pages (/bathroom-remodel/{slug}).
 *
 * Keep this file free of React, DOM, asset and "@/" imports: src/seo/routes.ts
 * loads it in Node to generate one head entry per city.
 *
 * Owner rules: the structure repeats across cities, the text must not. Local
 * copy is built only from the facts the owner supplied for each city. Prices:
 * only the approved bathroom range ($8,000–$25,000), shown as a range.
 */
import type { CityContent } from "./cityContent";

export const BATHROOM_PRICE_RANGE =
  "Bathroom remodels range from $8,000 to $25,000. Where your project lands depends on the size of the room, whether plumbing moves, and the materials you choose.";

export const bathroomScope = [
  { title: "Shower and tub conversions", text: "Tub-to-walk-in-shower conversions, and new surrounds for tubs that stay." },
  { title: "Tile and wall surfaces", text: "Shower walls, tub surrounds and bathroom floors, over a waterproofed base." },
  { title: "Vanities and tops", text: "Single or double vanities with new tops, sinks and storage." },
  { title: "Fixtures", text: "Shower valves and trim, faucets, toilets, lighting and ventilation." },
];

export const bathroomCities: CityContent[] = [
  {
    slug: "marietta",
    name: "Marietta",
    county: "Cobb County",
    metaDescription:
      "Bathroom remodeling in Marietta, GA: dated primary baths and fiberglass tubs in East Cobb ranches, and smaller baths near Marietta Square. Projects from $8,000 to $25,000. Free estimate.",
    introHeading: "The East Cobb Primary Bath",
    intro: [
      "In East Cobb, ranches from the 1970s through the 1990s tend to share the same primary bathroom: a one-piece fiberglass tub and shower, a single vanity and a layout nobody has touched since the house was built. It works, but it belongs to another decade.",
      "Closer to Marietta Square the homes are older and the bathrooms smaller. There, the question is less about style than about fitting a comfortable shower and real storage into the space that exists.",
    ],
    faqs: [
      {
        q: "Do I need a permit to remodel a bathroom in Marietta?",
        a: "Inside the city limits, permits go through the City of Marietta. Much of East Cobb is unincorporated, so permits there go through Cobb County. Replacing a vanity, toilet and finishes in place is commonly treated as cosmetic; moving a drain or changing the plumbing for a new shower usually requires a permit.",
      },
      {
        q: "Can my fiberglass tub-shower be replaced with a walk-in shower?",
        a: "Yes, and in East Cobb ranches it is a common request. The fiberglass unit is cut out, the drain is adapted for a shower base, and the walls are waterproofed before the new surround goes on. We check the drain position and the framing at the in-home visit.",
      },
      {
        q: "How long does a primary bathroom remodel take in a Marietta ranch?",
        a: "What sits behind the old fiberglass unit sets the pace. If the framing is dry and the drain is where the new shower needs it, the work moves in a straight line; if not, repairs come first. We go over the expected schedule for your bathroom before work starts.",
      },
      {
        q: "Can we stay in the house while the bathroom is remodeled?",
        a: "Yes. Most East Cobb ranches have a hall bathroom, which the household uses while the primary bath is out of service. Because a ranch is on one level, materials and debris move in and out without going up and down stairs.",
      },
    ],
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    county: "Fulton & DeKalb Counties",
    metaDescription:
      "Bathroom remodeling in Atlanta, GA: luxury primary suites in Buckhead and small original baths with cast-iron tubs in intown bungalows. Projects from $8,000 to $25,000. Free estimate.",
    introHeading: "Buckhead Suites and Bungalow Baths",
    intro: [
      "Atlanta bathrooms sit at two extremes. In Buckhead, the primary suite is a large room where the shower, the vanities and the lighting are expected to feel like a hotel. In the intown bungalows, the original bathroom is small, often the only one in the house, and still has its cast-iron tub.",
      "The two call for opposite skills: in Buckhead, managing a long list of selections and finishes; intown, getting the most out of very little floor area in a house whose plumbing is as old as it is.",
    ],
    faqs: [
      {
        q: "Who issues bathroom remodel permits in Atlanta?",
        a: "Atlanta addresses are in Fulton or DeKalb County, but inside the city limits the City of Atlanta issues building permits. Swapping fixtures and finishes in place is commonly treated as cosmetic. Replacing old drain and supply lines, which bungalow bathrooms often need, usually requires a permit.",
      },
      {
        q: "Should I keep the original cast-iron tub in my bungalow?",
        a: "If the tub is sound and you use it, it can stay, and the walls around it are renewed. If you would rather have a walk-in shower, taking the tub out frees the most valuable floor area in a small bathroom. Cast iron is heavy and removal takes planning, so we look at access during the in-home visit.",
      },
      {
        q: "How long does a bathroom remodel take in Atlanta?",
        a: "In a bungalow, time goes into what is hidden: old drain lines and whatever is under the cast-iron tub. In a Buckhead suite, time goes into the finishes, and a made-to-measure glass enclosure can only be measured once the shower walls are complete, which adds a wait near the end.",
      },
      {
        q: "My bungalow has only one bathroom. Can I live at home during the work?",
        a: "Yes, but it needs planning. Tell us it is the only bathroom when you request the estimate, so the schedule can be built around it and you know in advance which days the room cannot be used.",
      },
    ],
  },
  {
    slug: "kennesaw",
    name: "Kennesaw",
    county: "Cobb County",
    metaDescription:
      "Bathroom remodeling in Kennesaw, GA for builder-grade baths in 1990s–2000s subdivisions and worn rental bathrooms near Kennesaw State University. $8,000 to $25,000. Free estimate.",
    introHeading: "Builder-Grade Baths and Rental Wear",
    intro: [
      "Kennesaw's subdivisions went up in the 1990s and 2000s, and their bathrooms were finished the way builders finished them then: a basic vanity, a framed mirror, a standard tub and a surround chosen for cost. After a couple of decades of daily use, they look it.",
      "Near Kennesaw State University, rental homes add a different kind of wear. A bathroom that turns over tenants every year needs surfaces that clean easily and fixtures that survive rough handling.",
    ],
    faqs: [
      {
        q: "Is a permit needed for a bathroom remodel in Kennesaw?",
        a: "Inside the city limits it is the City of Kennesaw; outside them, Cobb County. In a 1990s or 2000s home where fixtures stay where they are, the work is commonly treated as cosmetic. Relocating plumbing or adding electrical circuits usually requires a permit.",
      },
      {
        q: "What holds up best in a rental bathroom near KSU?",
        a: "Fewer joints and harder surfaces. A surround with large panels has less grout to stain, a solid vanity top resists standing water, and simple, sturdy fixtures are easier to maintain between tenants. Tell us it is a rental and we will scope it with durability first.",
      },
      {
        q: "How long does it take to remodel a builder-grade bathroom?",
        a: "These bathrooms are among the more predictable. The plumbing is relatively modern and the layout normally stays, so the schedule depends mainly on how much is being replaced: vanity and floor only, or the tub and surround as well.",
      },
      {
        q: "Can the work be done while the home is occupied?",
        a: "Yes. Homes of this age in Kennesaw generally have more than one bathroom, so one is remodeled while the others stay in use. For a rental, give us the lease dates: working during a vacancy is simpler for everyone than working around tenants.",
      },
    ],
  },
  {
    slug: "roswell",
    name: "Roswell",
    county: "Fulton County",
    metaDescription:
      "Bathroom remodeling in Roswell, GA for historic homes and 1980s–90s subdivisions, with moisture and mold from the Chattahoochee addressed first. $8,000 to $25,000. Free estimate.",
    introHeading: "Moisture Comes First in Roswell",
    intro: [
      "Roswell bathrooms have a shared adversary: moisture. With the Chattahoochee close by, humid air lingers, and in a bathroom without good ventilation that shows up as mold in the corners of the shower and behind the paint.",
      "The city's housing splits between historic homes, which come with preservation rules, and subdivisions from the 1980s and 1990s whose bathrooms are ready for a full update. In both, a remodel that ignores the moisture simply covers the problem with new finishes.",
    ],
    faqs: [
      {
        q: "Do I need a permit for a bathroom remodel in Roswell?",
        a: "Permits are issued by the City of Roswell. Replacing finishes and fixtures in place is commonly treated as cosmetic; moving plumbing or adding circuits usually requires a permit. Historic homes are also subject to preservation rules, which mainly concern changes visible from outside, such as a bathroom window.",
      },
      {
        q: "There is mold in my bathroom. Can you remodel over it?",
        a: "No, and nobody should. The source of the moisture is dealt with first, whether it is a leak or poor ventilation. Affected drywall is removed rather than painted, and the room is rebuilt with waterproofing in the wet area and an exhaust fan that vents outdoors.",
      },
      {
        q: "How long does a bathroom remodel take in Roswell?",
        a: "The open question in Roswell is what moisture has done behind the walls. If the framing and subfloor are dry, an 1980s–90s bathroom follows a normal sequence. If they are not, drying and repairs are added at the start, and we tell you as soon as demolition shows it.",
      },
      {
        q: "Is it safe to live at home during the remodel?",
        a: "Yes. The work is confined to the bathroom, and where mold is present the affected material is bagged before it is carried out. You will need to use another bathroom until the new shower and toilet are in service.",
      },
    ],
  },
  {
    slug: "sandy-springs",
    name: "Sandy Springs",
    county: "Fulton County",
    metaDescription:
      "Bathroom remodeling in Sandy Springs, GA: original tile baths in 1960s–80s ranches and compact bathrooms in Perimeter condos. Projects from $8,000 to $25,000. Free estimate.",
    introHeading: "Original Tile Baths and Perimeter Condos",
    intro: [
      "Many Sandy Springs ranches from the 1960s through the 1980s still have their original tile bathrooms: colored wall tile, a tiled-in tub and a small vanity. The tile was built to last and it has, long past the point where anyone would choose it.",
      "Around Perimeter, condo bathrooms pose a different challenge. The room is compact, the plumbing is shared with the units above and below, and the building decides when work can happen.",
    ],
    faqs: [
      {
        q: "What permits does a Sandy Springs bathroom remodel need?",
        a: "Permits go through the City of Sandy Springs. Renewing finishes and fixtures in place is commonly treated as cosmetic, while moving plumbing or electrical usually requires a permit. In a condo, the association's approval is needed in addition to anything the city requires.",
      },
      {
        q: "Can a bathroom in a Perimeter condo be remodeled?",
        a: "Yes. Three things are settled first: the association's rules for contractors and working hours, how water shut-offs are scheduled with the building, and the fact that drains stay where they are because the plumbing is shared. Within that, the surround, vanity, floor and fixtures can all be replaced.",
      },
      {
        q: "How long does it take to remodel an original tile bathroom?",
        a: "Demolition takes longer than in a newer home. Tile from the 1960s and 70s was often set in a thick mortar bed, which is slow to remove. After that the walls are rebuilt flat and the project proceeds like any other. We include that in the schedule we give you.",
      },
      {
        q: "Can I live at home while the bathroom is being remodeled?",
        a: "In a ranch, yes: the hall bath covers the household while the other is rebuilt. In a one-bathroom condo it is harder, and some owners arrange to be away for the days when the toilet and shower are disconnected. We tell you which days those are.",
      },
    ],
  },
  {
    slug: "smyrna",
    name: "Smyrna",
    county: "Cobb County",
    metaDescription:
      "Bathroom remodeling in Smyrna, GA and Vinings: brick ranch bathrooms, high-end primary suites and Market Village townhomes. Projects from $8,000 to $25,000. Free estimate.",
    introHeading: "Ranch Baths, Townhome Baths and Vinings Suites",
    intro: [
      "Smyrna has three kinds of bathroom. Brick ranches have compact, original bathrooms. The townhomes around Smyrna Market Village have newer bathrooms stacked on upper floors. And in Vinings, primary suites are large and finished to a high standard.",
      "The same tub-to-shower conversion means something different in each: a space problem in the ranch, a waterproofing question above a living room in the townhome, and a design exercise in the Vinings suite.",
    ],
    faqs: [
      {
        q: "Do I need a permit to remodel a bathroom in Smyrna or Vinings?",
        a: "Inside the city limits, the City of Smyrna issues permits. Vinings lies outside those limits, so permits there go through Cobb County. Work that keeps every fixture in place is commonly treated as cosmetic; relocating plumbing or wiring usually requires a permit.",
      },
      {
        q: "My townhome bathrooms are upstairs. Does that change the remodel?",
        a: "It changes two things. Materials and debris travel through the house and up the stairs, so floors and stairs are protected first. And because the bathroom sits above living space, the waterproofing under the shower matters even more than usual. Townhomes also share walls, so check your association's working hours.",
      },
      {
        q: "How long does a bathroom remodel take in Smyrna?",
        a: "A brick ranch bathroom is small, but its age means the walls are usually opened and rebuilt. A townhome bathroom is newer and quicker to prepare. A Vinings primary suite has the most surface area and the most selections to coordinate. We give you the expected schedule for your home at the estimate.",
      },
      {
        q: "Can we stay home during the work?",
        a: "Yes. Townhomes and Vinings homes have more than one bathroom, so the household shifts to another while one is rebuilt. In a ranch with a single bathroom, let us know at the start so the days without a working toilet are planned and known in advance.",
      },
    ],
  },
  {
    slug: "woodstock",
    name: "Woodstock",
    county: "Cherokee County",
    metaDescription:
      "Bathroom remodeling in Woodstock, GA: replace builder-grade fiberglass surrounds with tile in 2000s and newer subdivision homes. Projects from $8,000 to $25,000. Free estimate.",
    introHeading: "From Fiberglass Surround to Tile",
    intro: [
      "Woodstock's subdivisions date from the 2000s onward, and their bathrooms came with what builders install by default: a one-piece fiberglass tub and surround. It is watertight and functional, and it is the first thing most owners want to replace.",
      "These bathrooms are good candidates for an upgrade. The plumbing is modern, the rooms are reasonably sized, and the framing behind the fiberglass is usually in good condition, so the budget goes into tile and fixtures rather than repairs.",
    ],
    faqs: [
      {
        q: "Who handles bathroom remodel permits in Woodstock?",
        a: "Inside the city limits it is the City of Woodstock; addresses in unincorporated areas go through Cherokee County. Replacing a surround, vanity and fixtures without moving plumbing is commonly treated as cosmetic work.",
      },
      {
        q: "Can a fiberglass surround be replaced with tile?",
        a: "Yes. The fiberglass unit is removed, the walls are fitted with backer board and waterproofed, and the tile is set over that. The tub can stay or be replaced with a shower base at the same time. Our Tile & Porcelain page explains how the tile work itself is planned.",
      },
      {
        q: "How long does a tile upgrade take in a newer home?",
        a: "Homes from the 2000s onward rarely hide problems behind the walls, so the schedule is set by the tile work itself: waterproofing, setting, and the curing time for adhesive and grout before the shower can be used.",
      },
      {
        q: "Do we need to move out during the remodel?",
        a: "No. Homes in these subdivisions have several bathrooms, and they are remodeled one at a time so there is always one in use.",
      },
    ],
  },
  {
    slug: "acworth",
    name: "Acworth",
    county: "Cobb County",
    metaDescription:
      "Bathroom remodeling in Acworth, GA for lake homes near Lake Acworth and Lake Allatoona, built around humidity, ventilation and mold prevention. $8,000 to $25,000. Free estimate.",
    introHeading: "Bathrooms Built for Lake Humidity",
    intro: [
      "A bathroom near Lake Acworth or Lake Allatoona starts with a disadvantage: the air outside is already humid. Steam from a shower has nowhere to go, and a bathroom that would stay dry elsewhere grows mold here.",
      "That makes ventilation and waterproofing the heart of a lake-home bathroom remodel. The tile and the vanity are what you see, but the fan, the ducting and the layer behind the surround decide how the room looks in five years.",
    ],
    faqs: [
      {
        q: "Do I need a permit for a bathroom remodel in Acworth?",
        a: "Inside the city limits, permits go through the City of Acworth; outside them, through Cobb County. Renewing finishes in place is commonly treated as cosmetic. Moving plumbing, or adding wiring and ducting for a new exhaust fan, usually requires a permit.",
      },
      {
        q: "How do you keep mold from coming back in a lake-home bathroom?",
        a: "By controlling moisture at three points: an exhaust fan sized for the room and ducted to the outside rather than into the attic, a continuous waterproofing layer behind the shower surround, and surfaces with few joints where water can sit.",
      },
      {
        q: "How long does a bathroom remodel take in a lake home?",
        a: "Allow for what humidity may have done out of sight. If the wall framing or subfloor near the shower has been damp, it is dried and repaired before the new work starts. We show you what demolition uncovers and explain its effect on the schedule.",
      },
      {
        q: "Can we use the house during the remodel?",
        a: "Yes. The rest of the house stays in use and the work is kept to the bathroom. Expect a few days of noise during demolition and a period when that bathroom's water is off.",
      },
    ],
  },
  {
    slug: "alpharetta",
    name: "Alpharetta",
    county: "Fulton County",
    metaDescription:
      "Bathroom remodeling in Alpharetta, GA: oversized primary suites in 1990s–2010 homes, including jetted tub removal for walk-in showers. Projects from $8,000 to $25,000. Free estimate.",
    introHeading: "The Oversized Primary Suite",
    intro: [
      "Alpharetta's large homes, built between the 1990s and 2010, were designed around an oversized primary suite: two vanities, a separate shower, and in the corner a jetted tub on a tiled deck.",
      "For many owners that tub is now the least-used fixture in the house. It occupies the best spot in the room, often under the window, while the shower beside it is cramped. Reversing that arrangement is the remodel many Alpharetta homeowners ask for.",
    ],
    faqs: [
      {
        q: "Does a bathroom remodel in Alpharetta need a permit?",
        a: "Permits are issued by the City of Alpharetta. Replacing vanities and finishes in place is commonly treated as cosmetic. Removing a jetted tub and building a shower in its place involves drain and electrical changes, which usually require a permit.",
      },
      {
        q: "Can you remove a jetted tub and build a walk-in shower in its place?",
        a: "Yes. The tub and its deck come out, the pump's electrical supply is disconnected, and the drain is reworked for a shower. The footprint of a jetted tub is generous, so the shower that replaces it can be large, with a bench and a niche.",
      },
      {
        q: "How long does a primary suite remodel take?",
        a: "A large suite simply has more of everything: more floor, two vanities, more wall surface. Removing a tub deck and relocating a drain add steps at the start. A glass enclosure, where one is chosen, is measured after the shower walls are finished.",
      },
      {
        q: "Can we stay in the house while the primary bathroom is remodeled?",
        a: "Yes. Homes of this size have other full bathrooms to use in the meantime. The route to the work usually runs through the primary bedroom, so its floor is protected and you may prefer to sleep in another room during demolition.",
      },
    ],
  },
  {
    slug: "decatur",
    name: "Decatur",
    county: "DeKalb County",
    metaDescription:
      "Bathroom remodeling in Decatur, GA for tiny bathrooms in 1920s–40s bungalows, including galvanized plumbing and knob-and-tube wiring found during the remodel. Free estimate.",
    introHeading: "Tiny Baths in 1920s–40s Bungalows",
    intro: [
      "A Decatur bungalow from the 1920s to the 1940s was built with one small bathroom, and in many of them it is still the only one. Every inch is spoken for: a tub along one wall, a toilet, a sink, and a door that barely clears them.",
      "Opening the walls of a bathroom this old regularly reveals galvanized plumbing and knob-and-tube wiring. Neither is a surprise in a house of this age, but both have to be dealt with before the new bathroom is built over them.",
    ],
    faqs: [
      {
        q: "Do I need a permit for a bathroom remodel in Decatur?",
        a: "Inside the city limits, permits go through the City of Decatur; many nearby addresses with a Decatur mailing address fall under DeKalb County instead. In a 1920s–40s bungalow, plumbing and electrical replacement is usually part of a bathroom remodel, and that work requires a permit.",
      },
      {
        q: "What happens if you find galvanized pipes or knob-and-tube wiring?",
        a: "They are replaced within the bathroom before the walls are closed. Galvanized supply lines corrode from the inside, and knob-and-tube wiring was not designed for a modern bathroom's loads. It is added scope, so we show you what was found and agree the cost with you before continuing.",
      },
      {
        q: "How long does a bungalow bathroom remodel take?",
        a: "Longer than its size suggests. The room is small, but the plumbing and wiring corrections come first and are inspected, and in a tight space only one trade can work at a time. We account for the age of the house in the schedule you receive.",
      },
      {
        q: "It is our only bathroom. Can we live at home during the work?",
        a: "It is possible, but it has to be planned honestly. There will be days with no working toilet or shower in the house. Tell us at the estimate that it is the only bathroom, so those days are identified in advance and you can make arrangements.",
      },
    ],
  },
];

export function getBathroomCity(slug: string | undefined): CityContent | undefined {
  return bathroomCities.find((c) => c.slug === slug);
}
