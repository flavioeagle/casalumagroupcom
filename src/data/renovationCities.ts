/**
 * Full Home Renovation city pages (/full-renovation/{slug}). Mother page: /remodel.
 *
 * Keep this file free of React, DOM, asset and "@/" imports: src/seo/routes.ts
 * loads it in Node to generate one head entry per city.
 *
 * Owner rules: the structure repeats across cities, the text must not. Local
 * copy uses only the housing and neighborhood facts supplied for each city.
 * No whole-home total is ever stated. No prices appear here; the page shows the
 * approved kitchen and bathroom ranges as component examples only.
 */
import type { CityContent } from "./cityContent";

/** The 4-step process shown on /remodel, reused by its city pages. */
export const remodelProcess = [
  { title: "Consultation", text: "We discuss your vision and requirements" },
  { title: "Design", text: "We create a detailed project plan" },
  { title: "Execution", text: "Expert craftsmanship brings it to life" },
  { title: "Completion", text: "Final walkthrough and your approval" },
];

export const RENOVATION_PHASES = ["Plan & permits", "Demolition & structure", "Systems", "Finishes"] as const;

export interface RenovationCity extends CityContent {
  /** What a whole-home project phases through in this city's housing stock. */
  phases: { title: string; text: string }[];
}

export const renovationCities: RenovationCity[] = [
  {
    slug: "marietta",
    name: "Marietta",
    county: "Cobb County",
    metaDescription:
      "Full home renovation in Marietta, GA: East Cobb 1980s–90s homes with kitchen, baths and flooring redone in one project, and older homes near Marietta Square. Free estimate.",
    introHeading: "Kitchen, Baths and Floors in One East Cobb Project",
    intro: [
      "A full renovation in East Cobb usually means a home from the 1980s or 1990s where everything is original at once: the kitchen, the bathrooms and the flooring. Doing them as one project, rather than three separate ones over several years, lets the rooms be planned together and the house be disrupted once.",
      "Closer to Marietta Square the homes are older, and a whole-home project there starts with finding out what the house needs before deciding what it gets. The finishes are chosen after the condition of the structure and services is understood.",
    ],
    phases: [
      { title: "Plan & permits", text: "The kitchen, baths and flooring of an East Cobb home are scoped as one plan, so cabinet, tile and floor selections are made together and permits are filed once for the work that needs them." },
      { title: "Demolition & structure", text: "Original 1980s–90s cabinets, tubs, tile and carpet come out together. Any wall that opens the kitchen to the family room is framed at this stage, before anything new goes in." },
      { title: "Systems", text: "Plumbing and electrical for the new kitchen and baths are roughed in while walls are open; in an older home near the Square, this is where aging lines are assessed." },
      { title: "Finishes", text: "Flooring runs through the house, then cabinets, countertops, bathroom tile and paint follow in order so finished surfaces are not worked over twice." },
    ],
    faqs: [
      {
        q: "Who issues permits for a whole-home renovation in Marietta?",
        a: "Addresses inside the city limits are handled by the City of Marietta. Much of East Cobb is unincorporated, and those homes are permitted by Cobb County. A renovation that includes kitchen and bathroom plumbing, electrical changes or a wall removal will normally need permits, and we confirm the jurisdiction for your address at the estimate.",
      },
      {
        q: "Can we stay in our East Cobb home while the kitchen and baths are all being redone?",
        a: "It is possible when the house has more than one bathroom and the work is sequenced so one stays usable, but there will be a stretch without a working kitchen and with flooring work moving room to room. Many families choose to be elsewhere for the most disruptive part. We lay out which rooms are offline and when, so you can decide.",
      },
      {
        q: "Can a Marietta renovation be split into phases to fit a budget?",
        a: "Yes. A common split in a 1980s–90s home is the kitchen and main-level flooring first, then the bathrooms. What we advise against is splitting work that shares a wall or a floor, because it gets opened twice. The plan is written for the whole house even if it is built in stages.",
      },
      {
        q: "How long does a kitchen, bath and flooring project take?",
        a: "It depends on how many bathrooms are included and whether walls move. A project that keeps the layout is the shorter route; opening the kitchen adds framing, drywall and inspections before finishes start. You receive a schedule by phase with the written estimate rather than a single guess.",
      },
    ],
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    county: "Fulton & DeKalb Counties",
    metaDescription:
      "Full home renovation in Atlanta, GA: whole-home luxury renovations in Buckhead and bungalow restorations with additions in Inman Park and Grant Park. Free estimate.",
    introHeading: "Buckhead Whole-Home Projects and Intown Restorations",
    intro: [
      "Whole-home work in Atlanta falls into two very different kinds. In Buckhead it is a luxury renovation: large rooms, high-end selections and an expectation that every space is finished to the same standard. Coordination and finish quality carry that kind of project.",
      "In Inman Park and Grant Park it is a bungalow restoration, often with an addition at the back. There the task is to keep what makes the house what it is, bring the rest up to date, and make the new part read as if it belongs to the old one.",
    ],
    phases: [
      { title: "Plan & permits", text: "A Buckhead project is planned room by room with selections fixed early; an Inman Park or Grant Park restoration with an addition is drawn and reviewed before any work is scheduled." },
      { title: "Demolition & structure", text: "Intown bungalows are opened selectively so original trim, floors and openings worth keeping stay; framing for an addition and any structural correction happens here." },
      { title: "Systems", text: "Electrical, plumbing and heating and cooling are extended into the addition and updated in the original house while framing is exposed and can be inspected." },
      { title: "Finishes", text: "Large Buckhead rooms get consistent finishes across kitchens, baths and living areas; in a bungalow, new trim and flooring are matched to the original where the two meet." },
    ],
    faqs: [
      {
        q: "Are permits for an Atlanta renovation handled by Fulton or DeKalb County?",
        a: "Inside the city limits, neither: building permits are issued by the City of Atlanta, whichever county the address sits in. Inman Park and Grant Park are also city historic districts, so an addition or exterior change there goes through historic review as well. We check both for your address before the scope is finalized.",
      },
      {
        q: "Do we need to move out during a bungalow restoration with an addition?",
        a: "In most cases, yes, for at least the part where the original house is opened up and services are off. A compact bungalow leaves little room to live around the work. An addition can sometimes be framed and closed in first while you stay, with the move coming when work crosses into the existing rooms.",
      },
      {
        q: "Can a Buckhead whole-home renovation be done in stages?",
        a: "It can, typically by floor or by wing, so that part of a large house stays livable. The selections and the plan should still be made for the whole home at the start, so the last stage matches the first. We say plainly where staging adds cost because trades return more than once.",
      },
      {
        q: "How long does an intown restoration take compared with a Buckhead renovation?",
        a: "They are driven by different things. An intown restoration is paced by review, by what is found inside old walls and by the addition's structure. A Buckhead renovation is paced by the size of the house and the lead times of the selections. Each gets its own schedule by phase with the estimate.",
      },
    ],
  },
  {
    slug: "kennesaw",
    name: "Kennesaw",
    county: "Cobb County",
    metaDescription:
      "Full home renovation in Kennesaw, GA: 1990s–2000s subdivision homes renovated for resale or rental near Kennesaw State University, in one project or in phases. Free estimate.",
    introHeading: "Renovating a Kennesaw Home for Sale, Rent or Yourself",
    intro: [
      "Kennesaw's subdivisions from the 1990s and 2000s are sound houses with finishes that have reached the end of their life. Owners renovate them for one of three reasons: to sell, to rent near Kennesaw State University, or to stay. The reason changes what the right scope is.",
      "A resale renovation aims at what a buyer sees first. A rental renovation aims at surfaces that survive tenants. A home you are staying in can be renovated in phases, a floor or a set of rooms at a time, as the budget allows.",
    ],
    phases: [
      { title: "Plan & permits", text: "The first decision is the goal: resale, a rental near Kennesaw State University, or your own home. The room list and the order of phases are written from that." },
      { title: "Demolition & structure", text: "Builder finishes from the 1990s and 2000s are removed only in the rooms of the current phase, so the rest of the house stays in use." },
      { title: "Systems", text: "Plumbing and electrical changes for kitchens and baths are done in the phase that contains them, with shut-offs planned around occupants or a tenant turnover date." },
      { title: "Finishes", text: "Durable flooring, cabinets, countertops and paint are chosen for the goal of the project, and kept consistent from phase to phase so the house reads as one." },
    ],
    faqs: [
      {
        q: "Where do permits come from for a Kennesaw renovation?",
        a: "Homes inside the city limits are permitted by the City of Kennesaw; subdivisions outside them fall under Cobb County. A phased renovation may need permits for some phases and not others, since paint and flooring are generally cosmetic while kitchen and bath plumbing and electrical work usually are not.",
      },
      {
        q: "How does a phased renovation work?",
        a: "The whole house is planned once, then built in stages you choose: for example the main level, then the bathrooms, then the upstairs. Each phase is estimated on its own and finished completely before the next begins, so you are never living with a half-done room between phases.",
      },
      {
        q: "Can a rental near KSU be renovated between tenants?",
        a: "Yes, if the scope is set before the lease ends. Selections are made ahead of time and work starts when the house is empty. What fits in that window depends on the scope, and we tell you up front if a full kitchen or bath belongs in a longer vacancy.",
      },
      {
        q: "We are renovating to sell. Do we need to live elsewhere?",
        a: "For a resale renovation the house is often already empty, which is the fastest way to work. If you are still living there, phasing by floor keeps a bathroom and a place to sleep available, at the price of a longer overall schedule.",
      },
    ],
  },
  {
    slug: "roswell",
    name: "Roswell",
    county: "Fulton County",
    metaDescription:
      "Full home renovation in Roswell, GA: historic-district homes renovated within preservation rules, and mature subdivision homes fully updated. Free estimate.",
    introHeading: "Preservation Rules Downtown, Full Updates in the Subdivisions",
    intro: [
      "Roswell asks two different things of a renovation. In the historic district, preservation rules govern what can change, and the project has to be designed with them rather than around them. The interior can be brought up to date while the character the district protects stays.",
      "In Roswell's mature subdivisions the houses are simply due. Kitchens, baths, floors and paint have aged together, and owners who intend to stay are updating all of it in one pass.",
    ],
    phases: [
      { title: "Plan & permits", text: "For a historic-district home, the plan separates what preservation rules cover from interior work, and the review is built into the schedule from the start." },
      { title: "Demolition & structure", text: "Older Roswell houses are taken apart carefully, keeping original material that is to stay; in a mature subdivision home, dated rooms are cleared in one sequence." },
      { title: "Systems", text: "Wiring and plumbing are updated behind surfaces being renewed, so a historic home gains modern services without changes to what the district protects." },
      { title: "Finishes", text: "New kitchens, baths, floors and paint go in last; in the historic district, visible materials are chosen to sit comfortably with the age of the house." },
    ],
    faqs: [
      {
        q: "What approvals does a renovation in Roswell's historic district need?",
        a: "Building permits come from the City of Roswell. In the historic district, exterior changes are also reviewed under the city's preservation rules before a permit is issued. Interior work is treated differently from exterior work, so we identify early which parts of your project are subject to review.",
      },
      {
        q: "Does historic review make a Roswell renovation take longer?",
        a: "It adds time at the front, before construction, not during it. The practical answer is to submit a complete plan and to line up interior selections while it is under review. A subdivision home has no such step and can start once ordinary permits are issued.",
      },
      {
        q: "Should we move out while a subdivision home is fully updated?",
        a: "When kitchen, baths and floors are all in the same project, being out of the house for the core of the work is usually easier and lets rooms be done in the most efficient order. If you need to stay, we sequence it so one bathroom is always working.",
      },
      {
        q: "Can we update a Roswell home in stages instead?",
        a: "Yes. The usual order is services and wet rooms first, then flooring and paint through the rest of the house. In a historic home, staging also lets the reviewed exterior work be handled as its own step.",
      },
    ],
  },
  {
    slug: "sandy-springs",
    name: "Sandy Springs",
    county: "Fulton County",
    metaDescription:
      "Full home renovation in Sandy Springs, GA: 1960s–80s ranches taken down to the studs and full condo renovations near Perimeter. Free estimate.",
    introHeading: "Ranches to the Studs, Condos Wall to Wall",
    intro: [
      "The ranches built in Sandy Springs from the 1960s through the 1980s sit on good lots with layouts that people still like. What has aged is everything inside the walls and on them. Taking one down to the studs lets insulation, wiring, plumbing and every surface be renewed in a single project.",
      "Near Perimeter, a full renovation means a condo: every room redone inside a building with its own rules about working hours, elevators and what may be altered.",
    ],
    phases: [
      { title: "Plan & permits", text: "A ranch going down to the studs is planned as a complete interior; a Perimeter condo plan adds the association's approval and its rules for access and hours." },
      { title: "Demolition & structure", text: "In a 1960s–80s ranch, wall and ceiling surfaces come off to the framing, which shows the true condition of the house before anything is rebuilt." },
      { title: "Systems", text: "With studs exposed, wiring, plumbing and insulation are replaced or corrected throughout; in a condo, work stops at the building's shared lines." },
      { title: "Finishes", text: "New drywall, flooring, kitchen, baths and paint are installed through the whole ranch or unit as one continuous finish schedule." },
    ],
    faqs: [
      {
        q: "Who permits a full renovation in Sandy Springs?",
        a: "The City of Sandy Springs issues building permits. A renovation that opens walls to the framing and replaces wiring and plumbing will need them, with inspections before the walls are closed. A condo near Perimeter also needs written approval from its association.",
      },
      {
        q: "Can we live in a ranch that is being taken down to the studs?",
        a: "No. With wall surfaces removed and services off, the house is not livable for that part of the project. Plan to be elsewhere from demolition until the inspections are passed and the kitchen and at least one bath are back.",
      },
      {
        q: "How is a condo renovation near Perimeter different from a house?",
        a: "The building sets limits: when work can happen, how materials reach the unit, and what cannot be changed because it is shared. Those limits affect the pace more than the size of the unit does, so we read the association's rules before giving you a schedule.",
      },
      {
        q: "Does a studs-out renovation have to be done all at once?",
        a: "The opening-up and the services are best done in one go, because that is the benefit of exposing the framing. Finish work can be staged afterward if the budget calls for it, for example completing the main living areas and one bath before a second bath.",
      },
    ],
  },
  {
    slug: "smyrna",
    name: "Smyrna",
    county: "Cobb County",
    metaDescription:
      "Full home renovation in Smyrna, GA: high-end whole-home renovations in Vinings and Market Village townhomes gutted and rebuilt inside. Free estimate.",
    introHeading: "Vinings Whole-Home Work and Market Village Townhomes",
    intro: [
      "In Vinings, a whole-home renovation is a high-end project. Owners expect the kitchen, the baths and the living spaces to be finished to one standard, with selections made as a set rather than room by room.",
      "Around Smyrna Market Village the subject is the townhome. Its shell and shared walls stay as they are, and the interior is gutted and rebuilt: new kitchen, new baths, new floors and stairs, on three narrow levels.",
    ],
    phases: [
      { title: "Plan & permits", text: "Vinings selections are specified as a full set before ordering; a Market Village townhome plan also accounts for association rules and shared walls." },
      { title: "Demolition & structure", text: "A townhome interior is stripped level by level while party walls and the exterior stay untouched; debris and deliveries are planned for a tight site." },
      { title: "Systems", text: "Kitchen and bath plumbing and electrical are renewed within each level's existing chases, which is what keeps a townhome rebuild inside its shell." },
      { title: "Finishes", text: "High-end cabinetry, stone, tile and flooring are installed in a set order from the top level down, so finished stairs and floors are not used as a work route." },
    ],
    faqs: [
      {
        q: "Is a Vinings renovation permitted by the City of Smyrna?",
        a: "Usually not. Vinings is unincorporated, so permits there are issued by Cobb County, while addresses inside the Smyrna city limits, including Market Village, go through the City of Smyrna. Townhome owners should also expect an approval step with their association.",
      },
      {
        q: "Can we stay in a townhome while the inside is gutted?",
        a: "Not during a full gut. With every level open and the stairs in use by the crew, there is no part of a townhome that can be closed off to live in. A renovation done one level at a time is the alternative if you need to stay.",
      },
      {
        q: "Can a high-end Vinings renovation be phased?",
        a: "Yes, as long as the selections are made for the whole house first. Stone, cabinetry and flooring ordered together match; ordered a year apart they may not. With that settled, the work can be staged by floor.",
      },
      {
        q: "How long does a townhome take to rebuild inside?",
        a: "The footprint is small, but access is the limit: one stair, shared walls and little room to stage materials. That makes the order of work more important than the size of the crew. Your estimate includes a level-by-level schedule.",
      },
    ],
  },
  {
    slug: "woodstock",
    name: "Woodstock",
    county: "Cherokee County",
    metaDescription:
      "Full home renovation in Woodstock, GA: 2000s and newer homes in Towne Lake and Eagle Watch reconfigured with open floor plans and walls removed. Free estimate.",
    introHeading: "Reconfiguring a Towne Lake or Eagle Watch Floor Plan",
    intro: [
      "Homes in Towne Lake and Eagle Watch were built in the 2000s and later, so a full renovation there is rarely about worn-out structure. It is about layout. Owners want the separate kitchen, breakfast room and family room turned into one open space.",
      "That means removing walls, and the first question is always which of them carry load. Once the plan is open, the flooring, lighting and kitchen have to be redone to suit a room that did not exist before.",
    ],
    phases: [
      { title: "Plan & permits", text: "Each wall proposed for removal in a Towne Lake or Eagle Watch home is checked for load before the open plan is drawn and submitted." },
      { title: "Demolition & structure", text: "Walls come out and, where one was carrying load, a beam and its supports go in and are inspected before the ceiling is closed." },
      { title: "Systems", text: "Wiring, switches, ductwork and any plumbing that ran through the removed walls are rerouted, and lighting is laid out for the new open room." },
      { title: "Finishes", text: "Flooring is made continuous across what used to be separate rooms, ceilings and walls are patched and painted, and the kitchen is rebuilt to face the open space." },
    ],
    faqs: [
      {
        q: "Does removing a wall in Woodstock need a permit?",
        a: "Removing or altering a load-bearing wall does, along with the electrical and mechanical changes that come with it. Addresses inside the city limits go through the City of Woodstock; much of Towne Lake and Eagle Watch is outside them and is permitted by Cherokee County.",
      },
      {
        q: "Can we live in the house while the floor plan is opened up?",
        a: "Often yes, because the work is concentrated on the main level and bedrooms upstairs stay usable. You will be without the kitchen for part of it, and there is dust and noise during the structural stage. Some families leave for that stage only.",
      },
      {
        q: "Can we open the plan now and redo the kitchen later?",
        a: "You can, but plan them together. The position of the new kitchen decides where plumbing and power are left when the walls come out. Done in that order, the second phase is an installation rather than another round of demolition.",
      },
      {
        q: "How long does it take to reconfigure a main level?",
        a: "The structural stage is short compared with what follows it. Most of the schedule is the rerouting of services, the flooring across the opened area and the kitchen. A wall that turns out to carry load adds design and inspection time, which is why we check before pricing.",
      },
    ],
  },
  {
    slug: "acworth",
    name: "Acworth",
    county: "Cobb County",
    metaDescription:
      "Full home renovation in Acworth, GA: lake homes near Lake Acworth and Lake Allatoona renovated for full-time living or rental, with moisture remediation included. Free estimate.",
    introHeading: "Turning a Lake House Into a Full-Time Home",
    intro: [
      "Many homes near Lake Acworth and Lake Allatoona were used as weekend places. Renovating one for full-time living, or to rent, asks more of it: a kitchen that is used every day, bathrooms for a household, and a lower level that stays dry and comfortable year-round.",
      "Moisture is part of the project here, not a surprise in the middle of it. Where a lake home has damp lower levels or past leaks, the remediation is planned and done before any new finish is installed over it.",
    ],
    phases: [
      { title: "Plan & permits", text: "The plan starts from how the lake home will be used, full-time or as a rental, and includes a moisture assessment of lower levels before finishes are chosen." },
      { title: "Demolition & structure", text: "Damp or damaged material in lower levels is removed back to sound framing and concrete so the cause can be dealt with directly." },
      { title: "Systems", text: "Moisture remediation, ventilation and any plumbing corrections are completed and allowed to prove dry before walls and floors are closed." },
      { title: "Finishes", text: "Moisture-tolerant flooring and wall finishes go into lower levels, and the kitchen and baths are rebuilt for daily, year-round use." },
    ],
    faqs: [
      {
        q: "Which office permits a lake-home renovation in Acworth?",
        a: "Inside the city limits it is the City of Acworth; lake homes outside them are generally permitted by Cobb County. Renovating for full-time use tends to involve plumbing, electrical and sometimes mechanical work, each of which is typically permitted and inspected.",
      },
      {
        q: "Why is moisture remediation done as part of the renovation?",
        a: "Because new flooring, drywall and cabinets installed over a damp lower level will fail. Dealing with moisture first, while surfaces are already removed, costs less than doing it later and protects everything that follows. We show you what was found before the remediation scope is agreed.",
      },
      {
        q: "Can the house still be used on weekends during the work?",
        a: "During the remediation and services stage, no. If the renovation is phased by level, the upper level can sometimes stay usable while the lower level is done. For a rental, we schedule around the booking calendar you give us.",
      },
      {
        q: "How long before a renovated lake home is ready to live in or rent?",
        a: "The drying and remediation stage sets the pace and should not be rushed. After that, the kitchen, baths and finishes follow a normal sequence. Your schedule shows the remediation as its own phase so the dates after it are realistic.",
      },
    ],
  },
  {
    slug: "alpharetta",
    name: "Alpharetta",
    county: "Fulton County",
    metaDescription:
      "Full home renovation in Alpharetta, GA: large homes in Windward and near Avalon with kitchens, primary suites and basements renovated in one coordinated project. Free estimate.",
    introHeading: "Kitchen, Suites and Basement Under One Schedule",
    intro: [
      "The large homes of Windward and the neighborhoods around Avalon have a lot of rooms to renovate, and owners increasingly want them done together: the kitchen, the primary suite and other bedroom suites, and the basement, in one coordinated project.",
      "In a house this size the challenge is coordination. Three levels can be under way at once, each with its own trades, and the project succeeds when one schedule and one set of selections govern all of them.",
    ],
    phases: [
      { title: "Plan & permits", text: "Kitchen, suites and basement in a Windward or Avalon-area home are drawn as one project with a single selection schedule and a single permit set." },
      { title: "Demolition & structure", text: "Levels are cleared in an order that keeps trades from crossing: the basement and upper suites can be opened while kitchen cabinetry is still on order." },
      { title: "Systems", text: "Plumbing for suite baths and a basement bath or bar, electrical for a large kitchen, and heating and cooling for newly finished space are roughed in together." },
      { title: "Finishes", text: "Finish crews move through the house level by level, so cabinetry, stone, tile and flooring arrive in sequence and no level waits on another." },
    ],
    faqs: [
      {
        q: "Does finishing a basement and renovating suites need Alpharetta permits?",
        a: "Yes. The City of Alpharetta permits this work, and finishing or reworking a basement along with new bathroom plumbing and kitchen electrical all fall under it. In neighborhoods such as Windward, an association may have its own notice or approval requirements too.",
      },
      {
        q: "With a house this large, do we have to move out?",
        a: "Not necessarily. Size works in your favor: with a basement or a guest suite finished first, some families live in one part while the rest is done. The time without the main kitchen is the hardest stretch, and we tell you when it falls.",
      },
      {
        q: "What does a coordinated project save over doing rooms separately?",
        a: "Mainly repetition. Trades come once instead of three times, selections are ordered together and match, and floors and paint are finished after all the messy work rather than between projects. We do not quote a whole-home figure in advance; the estimate itemizes each area.",
      },
      {
        q: "Can we do the kitchen and suites now and the basement later?",
        a: "Yes, and it is a sensible split because the basement is largely independent of the floors above. We still plan its plumbing and electrical needs now, so the later phase does not disturb finished rooms.",
      },
    ],
  },
  {
    slug: "decatur",
    name: "Decatur",
    county: "DeKalb County",
    metaDescription:
      "Full home renovation in Decatur, GA: restorations of 1920s–40s bungalows and Emory-area homes, with electrical and plumbing updated first and finishes after. Free estimate.",
    introHeading: "Systems First, Then Finishes",
    intro: [
      "A Decatur bungalow from the 1920s, 1930s or 1940s is restored in a fixed order: systems first, then finishes. The electrical and plumbing are brought up to date before a single cabinet or tile is chosen for installation, because nothing new should be built over services that are near the end of their life.",
      "The same holds for older homes in the Emory area. Once the wiring and pipes are right, the restoration turns to what people came for: the kitchen, the bath, the floors and the trim, done in a way that suits a house of that age.",
    ],
    phases: [
      { title: "Plan & permits", text: "A 1920s–40s bungalow is surveyed for the state of its wiring and plumbing first, and the restoration plan is written around what that survey finds." },
      { title: "Demolition & structure", text: "Surfaces are opened where services run, keeping original plaster, trim and floors wherever they are sound and worth restoring." },
      { title: "Systems", text: "Electrical and plumbing are replaced or updated through the house and inspected; this is the phase the rest of a Decatur restoration depends on." },
      { title: "Finishes", text: "Walls are repaired, floors restored or replaced, and the kitchen and bath are installed, with trim and details kept in keeping with the bungalow." },
    ],
    faqs: [
      {
        q: "Who issues permits for a bungalow restoration in Decatur?",
        a: "Inside the city limits, the City of Decatur. Many Emory-area homes carry a Decatur address but sit outside those limits, under DeKalb County or another jurisdiction. Whole-house electrical and plumbing work is permitted and inspected in every case.",
      },
      {
        q: "Why do electrical and plumbing come before everything else?",
        a: "Because reaching them means opening walls, floors and ceilings. Doing that after new finishes are in would damage them. Updating the systems first also tells us the real condition of the house, which makes the estimate for the finish work more reliable.",
      },
      {
        q: "Can we live in the bungalow during the systems phase?",
        a: "It is difficult. Power and water are interrupted repeatedly and several rooms are open at once in a small house. Most owners live elsewhere for the systems phase and decide about the finish phase once the house is safe and serviced again.",
      },
      {
        q: "If the budget is limited, what should be done first?",
        a: "The systems. A restoration can pause after electrical and plumbing are complete and the walls are closed, and the kitchen, bath and finishes can follow as a second phase. The reverse order is the one we would not recommend.",
      },
    ],
  },
];

export const getRenovationCity = (slug?: string) => renovationCities.find((city) => city.slug === slug);
