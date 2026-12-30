/**
 * Interior Painting city pages (/painting/{slug}).
 *
 * Keep this file free of React, DOM, asset and "@/" imports: src/seo/routes.ts
 * loads it in Node to generate one head entry per city.
 *
 * Owner rules: the structure repeats across cities, the text must not. No
 * prices appear here. There is no clearly identified real painting gallery in
 * the project, so these pages do not invent one.
 */
import type { CityContent } from "./cityContent";

export interface PaintingCity extends CityContent {
  scopes: { title: string; text: string }[];
}

export const paintingCities: PaintingCity[] = [
  {
    slug: "marietta",
    name: "Marietta",
    county: "Cobb County",
    metaDescription:
      "Interior painting in Marietta, GA: update dated beige and yellow palettes in East Cobb homes and get interior color guidance near Marietta Square. Free estimate.",
    introHeading: "From Dated Beige to a Modern Interior Palette",
    intro: [
      "East Cobb homes from the 1990s often have beige or yellow walls that no longer suit the way owners want the rooms to feel. A modern palette can change the whole interior while keeping the trim, cabinets and layout that still work.",
      "Near Marietta Square, brick exteriors can influence the colors that feel right inside. We keep the conversation focused on interior paint, using color guidance to connect the rooms without pretending a swatch looks the same in every light.",
    ],
    scopes: [
      {
        title: "Walls",
        text: "Dated 1990s wall colors can be updated room by room or throughout the home, with sheen chosen for living areas, halls and bedrooms.",
      },
      {
        title: "Ceilings",
        text: "Ceilings can be refreshed to clean up old discoloration and give a new wall color a crisp boundary, especially in rooms with warm 1990s finishes.",
      },
      {
        title: "Cabinet painting",
        text: "Where cabinets are sound, painting can be discussed as an interior update alongside wall color. The existing finish and preparation needs are reviewed first.",
      },
      {
        title: "Prep & repairs",
        text: "Nail holes, minor dings and old patch marks are filled and sanded before paint; color changes may also need primer for even coverage.",
      },
    ],
    faqs: [
      {
        q: "Can I stay in my East Cobb home during interior painting?",
        a: "Usually, yes. We can sequence the work room by room and agree which spaces need to be clear each day. Floors and furniture are protected, and we plan ventilation and drying time so you know when each room can be used again.",
      },
      {
        q: "What preparation is included when changing 1990s wall colors?",
        a: "Preparation can include filling nail holes and minor dings, sanding old patches, protecting floors and priming where the color change or surface condition calls for it. We identify those needs during the walkthrough rather than treating every wall as the same.",
      },
      {
        q: "Can you help choose interior colors that work with a brick exterior near Marietta Square?",
        a: "Yes, as interior color guidance. We can consider the brick's undertones, the light in each room and the finishes that are staying. The goal is a palette that feels connected inside the home, not a promise that one swatch will look identical everywhere.",
      },
      {
        q: "How long does a typical Marietta home repaint take?",
        a: "It depends on the number of rooms, whether ceilings and trim are included, and how much preparation the walls need. After the walkthrough we provide a scope and schedule so you know the sequence before the first room is emptied.",
      },
    ],
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    county: "Fulton & DeKalb Counties",
    metaDescription:
      "Interior painting in Atlanta, GA: Buckhead large rooms and two-story foyers, plus plaster-wall preparation for intown bungalows. Free estimate.",
    introHeading: "Large Rooms, High Foyers and Plaster That Needs Care",
    intro: [
      "Buckhead interiors often have large rooms and two-story foyers where color has to carry across long sightlines. The height and scale also make access, ceiling lines and consistent coverage part of the planning.",
      "In Atlanta's intown bungalows, plaster walls may need repair before paint. Cracks, old patches and loose areas should be addressed first, because a new color will make an unstable surface more noticeable, not less.",
    ],
    scopes: [
      {
        title: "Walls",
        text: "Large Buckhead rooms can be painted with a consistent color and sheen across connected spaces, while intown plaster walls are assessed for repairs before finishing.",
      },
      {
        title: "Ceilings",
        text: "Two-story foyers and high ceilings need an access plan and careful cut lines. We include the height and surrounding surfaces when defining the scope.",
      },
      {
        title: "Cabinet painting",
        text: "In an intown kitchen, cabinet painting can be considered when the boxes and doors are suitable. The existing coating and the preparation required are checked before a finish is selected.",
      },
      {
        title: "Prep & repairs",
        text: "Plaster cracks, nail holes and previous patchwork are reviewed separately from ordinary wall preparation. Repairs and priming are planned before the final coats.",
      },
    ],
    faqs: [
      {
        q: "Can I live at home while a Buckhead interior is being painted?",
        a: "Often, yes. Large homes can usually be sequenced so some rooms remain available, but a two-story foyer or connected living area may temporarily affect the main route through the house. We agree on access and daily room use before starting.",
      },
      {
        q: "Are plaster repairs included before painting an intown bungalow?",
        a: "They are included when they are identified in the scope. We look for cracks, loose plaster and old patches during the visit, then distinguish minor preparation from repairs that need a more involved plaster or drywall approach.",
      },
      {
        q: "Can you paint a two-story foyer without damaging the surrounding finishes?",
        a: "The access and protection plan is part of the job. Floors, stairs, railings and nearby trim are protected, and the work is planned so high walls and ceiling lines can be reached safely and finished consistently.",
      },
      {
        q: "How long does painting an Atlanta home usually take?",
        a: "A large Buckhead interior, a high foyer and a plaster bungalow all have different preparation and access needs. We base the schedule on the rooms and surfaces included after seeing them, rather than giving one generic timeframe.",
      },
    ],
  },
  {
    slug: "kennesaw",
    name: "Kennesaw",
    county: "Cobb County",
    metaDescription:
      "Interior painting in Kennesaw, GA: subdivision repaints and rental turnovers near Kennesaw State University, with durable finishes over builder flat paint. Free estimate.",
    introHeading: "Rental Turnovers and a More Durable Subdivision Finish",
    intro: [
      "Kennesaw subdivision homes often reach their first repaint with builder flat paint that shows scuffs and marks. Moving to a more durable finish can make everyday cleaning easier, especially in hallways, living areas and busy bedrooms.",
      "Near Kennesaw State University, rental turnovers add another requirement: the work has to be organized around a change of occupants. A clear room list and a finish suited to frequent use help keep the repaint focused.",
    ],
    scopes: [
      {
        title: "Walls",
        text: "Builder flat walls can be repainted with a sheen selected for the room's traffic and cleaning needs, from subdivision living areas to rental bedrooms near KSU.",
      },
      {
        title: "Ceilings",
        text: "Ceilings can be included where marks, discoloration or a color change make a refresh worthwhile, with walls and trim protected during the work.",
      },
      {
        title: "Cabinet painting",
        text: "Cabinet painting can be considered for a kitchen update when the existing cabinets are sound. We review the finish, hardware and curing needs before adding it to a turnover or repaint scope.",
      },
      {
        title: "Prep & repairs",
        text: "Scuffs, small holes and previous touch-up marks are reviewed before painting. Surfaces are cleaned and patched as needed, and primer is used where the existing finish or color change requires it.",
      },
    ],
    faqs: [
      {
        q: "What paint finish is practical for a rental near Kennesaw State University?",
        a: "The right sheen depends on the room and the existing surface, but many owners prefer a finish that can be wiped more easily than builder flat paint. We discuss traffic, cleaning expectations and touch-up needs before choosing.",
      },
      {
        q: "Can I remain in a subdivision home during the repaint?",
        a: "Usually, yes, if the rooms can be sequenced. We set a daily plan for which spaces are being prepared and painted, and we keep pathways and essential rooms in the conversation before work begins.",
      },
      {
        q: "What prep does builder flat paint need before a more durable finish?",
        a: "We clean the surfaces, fill minor damage and sand or prime where needed so the new coating has a sound base. Flat paint can show old touch-ups and marks, so those details are checked rather than simply covered.",
      },
      {
        q: "How long does a Kennesaw rental turnover repaint take?",
        a: "The schedule depends on the rooms, drying time and any repairs between occupants. Once the scope is known, we can plan the sequence around the turnover date and tell you which areas need to stay clear.",
      },
    ],
  },
  {
    slug: "roswell",
    name: "Roswell",
    county: "Fulton County",
    metaDescription:
      "Interior painting in Roswell, GA: color-sensitive updates for historic homes and moisture-resistant coatings for mildew-prone rooms near the Chattahoochee. Free estimate.",
    introHeading: "Color-Sensitive Updates and Moisture-Aware Prep",
    intro: [
      "Historic Roswell homes often need a careful color conversation. New paint should work with original trim, room proportions and the character of the house rather than flattening every surface into the same modern white.",
      "In mildew-prone rooms near the Chattahoochee, the coating is only one part of the answer. Moisture, ventilation and the condition of the existing surface need to be considered before a moisture-resistant paint is selected.",
    ],
    scopes: [
      {
        title: "Walls",
        text: "Historic interiors can be repainted with colors chosen to respect existing trim and room details, while bathrooms and other damp rooms are assessed for the right coating and preparation.",
      },
      {
        title: "Ceilings",
        text: "Bathroom, laundry and kitchen ceilings may benefit from a moisture-resistant coating where appropriate, after any mildew or ventilation issue is identified.",
      },
      {
        title: "Cabinet painting",
        text: "Cabinet painting in a historic kitchen can be considered when the existing cabinets are worth keeping. Color, sheen and preparation are chosen with the room's older finishes in mind.",
      },
      {
        title: "Prep & repairs",
        text: "Preparation includes cleaning, patching and priming as needed. Where mildew is present, the source and surface condition must be addressed rather than hidden under a new coat.",
      },
    ],
    faqs: [
      {
        q: "Can you help choose colors for a historic Roswell interior?",
        a: "Yes. We can discuss how a color will sit with original trim, flooring and the light in the room. The aim is to respect the home's character while making the spaces work for the way you use them now.",
      },
      {
        q: "Will moisture-resistant paint solve mildew near the Chattahoochee?",
        a: "A suitable coating can help the finished surface, but it does not replace ventilation or correction of an active moisture problem. We look at the room and the affected surface before recommending preparation and paint.",
      },
      {
        q: "Can I stay in a historic home while the interior is painted?",
        a: "Often, yes, with a room-by-room plan. We identify which spaces need to be empty and how to protect floors and furnishings, especially where older trim and narrow passages need extra care.",
      },
      {
        q: "How long does a Roswell interior painting project take?",
        a: "Timing depends on the number of rooms, color changes, preparation and whether moisture-related repairs are needed. We provide the expected sequence after the walkthrough so the work can be planned around the household.",
      },
    ],
  },
  {
    slug: "sandy-springs",
    name: "Sandy Springs",
    county: "Fulton County",
    metaDescription:
      "Interior painting in Sandy Springs, GA: paint dark paneling in 1960s–80s ranches and plan Perimeter condo colors around HOA rules inside units. Free estimate.",
    introHeading: "Dark Paneling, Ranch Rooms and Condo Color Rules",
    intro: [
      "Many Sandy Springs ranches from the 1960s through the 1980s have dark paneling that owners want to brighten. Painting it can change the room, but the grooves, existing finish and surface preparation have to be planned first.",
      "Perimeter condos can add a different constraint: HOA color rules inside the unit. Before selecting a palette, it is worth confirming which rules apply to your interior and which surfaces are included.",
    ],
    scopes: [
      {
        title: "Walls",
        text: "Dark paneling can be prepared and painted to lighten a ranch interior, with attention to grooves, seams and the condition of the original coating.",
      },
      {
        title: "Ceilings",
        text: "Ranch ceilings can be refreshed alongside paneled walls to make the room feel more coherent, while condo ceilings are scoped around access and building requirements.",
      },
      {
        title: "Cabinet painting",
        text: "Cabinet painting can be part of a ranch or condo update when the cabinets are suitable. The existing finish and the colors permitted inside the unit are reviewed before work is scheduled.",
      },
      {
        title: "Prep & repairs",
        text: "Paneling may need cleaning, sanding, caulking and primer before paint. Ordinary wall repairs and protection of floors and furnishings are included in the preparation plan as needed.",
      },
    ],
    faqs: [
      {
        q: "What preparation does dark paneling need before painting?",
        a: "We inspect the paneling, clean it and address grooves, seams and any loose or glossy areas. Primer and the number of finish coats depend on the surface and color change; painting directly over an unprepared finish can lead to poor adhesion.",
      },
      {
        q: "How do HOA color rules affect a Perimeter condo repaint?",
        a: "Confirm the rules for your unit before colors are finalized. We can work from the approved palette or help you compare options within it, and we include any building access or work-hour requirements in the planning.",
      },
      {
        q: "Can I live in a Sandy Springs ranch or condo during painting?",
        a: "Usually, yes, with a sequence that keeps essential rooms available when possible. In a condo, access and building rules may shape the daily schedule; in a ranch, we can often work through the rooms in stages.",
      },
      {
        q: "How long does it take to paint a typical Sandy Springs interior?",
        a: "Paneling preparation, ceiling work and condo access can change the schedule as much as the room count. We review those details at the visit and provide a scope with the expected work sequence.",
      },
    ],
  },
  {
    slug: "smyrna",
    name: "Smyrna",
    county: "Cobb County",
    metaDescription:
      "Interior painting in Smyrna, GA: Vinings cabinet painting, Market Village townhome updates and wallpaper removal in brick ranches. Free estimate.",
    introHeading: "Cabinet Finishes, Townhome Color and Wallpaper Removal",
    intro: [
      "Vinings kitchens often have cabinets that are worth updating without replacing the whole room. Cabinet painting calls for a different preparation and finishing process from walls, so it is scoped as its own part of the project.",
      "Market Village townhomes and Smyrna ranches bring other common requests: a cohesive repaint across connected rooms, or removal of wallpaper before a new color goes on. The existing surface determines how much preparation comes first.",
    ],
    scopes: [
      {
        title: "Walls",
        text: "Townhome walls can be painted with a consistent palette across connected levels, while ranch walls are checked for wallpaper, adhesive and damage before finishing.",
      },
      {
        title: "Ceilings",
        text: "Ceilings can be included in a townhome or ranch repaint to remove old discoloration and give the new wall color a clean transition.",
      },
      {
        title: "Cabinet painting",
        text: "Vinings cabinet painting can be planned around doors, drawers, hardware and the existing coating, with preparation and curing treated as part of the scope.",
      },
      {
        title: "Prep & repairs",
        text: "Wallpaper removal, adhesive cleanup, patching and priming are considered before paint. We also protect floors and furnishings in the narrower rooms and passages common to townhomes.",
      },
    ],
    faqs: [
      {
        q: "Is wallpaper removal included before painting a Smyrna ranch?",
        a: "It can be included when it is part of the agreed scope. We check how the paper is bonded and what condition the wall is in underneath, then plan removal, adhesive cleanup, repairs and primer before the new color.",
      },
      {
        q: "What is different about cabinet painting in Vinings?",
        a: "Cabinets need more detailed preparation and a finish suited to doors and drawers that are handled every day. We review the existing coating, hardware and drying space before explaining the process and expected return to use.",
      },
      {
        q: "Can I stay in a Market Village townhome during painting?",
        a: "Often, yes, but stairs and connected rooms need a clear sequence. We agree which level or room is being worked on each day and protect the routes you still need to use.",
      },
      {
        q: "How long does a Smyrna interior repaint usually take?",
        a: "Wallpaper removal and cabinet finishing can add preparation and curing time beyond a straightforward wall repaint. We base the schedule on the actual surfaces and provide it before work starts.",
      },
    ],
  },
  {
    slug: "woodstock",
    name: "Woodstock",
    county: "Cherokee County",
    metaDescription:
      "Interior painting in Woodstock, GA: replace scuffed builder-grade flat paint in 2000s+ subdivision homes with durable, carefully prepared finishes. Free estimate.",
    introHeading: "The First Repaint After Builder-Grade Flat Paint",
    intro: [
      "In Woodstock's 2000s+ subdivisions, the first repaint often starts with the same complaint: builder-grade flat paint shows scuffs, marks and touch-ups long before the owners are ready for a full remodel.",
      "A more durable finish can make those rooms easier to live with, but the existing marks and patched spots still need preparation. The goal is a consistent surface, not simply a darker or shinier coat over every old flaw.",
    ],
    scopes: [
      {
        title: "Walls",
        text: "Builder flat walls can be updated with a sheen chosen for scuff resistance and cleaning, especially in hallways, family rooms and children's bedrooms.",
      },
      {
        title: "Ceilings",
        text: "Ceilings can be repainted where old marks or uneven touch-ups are visible, with walls, fixtures and floors protected during the work.",
      },
      {
        title: "Cabinet painting",
        text: "Cabinet painting can be considered when a kitchen update is part of the first repaint cycle. We check the cabinet finish and preparation needs separately from the wall work.",
      },
      {
        title: "Prep & repairs",
        text: "Scuffs, nail holes and visible touch-up areas are reviewed before painting. Cleaning, patching, sanding and primer are used where needed to give the new finish a uniform base.",
      },
    ],
    faqs: [
      {
        q: "Can builder-grade flat paint be upgraded to a more durable finish?",
        a: "Yes, after the walls are cleaned and prepared. The appropriate sheen depends on the room and the condition of the existing coating; we discuss the trade-off between hiding imperfections and making the surface easier to wipe.",
      },
      {
        q: "Can I live in a Woodstock subdivision home during the repaint?",
        a: "Usually, yes. We can sequence the rooms and agree where furniture needs to go, while keeping essential routes and rooms available as the work moves through the house.",
      },
      {
        q: "Are scuffs and old touch-up marks repaired before painting?",
        a: "Minor holes and surface damage can be patched and sanded as part of preparation. Marks that are only on the surface may need cleaning or primer rather than a repair; we decide that after seeing the walls.",
      },
      {
        q: "How long does a typical Woodstock home repaint take?",
        a: "The number of rooms, the amount of preparation and whether ceilings or trim are included all affect the schedule. We give you a room-by-room scope and expected sequence after the walkthrough.",
      },
    ],
  },
  {
    slug: "acworth",
    name: "Acworth",
    county: "Cobb County",
    metaDescription:
      "Interior painting in Acworth, GA: humidity-aware preparation and mildew-resistant bathroom and kitchen paints for lake homes near Lake Acworth and Allatoona. Free estimate.",
    introHeading: "Humidity-Aware Paint for Lake-Home Kitchens and Baths",
    intro: [
      "Lake homes near Lake Acworth and Lake Allatoona can have bathrooms and kitchens where humidity is part of daily life. Paint selection matters, but so do ventilation, surface cleaning and the condition of the walls underneath.",
      "A mildew-resistant coating can be a useful part of the right scope. It should not be used to cover an active moisture problem, so we look at the room and its preparation needs before recommending a finish.",
    ],
    scopes: [
      {
        title: "Walls",
        text: "Bathroom and kitchen walls can be painted with a moisture-appropriate coating after the existing surface is cleaned and any mildew or damage is addressed.",
      },
      {
        title: "Ceilings",
        text: "Humid-room ceilings are checked for staining, peeling and mildew before a coating is selected. The preparation plan accounts for the cause of the surface problem where it is visible.",
      },
      {
        title: "Cabinet painting",
        text: "Lake-home kitchen cabinets can be considered for painting when the existing finish is sound enough to prepare. We discuss sheen, cleaning expectations and curing time before starting.",
      },
      {
        title: "Prep & repairs",
        text: "Preparation can include cleaning, mildew treatment appropriate to the surface, patching and priming. Active leaks or ventilation problems need to be identified rather than concealed by paint.",
      },
    ],
    faqs: [
      {
        q: "Are mildew-resistant paints enough for a humid Acworth bathroom?",
        a: "They can help the finished surface, but they do not fix a leak or inadequate ventilation. We look at those conditions and the existing coating before recommending preparation and a moisture-appropriate paint.",
      },
      {
        q: "Can I stay in a lake home while the kitchen or bathroom is painted?",
        a: "Often, yes, with a plan for which room is unavailable and when. We discuss ventilation, drying time and access to essential spaces before scheduling the work.",
      },
      {
        q: "What prep is included when mildew or peeling is present?",
        a: "The surface is assessed first. Cleaning, removal of unsound coating, patching and priming may be needed, and any active moisture source should be addressed. The exact preparation is written into the scope after the visit.",
      },
      {
        q: "How long does painting an Acworth lake home usually take?",
        a: "Humid-room preparation and drying conditions can affect the schedule alongside the room count. We explain the sequence and expected downtime after seeing the kitchen, bathroom or other spaces involved.",
      },
    ],
  },
  {
    slug: "alpharetta",
    name: "Alpharetta",
    county: "Fulton County",
    metaDescription:
      "Interior painting in Alpharetta, GA: cabinet painting for large Windward and Avalon kitchens and careful access for two-story great rooms. Free estimate.",
    introHeading: "Large Kitchens, Cabinet Finishes and Two-Story Great Rooms",
    intro: [
      "Large kitchens in Windward and Avalon often make cabinet painting a meaningful part of an interior update. The doors, drawers, existing coating and daily use all need to be considered before a finish is chosen.",
      "Two-story great rooms add height and long sightlines. Access, protection of the floor below and a consistent color across connected walls are planned before the first coat goes on.",
    ],
    scopes: [
      {
        title: "Walls",
        text: "Two-story great rooms and connected living areas can be painted with a consistent palette, with wall height and transitions to adjoining rooms included in the scope.",
      },
      {
        title: "Ceilings",
        text: "High ceilings require an access and protection plan. We account for the height, fixtures and cut lines rather than treating them like a standard bedroom ceiling.",
      },
      {
        title: "Cabinet painting",
        text: "Large Windward and Avalon kitchens can be scoped for cabinet painting with doors, drawers, hardware and the existing finish reviewed individually.",
      },
      {
        title: "Prep & repairs",
        text: "Walls are patched and sanded where needed, while cabinets require their own cleaning and preparation. Floors, furnishings and adjacent surfaces are protected before work begins.",
      },
    ],
    faqs: [
      {
        q: "What does cabinet painting preparation involve in a large Alpharetta kitchen?",
        a: "We review the cabinet material and existing coating, then plan cleaning, sanding or other preparation, removal and labeling of doors and hardware, and the finish process. The exact scope depends on the cabinets and the desired result.",
      },
      {
        q: "How do you handle a two-story great room?",
        a: "The access method and protection plan are established before painting. We protect the floor and furnishings below and plan the high walls and ceiling lines so the finish is consistent across the room.",
      },
      {
        q: "Can I remain at home during an Alpharetta interior repaint?",
        a: "Usually, yes, but a great room or kitchen may be a central part of daily life. We sequence the work and explain which spaces need to be clear, including any extra time cabinet finishes need to cure.",
      },
      {
        q: "How long does a typical Alpharetta painting project take?",
        a: "Cabinet painting and high-room access can add time beyond the wall area alone. We provide a schedule based on the rooms, surfaces and preparation identified during the visit.",
      },
    ],
  },
  {
    slug: "decatur",
    name: "Decatur",
    county: "DeKalb County",
    metaDescription:
      "Interior painting in Decatur, GA: plaster-wall preparation for 1920s–40s bungalows and lead-safe care points for pre-1978 homes. Free estimate.",
    introHeading: "Plaster Walls, Older Homes and Careful Preparation",
    intro: [
      "Decatur's 1920s–40s bungalows often have plaster walls with cracks, old patches or layers of previous paint. A good repaint starts by understanding which surfaces can be repaired and which need more than a quick fill.",
      "Pre-1978 homes also bring a factual care point: lead-based paint may be present. If painted surfaces will be disturbed, the preparation plan should address testing and lead-safe work practices where required before sanding or scraping begins.",
    ],
    scopes: [
      {
        title: "Walls",
        text: "Plaster walls can be repaired and painted with attention to cracks, old patches and the texture of the surrounding surface, rather than treating every wall as modern drywall.",
      },
      {
        title: "Ceilings",
        text: "Older plaster ceilings are inspected for cracks, loose areas and previous repairs before paint. The preparation is matched to the condition of the ceiling.",
      },
      {
        title: "Cabinet painting",
        text: "Bungalow kitchen cabinets can be considered for painting when they are structurally sound. Existing coatings and the age of the home are part of the preparation conversation.",
      },
      {
        title: "Prep & repairs",
        text: "Preparation may include plaster repair, patching and priming. In pre-1978 homes, possible lead-based paint is a care point when surfaces will be disturbed, and lead-safe practices should be addressed where required.",
      },
    ],
    faqs: [
      {
        q: "Can you repair plaster before painting a Decatur bungalow?",
        a: "Minor cracks and damaged areas can be included when they are identified in the scope. We inspect whether the plaster is sound and distinguish a surface repair from a larger plaster or drywall issue before painting.",
      },
      {
        q: "What does the pre-1978 lead-paint care point mean for my project?",
        a: "Homes built before 1978 may contain lead-based paint. If preparation will disturb painted surfaces, testing and lead-safe work practices may be required depending on the conditions and applicable rules. We discuss that before sanding or scraping, without assuming every older home has the same scope.",
      },
      {
        q: "Can I stay in an older Decatur home during interior painting?",
        a: "Often, yes, with a room-by-room plan. If plaster repair or lead-safe containment is needed, the affected area may need to remain closed longer than a simple repaint, so we explain the access plan before work begins.",
      },
      {
        q: "How long does painting a typical Decatur bungalow take?",
        a: "Plaster repairs, the number of rooms and any special preparation for older painted surfaces can change the schedule. We provide a scope and sequence after the walkthrough rather than estimating from square footage alone.",
      },
    ],
  },
];

export const getPaintingCity = (slug?: string) => paintingCities.find((city) => city.slug === slug);
