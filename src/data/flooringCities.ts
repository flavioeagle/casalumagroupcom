/**
 * Flooring Installation city pages (/flooring/{slug}).
 *
 * Keep this file free of React, DOM, asset and "@/" imports: src/seo/routes.ts
 * loads it in Node to generate one head entry per city.
 *
 * Owner rules: the structure repeats across cities, the text must not. No
 * prices appear here. The mother page has no real flooring gallery, so these
 * pages do not invent one.
 */
import type { CityContent } from "./cityContent";

export interface FlooringCity extends CityContent {
  materials: { title: string; text: string }[];
}

export const flooringCities: FlooringCity[] = [
  {
    slug: "marietta",
    name: "Marietta",
    county: "Cobb County",
    metaDescription:
      "Flooring installation in Marietta, GA: hardwood refinishing in East Cobb homes and carpet-to-hardwood upgrades near Marietta Square. Free estimate.",
    introHeading: "Hardwood Floors and Carpet-to-Wood Upgrades",
    intro: [
      "In East Cobb homes from the 1980s and 1990s, hardwood may already be part of the house, waiting for a refinishing rather than a replacement. Where the boards are sound, restoring them can keep the character of the home while renewing the surface.",
      "Near Marietta Square, older homes often have rooms where carpet is ready to come up and a wood floor is the goal. The right choice depends on what is under the carpet, the condition of the subfloor and how each room is used.",
    ],
    materials: [
      {
        title: "Luxury vinyl plank (LVP)",
        text: "For East Cobb homes where carpet is being replaced, LVP gives a durable, water-resistant surface that can run through living areas and hallways without a long series of transitions.",
      },
      {
        title: "Hardwood",
        text: "In 1980s–90s East Cobb homes, existing hardwood can often be refinished when the boards are sound. New hardwood can also be considered where carpet is being removed and the subfloor is suitable.",
      },
      {
        title: "Laminate",
        text: "Laminate can suit dry living areas and bedrooms, but for a carpet-to-hardwood upgrade near Marietta Square it is worth comparing its feel and moisture tolerance with hardwood and LVP before choosing.",
      },
    ],
    faqs: [
      {
        q: "Can I live at home during a flooring project in Marietta?",
        a: "Usually, yes. We plan the work room by room where possible, and in East Cobb homes with multiple living areas that can leave part of the house usable. We tell you which rooms will be closed and when before installation begins.",
      },
      {
        q: "Do I need to move all my furniture before you arrive?",
        a: "We agree on the furniture plan before the start date. Large pieces may need to be moved out of the work area, and in older Marietta Square homes narrow rooms can require extra care. Tell us what needs to stay in place when you request the estimate.",
      },
      {
        q: "Can you refinish hardwood stairs in an East Cobb home?",
        a: "Stairs can be included when the treads and risers are suitable for refinishing or replacement. We check the existing wood, transitions and any squeaks at the visit, then scope the stairs with the adjoining floors.",
      },
      {
        q: "How do you handle moisture when replacing carpet near Marietta Square?",
        a: "We check the subfloor before recommending LVP, hardwood or laminate. If moisture is present, it has to be addressed first; LVP may be a better fit for some areas, while solid hardwood needs a suitable dry substrate.",
      },
    ],
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    county: "Fulton & DeKalb Counties",
    metaDescription:
      "Flooring installation in Atlanta, GA: Buckhead wide-plank hardwoods and intown condo or bungalow floors, including original pine and hardwood under carpet. Free estimate.",
    introHeading: "Wide-Plank Hardwood and Original Intown Floors",
    intro: [
      "Buckhead homes often call for wide-plank hardwood that can carry through large, open rooms without visual breaks. In those spaces, board direction, transitions and stairs are as important as the wood itself.",
      "Intown condos and bungalows can hide a different opportunity: original pine or hardwood under carpet. Before covering it with something new, it is worth finding out whether the existing floor can be repaired and refinished.",
    ],
    materials: [
      {
        title: "Luxury vinyl plank (LVP)",
        text: "In intown condos and bungalows, LVP is a practical choice where moisture or a lower-level subfloor makes solid hardwood less forgiving, while still giving connected rooms a consistent surface.",
      },
      {
        title: "Hardwood",
        text: "Buckhead wide-plank hardwoods suit large rooms and open plans. In older intown homes, original pine or hardwood under carpet may be a candidate for refinishing after the boards are inspected.",
      },
      {
        title: "Laminate",
        text: "Laminate offers a consistent finished surface for dry rooms, but condos and older bungalows need the subfloor, sound requirements and transitions checked before it is selected.",
      },
    ],
    faqs: [
      {
        q: "Can I stay in an intown condo or bungalow during installation?",
        a: "Often, but access needs planning. In a condo, elevator reservations and work-hour rules matter; in a bungalow with one main living area, we may need to sequence rooms so you can move through the house. We set that plan before work starts.",
      },
      {
        q: "What happens to furniture in a Buckhead flooring project?",
        a: "We identify which rooms need to be empty and what can be shifted as the work progresses. Large built-ins and heavy pieces are discussed individually, and we protect adjacent finished areas while materials move through the home.",
      },
      {
        q: "Can original pine or hardwood under carpet be restored?",
        a: "Sometimes. Once a small area is inspected, we can see whether the boards have enough thickness, are free of serious damage and are worth refinishing. If not, new hardwood or LVP can be considered for the room.",
      },
      {
        q: "Are stairs part of a wide-plank hardwood upgrade?",
        a: "They can be. Stair treads, risers, nosing and the transition at the top need to be planned with the new floor so the heights and finishes meet cleanly. We measure the stairs as part of the scope.",
      },
    ],
  },
  {
    slug: "kennesaw",
    name: "Kennesaw",
    county: "Cobb County",
    metaDescription:
      "Flooring installation in Kennesaw, GA: replace worn subdivision carpet with LVP and choose rental-durable floors near Kennesaw State University. Free estimate.",
    introHeading: "Worn Carpet, Rentals and More Durable Floors",
    intro: [
      "Many Kennesaw subdivision homes are ready for a practical flooring change: worn carpet comes out and LVP or hardwood goes in. The layout usually stays the same, so preparation and product selection drive the project.",
      "Near Kennesaw State University, rental floors have to handle frequent turnover. A surface that cleans easily and tolerates everyday traffic can be more useful than a delicate finish that needs constant attention.",
    ],
    materials: [
      {
        title: "Luxury vinyl plank (LVP)",
        text: "For subdivision homes replacing worn carpet, LVP handles daily traffic and is easy to clean. Near KSU rentals, it is especially useful between tenants because spills do not require the same upkeep as carpet.",
      },
      {
        title: "Hardwood",
        text: "Hardwood can work in dry main living areas when the subfloor is sound. For a rental, weigh its appearance against the maintenance and refinishing needs that come with wood.",
      },
      {
        title: "Laminate",
        text: "Laminate is an option for dry rooms, but in high-turnover rentals it is important to compare its moisture tolerance and repairability with LVP before making a selection.",
      },
    ],
    faqs: [
      {
        q: "Can we live in a Kennesaw subdivision home while carpet is replaced?",
        a: "Usually, yes. We can sequence the work so bedrooms or living areas remain available when the layout allows. You will need to keep foot traffic off newly finished or newly installed areas until we tell you they are ready.",
      },
      {
        q: "Do I have to move furniture out of every room?",
        a: "Only the rooms being worked on need to be cleared, unless we agree on a phased plan. For rentals near KSU, scheduling during a vacancy is simpler, but we can discuss occupied homes and what must be moved before the start date.",
      },
      {
        q: "Can you install LVP on stairs in a subdivision home?",
        a: "LVP can be used on some stairs with the right matching treads and nosing. We check the existing stair construction and the transition at the top before including it in the scope.",
      },
      {
        q: "Is LVP a good choice for a rental near Kennesaw State University?",
        a: "It is a practical option because it resists water at the plank level and is easy to clean between tenants. The subfloor still needs to be dry and level, and the product's wear layer and warranty should be considered for rental use.",
      },
    ],
  },
  {
    slug: "roswell",
    name: "Roswell",
    county: "Fulton County",
    metaDescription:
      "Flooring installation in Roswell, GA: refinish original hardwoods in historic homes and choose waterproof LVP for lower levels near the Chattahoochee. Free estimate.",
    introHeading: "Refinishing Original Wood and Managing Lower-Level Moisture",
    intro: [
      "Historic Roswell homes can have original hardwoods that are worth preserving. A careful inspection shows whether the boards can be refinished, where repairs are needed and how much of the original floor can remain.",
      "Closer to the Chattahoochee, moisture changes the conversation for lower levels. Waterproof LVP can be a practical surface there, but it should be installed only after the subfloor and the source of any dampness are understood.",
    ],
    materials: [
      {
        title: "Luxury vinyl plank (LVP)",
        text: "Waterproof LVP is a strong choice for lower levels near the Chattahoochee, where moisture can make solid wood a less predictable choice. The subfloor still needs to be dry and properly prepared.",
      },
      {
        title: "Hardwood",
        text: "Historic Roswell homes may have original hardwoods worth refinishing. We check board condition, previous sanding and the subfloor before recommending restoration or new wood.",
      },
      {
        title: "Laminate",
        text: "Laminate can work in dry upper rooms, but lower levels with moisture concerns need careful product selection and subfloor preparation before a floating floor is installed.",
      },
    ],
    faqs: [
      {
        q: "Can I stay at home while historic hardwoods are refinished?",
        a: "You can often remain in the house, but refinishing creates dust and the floors cannot be used while finishes cure. We discuss room-by-room access and the products being used so you can plan around the work.",
      },
      {
        q: "Do I need to remove furniture before hardwood refinishing?",
        a: "The rooms being refinished generally need to be empty. We agree on the furniture plan in advance, including any pieces that need special handling in an older Roswell home with tight doorways or stairs.",
      },
      {
        q: "Can original hardwood stairs be refinished too?",
        a: "Often, if the treads have enough remaining material and the structure is sound. We check for previous sanding, loose treads and squeaks before recommending refinishing rather than replacement.",
      },
      {
        q: "What flooring works in a lower level near the Chattahoochee?",
        a: "Waterproof LVP is often a practical choice for a lower level with moisture concerns, but the subfloor still has to be assessed. Any active moisture problem must be corrected before a new floor is installed.",
      },
    ],
  },
  {
    slug: "sandy-springs",
    name: "Sandy Springs",
    county: "Fulton County",
    metaDescription:
      "Flooring installation in Sandy Springs, GA: uncover hardwood in 1960s–80s ranches and plan LVP, hardwood or laminate for Perimeter condos. Free estimate.",
    introHeading: "Hardwood Under Carpet in Ranches and Condos",
    intro: [
      "Sandy Springs ranches from the 1960s through the 1980s can have hardwood under carpet. If the boards are sound, refinishing them preserves part of the original house; if not, new flooring can be planned for the same footprint.",
      "Around Perimeter, condos add building rules and shared construction to the decision. Underlayment, sound control, elevator access and the condition of the subfloor all belong in the plan before a material is chosen.",
    ],
    materials: [
      {
        title: "Luxury vinyl plank (LVP)",
        text: "For Perimeter condos and ranch lower levels, LVP offers a resilient surface with straightforward cleaning. Condo underlayment and sound requirements should be checked before installation.",
      },
      {
        title: "Hardwood",
        text: "In 1960s–80s ranches, hardwood may be hiding under carpet. If it is sound, refinishing preserves the original material; new hardwood can be planned for dry areas where replacement makes more sense.",
      },
      {
        title: "Laminate",
        text: "Laminate can suit dry bedrooms and living areas, but in condos the subfloor, underlayment and association requirements should be settled before the product is ordered.",
      },
    ],
    faqs: [
      {
        q: "Can I live in a Sandy Springs ranch during a carpet-to-hardwood project?",
        a: "Usually, yes, with a room sequence. We tell you which rooms will be unavailable and when, and we plan a path through the house where possible. Newly finished hardwood needs time before normal foot traffic resumes.",
      },
      {
        q: "How is furniture handled in a Perimeter condo?",
        a: "We plan the empty rooms and the moving route before the appointment. Condo elevator and work-hour rules can affect how furniture and materials are moved, so those details are settled with the building in advance.",
      },
      {
        q: "Can you do stairs in a ranch or condo?",
        a: "Stairs can be included when they are part of the scope. We check the existing treads, nosing and transitions and explain whether refinishing, new hardwood or LVP is suitable for the staircase.",
      },
      {
        q: "What if the hardwood under my carpet has moisture damage?",
        a: "We inspect the boards and subfloor before recommending refinishing. Damaged sections may need repair or replacement, and moisture must be addressed first; LVP may be an alternative where the conditions suit it.",
      },
    ],
  },
  {
    slug: "smyrna",
    name: "Smyrna",
    county: "Cobb County",
    metaDescription:
      "Flooring installation in Smyrna, GA: Vinings hardwoods, Market Village townhomes and carpet-to-LVP upgrades in brick ranches. Free estimate.",
    introHeading: "Ranch Floors, Townhome Access and Vinings Hardwoods",
    intro: [
      "Smyrna's brick ranches are often candidates for a carpet-to-LVP change that makes the main living areas easier to maintain. Around Market Village, townhomes add stairs, shared walls and tighter access to the same decision.",
      "In Vinings, hardwood is often already part of the home's character. Whether the answer is refinishing, repair or a new wood floor, the transitions between rooms and the staircase need to be considered together.",
    ],
    materials: [
      {
        title: "Luxury vinyl plank (LVP)",
        text: "For ranches going carpet-to-LVP, it provides a continuous, durable surface. In townhomes, the plan also has to account for stairs, landings and transitions between levels.",
      },
      {
        title: "Hardwood",
        text: "Hardwood suits Vinings homes where existing floors can be refinished or new boards can be matched to the surrounding rooms. We check the condition and thickness of the original wood first.",
      },
      {
        title: "Laminate",
        text: "Laminate may fit dry areas of Market Village townhomes, but stairs and upper-level subfloors need to be assessed for sound, movement and the right transitions.",
      },
    ],
    faqs: [
      {
        q: "Can I stay home during a Smyrna carpet-to-LVP project?",
        a: "Usually, yes. In a ranch or townhome, we can discuss a sequence that leaves some rooms available, but stairs and hallways may be temporarily restricted while work is underway.",
      },
      {
        q: "Do Market Village townhomes need special furniture planning?",
        a: "Yes. Narrow stairs and shared walls make the moving plan important. We identify what must be removed from each room and how materials will be carried before the installation date.",
      },
      {
        q: "Can hardwood stairs be updated in a Vinings home?",
        a: "They can be refinished or replaced when the existing structure is suitable. We look at the treads, risers and transitions with the surrounding hardwood so the staircase and floors read as one finished surface.",
      },
      {
        q: "Is LVP suitable for a ranch with moisture concerns?",
        a: "LVP is water-resistant at the plank level and can be a practical choice for some moisture-prone areas, but it is not a cure for a wet subfloor. We check the source of moisture and the substrate before recommending it.",
      },
    ],
  },
  {
    slug: "woodstock",
    name: "Woodstock",
    county: "Cherokee County",
    metaDescription:
      "Flooring installation in Woodstock, GA: replace builder carpet and laminate with LVP or hardwood in 2000s and newer subdivision homes. Free estimate.",
    introHeading: "The First Flooring Upgrade in a Newer Subdivision Home",
    intro: [
      "In Woodstock's 2000s-and-newer subdivisions, builder carpet and laminate are common starting points. Replacing them with LVP or hardwood is a direct way to change how the main level feels without changing the floor plan.",
      "Because the homes are newer, the work often centers on product selection, subfloor preparation and clean transitions. Stairs, baseboards and doorways should be planned with the new floor rather than left for the end.",
    ],
    materials: [
      {
        title: "Luxury vinyl plank (LVP)",
        text: "In 2000s+ subdivisions, LVP is a straightforward replacement for builder carpet, especially in connected living areas and homes with pets. It can also simplify cleaning at busy entryways.",
      },
      {
        title: "Hardwood",
        text: "New hardwood can replace builder carpet or laminate where a long-term wood floor is desired. We check the subfloor and plan the stair and doorway transitions before installation.",
      },
      {
        title: "Laminate",
        text: "If the builder installed laminate, replacing it with a new product can be an option in dry rooms. We compare its wear layer and moisture tolerance with LVP and hardwood for the way you use the space.",
      },
    ],
    faqs: [
      {
        q: "Can I live at home while builder carpet is replaced?",
        a: "Usually, yes. In a newer subdivision home, we can often work through rooms in a planned sequence. We confirm which areas will be closed and how long you should stay off the new floor.",
      },
      {
        q: "Do I need to move all the furniture before LVP installation?",
        a: "The work areas need to be cleared or moved according to the agreed plan. We discuss beds, sectional sofas and other large pieces before the start date so there are no surprises when the crew arrives.",
      },
      {
        q: "Can LVP or hardwood be installed on stairs?",
        a: "Both may be options depending on the stair construction and the matching treads or nosing available. We measure the stairs and plan the transitions with the main floor rather than treating them as an afterthought.",
      },
      {
        q: "Does laminate make sense in a newer Woodstock home?",
        a: "It can in dry rooms, but if you are replacing builder carpet or laminate, compare its moisture tolerance and repair options with LVP and hardwood. The subfloor still needs to be flat and sound.",
      },
    ],
  },
  {
    slug: "acworth",
    name: "Acworth",
    county: "Cobb County",
    metaDescription:
      "Flooring installation in Acworth, GA: moisture-proof LVP for lake-home entryways and lower levels near Lake Acworth and Lake Allatoona. Free estimate.",
    introHeading: "Floors for Lake-Home Entryways and Lower Levels",
    intro: [
      "Lake homes near Lake Acworth and Lake Allatoona see wet shoes, humid air and traffic between indoor and outdoor spaces. Entryways and lower levels need a floor chosen with that daily exposure in mind.",
      "Moisture-proof LVP can be a practical answer in those areas, while hardwood may remain a good choice in dry upper rooms. The subfloor and any ongoing moisture source have to be addressed before either one goes down.",
    ],
    materials: [
      {
        title: "Luxury vinyl plank (LVP)",
        text: "Moisture-proof LVP is well suited to entryways and lower levels in lake homes near Lake Acworth and Allatoona, where wet shoes and humid air are part of daily life.",
      },
      {
        title: "Hardwood",
        text: "Hardwood can stay in dry upper living areas, but near the lake we check for moisture and subfloor movement before refinishing or installing new boards.",
      },
      {
        title: "Laminate",
        text: "Laminate is best considered for dry rooms away from entryways and lower-level moisture. The subfloor and vapor control need attention before a floating floor is installed.",
      },
    ],
    faqs: [
      {
        q: "Can I stay in a lake home while flooring is installed?",
        a: "Often, yes, but lower-level work can affect the main route through the house. We plan the rooms and access with you, and we explain any drying or acclimation time before normal use resumes.",
      },
      {
        q: "What furniture needs to be moved for a lower-level project?",
        a: "The rooms being floored need to be cleared or moved in phases. We plan this before work begins, especially where lake-home layouts have stairs or narrow access to the lower level.",
      },
      {
        q: "Can you install moisture-proof LVP on stairs?",
        a: "Some LVP systems have matching stair treads and nosing, while others are better limited to flat floors. We check the product and the existing stairs before recommending it for a staircase.",
      },
      {
        q: "How do you handle moisture near Lake Acworth or Lake Allatoona?",
        a: "We check the subfloor and the source of moisture first. Moisture-proof LVP can be a good surface for entryways and lower levels, but leaks, standing water or ongoing dampness must be corrected before installation.",
      },
    ],
  },
  {
    slug: "alpharetta",
    name: "Alpharetta",
    county: "Fulton County",
    metaDescription:
      "Flooring installation in Alpharetta, GA: extensive hardwood, stairs and wide-plank upgrades for large homes near Windward and Avalon. Free estimate.",
    introHeading: "Extensive Hardwood, Stairs and Wide-Plank Upgrades",
    intro: [
      "Large Alpharetta homes often have extensive hardwood across connected rooms. When it is time to refinish or replace it, the scope can include long runs, multiple transitions and a staircase that needs to match.",
      "In Windward and Avalon, wide-plank upgrades are as much about planning as about the boards. The direction of the floor, the stair treads and the transitions between rooms determine how cohesive the finished space feels.",
    ],
    materials: [
      {
        title: "Luxury vinyl plank (LVP)",
        text: "LVP can be useful in lower levels, mudrooms or high-traffic areas of large homes, especially where moisture resistance matters more than keeping every room in hardwood.",
      },
      {
        title: "Hardwood",
        text: "Extensive hardwood in Windward and Avalon homes can often be refinished. Wide-plank upgrades and stair treads should be planned together for consistent transitions and a unified appearance.",
      },
      {
        title: "Laminate",
        text: "Laminate can be an option for dry secondary rooms, but large open areas and stairs make product stability, underlayment and transitions especially important to review.",
      },
    ],
    faqs: [
      {
        q: "Can I live at home during a large hardwood project?",
        a: "Usually, but a large Alpharetta home may have several connected rooms under work at once. We plan a sequence and identify where the household can move through while finishes dry or new floors settle.",
      },
      {
        q: "How is furniture handled in a large Windward or Avalon home?",
        a: "We agree on which rooms must be emptied and which pieces can be moved in phases. Large sectionals, pianos and built-in pieces should be identified at the estimate so the plan is realistic.",
      },
      {
        q: "Can you upgrade stairs along with wide-plank hardwood?",
        a: "Yes, when the stair structure is suitable. Treads, risers, nosing and the landing transition are planned with the new floor so the staircase matches the adjoining rooms and the heights remain consistent.",
      },
      {
        q: "Can extensive hardwood be refinished instead of replaced?",
        a: "Often, if the boards have enough wear layer and the subfloor is sound. We check for previous sanding, deep damage and movement before recommending refinishing or a new wide-plank installation.",
      },
    ],
  },
  {
    slug: "decatur",
    name: "Decatur",
    county: "DeKalb County",
    metaDescription:
      "Flooring installation in Decatur, GA: refinish narrow-plank oak and original hardwoods in 1920s–40s bungalows, with squeak and subfloor repairs. Free estimate.",
    introHeading: "Original Hardwood and Subfloor Repairs in Old Bungalows",
    intro: [
      "Decatur's 1920s–40s bungalows can have narrow-plank oak and other original hardwoods that deserve a careful assessment before replacement. Refinishing may preserve the floor, but squeaks and subfloor problems need to be corrected first.",
      "These older houses are rarely perfectly level or quiet underfoot. A successful flooring project accounts for the structure below the boards as well as the finish you see, especially when several small rooms connect.",
    ],
    materials: [
      {
        title: "Luxury vinyl plank (LVP)",
        text: "LVP can work in bungalow kitchens, lower levels or areas where moisture is a concern, but original hardwoods are worth evaluating before they are covered or removed.",
      },
      {
        title: "Hardwood",
        text: "Narrow-plank oak and other original hardwoods in 1920s–40s bungalows may be candidates for refinishing. Squeaks and subfloor repairs should be addressed before the final finish.",
      },
      {
        title: "Laminate",
        text: "Laminate can suit dry rooms, but in an old bungalow the subfloor may need leveling and squeak repairs before any floating floor goes down.",
      },
    ],
    faqs: [
      {
        q: "Can I live in a Decatur bungalow while floors are refinished?",
        a: "It is possible, but a small bungalow can make access difficult when the main rooms are being done. We discuss a room sequence, drying time and any days you may need to be away before work starts.",
      },
      {
        q: "Do I need to move furniture out of a small bungalow?",
        a: "The rooms being refinished or floored generally need to be empty. We plan the moving route and identify heavy pieces in advance, because narrow doorways and stairs leave less room for improvisation.",
      },
      {
        q: "Can squeaky hardwood stairs be repaired?",
        a: "Squeaks can often be addressed by fastening loose treads and repairing the support beneath them. We inspect the stairs and subfloor before refinishing so the repairs happen before the final finish.",
      },
      {
        q: "What if original narrow-plank oak has subfloor damage?",
        a: "We assess whether the boards can be refinished and whether the subfloor needs repair or leveling first. If moisture or movement is present, it must be corrected; otherwise a new floor can carry the same problem.",
      },
    ],
  },
];

export function getFlooringCity(slug: string | undefined): FlooringCity | undefined {
  return flooringCities.find((c) => c.slug === slug);
}
