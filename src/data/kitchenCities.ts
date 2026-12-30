/**
 * Kitchen Remodeling city pages (/kitchen-remodel/{slug}).
 *
 * Keep this file free of React, DOM, asset and "@/" imports: src/seo/routes.ts
 * loads it in Node to generate one head entry per city.
 *
 * Owner rules: the structure repeats across cities, the text must not. Local
 * copy is built only from the facts the owner supplied for each city. Prices:
 * only the three package prices from /kitchen-remodel and the approved kitchen
 * range ($15,000–$60,000).
 */

/** The three packages of /kitchen-remodel, with the same names, prices and inclusions. */
export const kitchenPackages = [
  {
    title: "Essential Kitchen Refresh",
    price: "Starting at $18,900",
    features: [
      "Shaker cabinets",
      "Quartz countertop",
      "Sink and faucet",
      "Professional cabinet installation",
      "Standard kitchen size",
    ],
  },
  {
    title: "Premium Kitchen Upgrade",
    price: "Starting at $28,900",
    popular: true,
    features: [
      "Premium shaker cabinets",
      "Quartz countertops",
      "Tile backsplash",
      "Sink and faucet",
      "Full professional installation",
    ],
  },
  {
    title: "Signature Kitchen Transformation",
    price: "Starting at $39,900",
    features: [
      "Custom cabinetry options",
      "Premium quartz countertops",
      "Backsplash",
      "Kitchen island upgrade option",
      "Lighting upgrade options",
    ],
  },
];

export const KITCHEN_PRICE_RANGE = "Kitchen remodels range from $15,000 to $60,000, depending on the size of the kitchen and the selections you make.";

export const kitchenProcess = [
  { title: "Request your free estimate", text: "Tell us about your kitchen online or by phone. Photos of the room help." },
  { title: "In-home consultation", text: "We visit, measure the kitchen and go over layout, cabinets and countertops with you." },
  { title: "Package and selections", text: "You choose the package and finishes, and receive a fixed price for that scope." },
  { title: "Installation", text: "Old cabinets and tops come out; new cabinets, quartz countertops, sink and backsplash go in." },
];

export interface KitchenCity {
  slug: string;
  name: string;
  /** Shown above the H1. */
  county: string;
  metaDescription: string;
  /** Neighborhoods and landmarks supplied by the owner. */
  areas: string[];
  introHeading: string;
  intro: string[];
  faqs: { q: string; a: string }[];
}

export const kitchenCities: KitchenCity[] = [
  {
    slug: "marietta",
    name: "Marietta",
    county: "Cobb County",
    metaDescription:
      "Kitchen remodeling in Marietta, GA, from Historic Marietta Square to East Cobb and West Cobb. Fixed-price packages from $18,900 with cabinets and quartz countertops. Free estimate.",
    areas: ["Historic Marietta Square", "East Cobb", "West Cobb", "Near Kennesaw Mountain"],
    introHeading: "Two Kinds of Marietta Kitchen",
    intro: [
      "Marietta kitchens come in two broad kinds. Around Historic Marietta Square the homes are older and the rooms are smaller. Out in East Cobb and West Cobb, brick traditionals and ranches from the 1970s through the 1990s have more floor area, but many of their kitchens have barely changed since the house was built.",
      "Those East Cobb kitchens often show their age the same way: dated cabinet boxes, worn counters and a layout that closes the kitchen off from the family room. The structure of the house is sound; it is the kitchen that is a generation behind.",
      "We remodel kitchens throughout Marietta, from the streets around the Square to the neighborhoods out toward Kennesaw Mountain.",
    ],
    faqs: [
      {
        q: "Do I need a permit to remodel a kitchen in Marietta?",
        a: "It depends on the work and on your address. Homes inside the Marietta city limits go through the City of Marietta, while much of East Cobb and West Cobb is unincorporated, so permits there go through Cobb County. Replacing cabinets and countertops in the same layout is commonly treated as cosmetic; moving plumbing, gas or electrical usually requires a permit.",
      },
      {
        q: "How long does a kitchen remodel take in an East Cobb home?",
        a: "In a 1970s–1990s traditional or ranch, the schedule is driven by how much of the original layout changes. Keeping the sink, range and walls where they are is the shortest route. Opening the wall to the family room adds framing, drywall and electrical work ahead of the cabinets. We go over the expected schedule for your scope before work starts.",
      },
      {
        q: "What do Marietta homeowners usually change first?",
        a: "In the brick traditionals and ranches of East Cobb, the usual starting point is the cabinets and countertops: the original boxes and tops replaced with shaker cabinets and quartz. A tile backsplash and a new sink and faucet typically come next. That is the scope of our Essential and Premium packages.",
      },
      {
        q: "My home is near Marietta Square and the kitchen is small. Can it still be remodeled?",
        a: "Yes. In a smaller, older kitchen the gains come from the cabinet layout rather than added square footage: taller upper cabinets, drawers in place of doors, and an uninterrupted countertop run. We measure the room at the in-home visit and plan the cabinets to it.",
      },
    ],
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    county: "Fulton & DeKalb Counties",
    metaDescription:
      "Kitchen remodeling in Atlanta, GA: intown craftsman and bungalow kitchens in Inman Park and Grant Park, and luxury kitchens in Buckhead. Packages from $18,900. Free estimate.",
    areas: ["Buckhead", "Midtown", "West Midtown", "Inman Park", "Grant Park"],
    introHeading: "Intown Bungalows and Buckhead Kitchens",
    intro: [
      "Kitchen remodeling in Atlanta is two different jobs depending on the neighborhood. In Inman Park and Grant Park, craftsman homes and bungalows have compact kitchens that were laid out long before today's appliances existed. In Buckhead, kitchens are large and the expectation is a luxury finish.",
      "Intown, what is behind the walls matters as much as what goes in front of them. Older plumbing and electrical frequently need attention once the old cabinets come out, and it is far better to allow for that at the estimate than to meet it halfway through the project.",
      "We also work in Midtown and West Midtown.",
    ],
    faqs: [
      {
        q: "Who issues permits for a kitchen remodel in Atlanta?",
        a: "Atlanta addresses sit in Fulton or DeKalb County, but building permits inside the city limits are handled by the City of Atlanta. A like-for-like cabinet and countertop replacement is commonly treated as cosmetic. Relocating plumbing, gas or electrical, which is common in older intown kitchens, usually needs a permit.",
      },
      {
        q: "Why do kitchen remodels in older Atlanta homes take longer?",
        a: "Because of what demolition reveals. In a craftsman or bungalow, older plumbing and electrical often have to be brought up to date before new cabinets can be installed, and that work is inspected separately. We look for the signs at the in-home visit so the schedule you are given reflects the age of the house.",
      },
      {
        q: "What do Atlanta homeowners usually change first?",
        a: "In intown bungalows it is the layout and storage: more cabinet capacity in a small footprint, with the plumbing and wiring updated to support modern appliances. In Buckhead the first requests are more often custom cabinetry, an island and lighting.",
      },
      {
        q: "Do you take on high-end kitchens in Buckhead?",
        a: "Yes. Our Signature Kitchen Transformation is built for that: custom cabinetry options, premium quartz countertops, a backsplash, and island and lighting upgrade options. It starts at $39,900, and our kitchen remodels range up to $60,000.",
      },
    ],
  },
  {
    slug: "kennesaw",
    name: "Kennesaw",
    county: "Cobb County",
    metaDescription:
      "Kitchen remodeling in Kennesaw, GA for 1990s–2000s subdivision homes and rental properties near Kennesaw State University. Fixed-price packages from $18,900. Free estimate.",
    areas: ["Downtown Kennesaw", "Kennesaw State University area", "Barrett Parkway"],
    introHeading: "Subdivision Kitchens and KSU Rentals",
    intro: [
      "Much of Kennesaw's housing is subdivision homes from the 1990s and 2000s, around downtown and off Barrett Parkway. Their kitchens usually have a workable layout; it is the cabinets and counters that have reached the end of their life.",
      "Near Kennesaw State University, many homes are rentals. For an owner, a rental kitchen has a different brief: cabinets that hold up to turnover, countertops that need no upkeep, and a schedule that fits between tenants.",
    ],
    faqs: [
      {
        q: "Is a permit required for a kitchen remodel in Kennesaw?",
        a: "Homes inside the city limits go through the City of Kennesaw; addresses outside them go through Cobb County. In a 1990s or 2000s home where the layout stays the same, replacing cabinets and countertops is commonly treated as cosmetic. Moving plumbing or electrical usually requires a permit.",
      },
      {
        q: "How long will my Kennesaw kitchen be out of use?",
        a: "Subdivision kitchens of this age are among the more predictable to remodel, because the layout usually stays and the plumbing and wiring are relatively modern. If the home is a rental, tell us your lease dates when you request the estimate so the work can be planned around the vacancy.",
      },
      {
        q: "What do Kennesaw homeowners usually change first?",
        a: "In 1990s–2000s subdivision homes, the first change is typically cabinets and countertops together, followed by a tile backsplash. Because the layout rarely needs to move, the budget goes into what you see and touch.",
      },
      {
        q: "I own a rental near KSU. Which package makes sense?",
        a: "The Essential Kitchen Refresh is the usual fit for a rental: shaker cabinets, a quartz countertop, sink and faucet, professionally installed, starting at $18,900. Quartz is non-porous and does not need sealing, which suits a property you are not in every day.",
      },
    ],
  },
  {
    slug: "roswell",
    name: "Roswell",
    county: "Fulton County",
    metaDescription:
      "Kitchen remodeling in Roswell, GA, from historic homes near Canton Street to 1980s–90s subdivisions like Horseshoe Bend. Fixed-price packages from $18,900. Free estimate.",
    areas: ["Canton Street", "Historic Roswell", "Horseshoe Bend"],
    introHeading: "Historic Roswell and the Mature Subdivisions",
    intro: [
      "Roswell asks for two approaches. Around Canton Street and Historic Roswell, homes are historic and come with preservation rules. In mature subdivisions such as Horseshoe Bend, homes from the 1980s and 1990s have generous kitchens that are ready for their first full update.",
      "The Chattahoochee is never far away, and neither is its humidity. Before new cabinets go in, we check the sink wall and the floor beneath the old cabinets for moisture, because a new kitchen should not be installed over a damp one.",
    ],
    faqs: [
      {
        q: "Do I need a permit for a kitchen remodel in Roswell?",
        a: "Permits are issued by the City of Roswell. Replacing cabinets and countertops in place is commonly treated as cosmetic, while moving plumbing, gas or electrical usually requires a permit. Homes in the historic district have preservation rules on top of that.",
      },
      {
        q: "My home is in Historic Roswell. Do preservation rules affect a kitchen remodel?",
        a: "Preservation rules are mainly concerned with changes that can be seen from outside, such as windows, exterior doors and additions. If your kitchen project touches any of those, the review becomes part of the plan from the first day. Give us your address when you request an estimate so we can account for it.",
      },
      {
        q: "How long does a kitchen remodel take in Roswell?",
        a: "In a 1980s–90s subdivision home, the schedule depends mostly on whether the layout changes. In the historic district, any required review happens before construction and adds lead time at the front. We outline the expected schedule for your home before work starts.",
      },
      {
        q: "What do Roswell homeowners usually change first?",
        a: "In the mature subdivisions, it is usually the original cabinets and countertops, replaced together. Given the humidity near the river, quartz is a practical choice for the tops because it is non-porous.",
      },
    ],
  },
  {
    slug: "sandy-springs",
    name: "Sandy Springs",
    county: "Fulton County",
    metaDescription:
      "Kitchen remodeling in Sandy Springs, GA for 1960s–80s ranches and traditionals and for Perimeter condos. Fixed-price packages from $18,900 with quartz countertops. Free estimate.",
    areas: ["City Springs", "Perimeter Center", "Riverside"],
    introHeading: "Ranches, Traditionals and Perimeter Condos",
    intro: [
      "A large share of Sandy Springs homes are ranches and traditionals built from the 1960s through the 1980s, in neighborhoods such as Riverside and around City Springs. Their kitchens were designed as separate rooms, closed off from where the family actually spends time.",
      "Around Perimeter Center the picture is different: condos, where the kitchen is compact and the building sets the rules for when and how work can be done.",
      "We remodel both, and the planning for each starts from different questions.",
    ],
    faqs: [
      {
        q: "What permits does a Sandy Springs kitchen remodel need?",
        a: "Permits go through the City of Sandy Springs. A cabinet and countertop replacement in the same layout is commonly treated as cosmetic; opening a wall or moving plumbing, gas or electrical usually requires a permit. In a condo, your association's approval is a separate step from the city's.",
      },
      {
        q: "Can you remodel a kitchen in a Perimeter condo?",
        a: "Yes. Condo kitchens need two things settled early: the association's requirements for contractors, working hours, elevators and deliveries, and the fact that plumbing risers are shared, so the sink generally stays where it is. Within those limits, new cabinets, quartz and a backsplash change the room completely.",
      },
      {
        q: "How long does a kitchen remodel take in a Sandy Springs ranch?",
        a: "The biggest variable in a 1960s–80s ranch or traditional is whether the kitchen stays a separate room. Replacing what is there is the shorter project; opening it to the adjoining room adds structural, electrical and drywall work before cabinets arrive. We go over the expected schedule for the option you choose.",
      },
      {
        q: "What do Sandy Springs homeowners usually change first?",
        a: "In the older ranches and traditionals, the first decision is usually about the wall: whether to open the kitchen up. After that come cabinets and quartz countertops. In condos, the first change is typically the countertops and cabinet fronts, since the layout is fixed.",
      },
    ],
  },
  {
    slug: "smyrna",
    name: "Smyrna",
    county: "Cobb County",
    metaDescription:
      "Kitchen remodeling in Smyrna, GA and Vinings: brick ranches, new townhomes and high-end homes near The Battery and Cumberland. Fixed-price packages from $18,900. Free estimate.",
    areas: ["Smyrna Market Village", "Vinings", "The Battery / Cumberland"],
    introHeading: "Brick Ranches, New Townhomes and Vinings",
    intro: [
      "Smyrna has changed quickly, and its kitchens show it. On one street there is a brick ranch with its original kitchen; on the next, a new townhome near Smyrna Market Village with a kitchen that works but was finished to a builder's budget.",
      "Toward Vinings and The Battery and Cumberland area, homes are higher-end and so are the expectations for cabinetry, stone and lighting.",
      "Each of these calls for a different scope, which is why we offer three packages rather than one.",
    ],
    faqs: [
      {
        q: "Do I need a permit to remodel my kitchen in Smyrna or Vinings?",
        a: "Inside the city limits, permits go through the City of Smyrna. Vinings and much of the Cumberland area are outside those limits, so permits there go through Cobb County. In either case, replacing cabinets and countertops in place is commonly treated as cosmetic, while moving plumbing, gas or electrical usually needs a permit.",
      },
      {
        q: "Can you upgrade the kitchen in a newer Smyrna townhome?",
        a: "Yes. In a newer townhome the layout, plumbing and wiring are usually fine, so the work concentrates on finishes: quartz countertops, a tile backsplash and better cabinets. Townhomes share walls, so check your association's rules on working hours before work is scheduled.",
      },
      {
        q: "How long does a kitchen remodel take in a Smyrna brick ranch?",
        a: "A brick ranch with its original kitchen usually needs more than new finishes. The kitchen is often a narrow, enclosed room, and widening or opening it involves walls and wiring before any cabinet is installed. We explain the expected schedule for your layout at the estimate.",
      },
      {
        q: "What do Smyrna homeowners usually change first?",
        a: "In the brick ranches, it is the cabinets and the layout together. In new townhomes, it is the countertops and backsplash. In Vinings, requests more often start with custom cabinetry and an island, which is what our Signature Kitchen Transformation covers.",
      },
    ],
  },
  {
    slug: "woodstock",
    name: "Woodstock",
    county: "Cherokee County",
    metaDescription:
      "Kitchen remodeling in Woodstock, GA: upgrade builder-grade kitchens in Towne Lake, Eagle Watch and Downtown Woodstock. Fixed-price packages from $18,900. Free estimate.",
    areas: ["Downtown Woodstock", "Towne Lake", "Eagle Watch"],
    introHeading: "Upgrading the Builder-Grade Kitchen",
    intro: [
      "Woodstock is a newer city in housing terms. Subdivisions such as Towne Lake and Eagle Watch, and the neighborhoods around Downtown Woodstock, were largely built from the 2000s onward, and many of their kitchens still have the cabinets and counters the builder installed.",
      "That is good news for a remodel. The layout is usually sensible, and the plumbing and wiring are modern. What is missing is quality: the builder-grade finishes were chosen to sell a house, not to be lived with for twenty years.",
    ],
    faqs: [
      {
        q: "Who handles kitchen remodel permits in Woodstock?",
        a: "Inside the city limits it is the City of Woodstock. Many Towne Lake addresses are in unincorporated Cherokee County, where the county issues permits. Upgrading a builder-grade kitchen without moving plumbing or electrical is commonly treated as cosmetic work.",
      },
      {
        q: "How long does it take to replace a builder-grade kitchen?",
        a: "Homes built in the 2000s and later hold few surprises behind the cabinets, and the layout normally stays as it is, which keeps the schedule short compared with an older house. Most of the calendar is cabinet and countertop lead time rather than work in your home. We give you the expected schedule before anything is ordered.",
      },
      {
        q: "What do Woodstock homeowners usually change first?",
        a: "The builder's countertops and cabinets, replaced with quartz and shaker cabinets, plus a tile backsplash where the builder left painted drywall. An island upgrade is the next most common request in these floor plans.",
      },
      {
        q: "My kitchen is from the 2000s. Should I replace the cabinets or only the countertops?",
        a: "If the cabinet boxes are solid and you like the layout, new countertops and a backsplash alone may be enough; see our Countertops page. If doors are peeling, drawers are failing or you want a different layout, a full package is the better investment.",
      },
    ],
  },
  {
    slug: "acworth",
    name: "Acworth",
    county: "Cobb County",
    metaDescription:
      "Kitchen remodeling in Acworth, GA for lake homes near Lake Acworth and Lake Allatoona and for 1990s subdivision homes. Fixed-price packages from $18,900. Free estimate.",
    areas: ["Historic Downtown Acworth", "Lake Acworth", "Cauble Park"],
    introHeading: "Lake Homes and 1990s Subdivisions",
    intro: [
      "Acworth lives next to the water. Around Lake Acworth and Cauble Park, and along Lake Allatoona, lake homes put the kitchen at the center of the house, with the view as its best feature.",
      "Water brings moisture, though, and near the lake it finds its way into sink bases and subfloors over the years. Away from the shore, Acworth's 1990s subdivisions and the homes near Historic Downtown have kitchens that are simply due for replacement.",
    ],
    faqs: [
      {
        q: "Do I need a permit for a kitchen remodel in Acworth?",
        a: "Inside the city limits, permits go through the City of Acworth; outside them, through Cobb County. Replacing cabinets and countertops in the same positions is commonly treated as cosmetic. Moving plumbing, gas or electrical usually requires a permit.",
      },
      {
        q: "Does being near the lake change how a kitchen is remodeled?",
        a: "It changes what we check first. Once the old cabinets are out, the subfloor and the wall behind the sink are inspected for moisture damage and repaired before anything new is installed. For the surfaces, quartz is a sound choice near the water because it is non-porous.",
      },
      {
        q: "How long does a kitchen remodel take in Acworth?",
        a: "In a 1990s subdivision home with the layout unchanged, the work follows a predictable sequence. In a lake home, allow for the possibility of moisture repairs under the old cabinets, which have to be finished before installation continues. We tell you what we find and how it affects the schedule.",
      },
      {
        q: "What do Acworth homeowners usually change first?",
        a: "In lake homes, the first goal is usually to open the kitchen toward the view, often with an island facing the windows. In the 1990s subdivisions, it is the original cabinets and countertops.",
      },
    ],
  },
  {
    slug: "alpharetta",
    name: "Alpharetta",
    county: "Fulton County",
    metaDescription:
      "Kitchen remodeling in Alpharetta, GA for large homes near Avalon, Halcyon, Windward Parkway and Downtown Alpharetta. Fixed-price packages from $18,900 to custom scopes. Free estimate.",
    areas: ["Avalon", "Halcyon", "Windward Parkway", "Downtown Alpharetta"],
    introHeading: "Big Kitchens Built Between 1990 and 2010",
    intro: [
      "Alpharetta's homes are large, and so are their kitchens. The houses around Windward Parkway, Avalon, Halcyon and Downtown Alpharetta were mostly built between the 1990s and 2010, with long cabinet runs, an island and an open plan to the family room.",
      "A big kitchen is a different kind of project. There are more cabinets to build and more stone to fabricate, and because the kitchen is open to the rest of the house, its finishes set the tone for the whole main floor.",
      "Many households along the tech corridor also work from home, so how the project is scheduled matters as much as how it looks.",
    ],
    faqs: [
      {
        q: "Does a kitchen remodel in Alpharetta need a permit?",
        a: "Permits are issued by the City of Alpharetta. Replacing cabinets and countertops in place is commonly treated as cosmetic. Relocating a sink, adding a gas line for a range or adding circuits for an enlarged island usually requires a permit.",
      },
      {
        q: "How long does a large kitchen take to remodel?",
        a: "Size is the main driver here. A large Alpharetta kitchen has more cabinets to produce and more countertop to template and fabricate, so the lead time before installation is longer even when the layout does not change. We set out the expected schedule once your selections are made.",
      },
      {
        q: "What do Alpharetta homeowners usually change first?",
        a: "The island. In homes from the 1990s to 2010 it is often the first thing redesigned, with more seating and a single slab of quartz, followed by the perimeter cabinets and lighting. That scope sits in our Premium and Signature packages.",
      },
      {
        q: "I work from home. How disruptive is a kitchen remodel?",
        a: "The loud phases are demolition and cabinet installation; templating and countertop installation are brief by comparison. Tell us at the consultation which days and hours matter most for your work so they can be taken into account when the job is scheduled.",
      },
    ],
  },
  {
    slug: "decatur",
    name: "Decatur",
    county: "DeKalb County",
    metaDescription:
      "Kitchen remodeling in Decatur, GA for 1920s–40s bungalows and craftsman homes near Decatur Square, Oakhurst and Emory, including old wiring and plumbing. Free estimate.",
    areas: ["Decatur Square", "Oakhurst", "Emory area"],
    introHeading: "Bungalow Kitchens From the 1920s to the 1940s",
    intro: [
      "Decatur's bungalows and craftsman homes, around Decatur Square, in Oakhurst and near Emory, date from the 1920s to the 1940s. Their kitchens are small, their walls are rarely square, and they were built for a way of cooking that no longer exists.",
      "The age that gives these houses their character also hides in the walls. Knob-and-tube wiring and galvanized plumbing are still found in old Decatur homes, and a kitchen remodel is usually the moment they come to light.",
      "A remodel here is as much about what gets corrected as what gets installed.",
    ],
    faqs: [
      {
        q: "Do I need a permit for a kitchen remodel in Decatur?",
        a: "Inside the city limits, permits go through the City of Decatur. Many homes with a Decatur mailing address, including parts of the Emory area, are outside those limits and fall under DeKalb County or another jurisdiction. In a 1920s–40s home, electrical and plumbing updates are common in a kitchen remodel, and that work usually requires a permit.",
      },
      {
        q: "What happens if you find knob-and-tube wiring or galvanized pipes?",
        a: "Neither should be closed up behind new cabinets. The affected wiring and supply lines in the kitchen are replaced before installation continues. It is added scope, so we show you what was found and agree the cost with you before going further.",
      },
      {
        q: "How long does a kitchen remodel take in a Decatur bungalow?",
        a: "Longer than the size of the room suggests. Electrical and plumbing corrections come first and are inspected, and walls and floors that are out of square take more fitting during cabinet installation. We factor the age of the house into the schedule we give you.",
      },
      {
        q: "What do Decatur homeowners usually change first?",
        a: "Storage and layout. In a small bungalow kitchen, the first gains come from cabinets planned to the room, with countertops that run without interruption, and from bringing the wiring and plumbing up to date at the same time.",
      },
    ],
  },
];

export function getKitchenCity(slug: string | undefined): KitchenCity | undefined {
  return kitchenCities.find((c) => c.slug === slug);
}
