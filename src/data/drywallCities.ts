/**
 * Drywall & Repairs city pages (/drywall-repairs/{slug}).
 *
 * Keep this file free of React, DOM, asset and "@/" imports: src/seo/routes.ts
 * loads it in Node to generate one head entry per city.
 *
 * Owner rules: the structure repeats across cities, the text must not. Local
 * copy uses only the housing and neighborhood facts supplied for each city.
 * No prices appear here; the approved range is reused from the mother page.
 */
import type { CityContent } from "./cityContent";

export interface DrywallCity extends CityContent {
  scopes: { title: string; text: string }[];
}

export const drywallCities: DrywallCity[] = [
  {
    slug: "marietta",
    name: "Marietta",
    county: "Cobb County",
    metaDescription:
      "Drywall and repairs in Marietta, GA: ceiling cracks and nail pops in East Cobb 1980s–90s homes, plus water stains from upstairs baths. Free estimate.",
    introHeading: "Ceiling Cracks, Nail Pops and Upstairs-Bath Stains",
    intro: [
      "East Cobb homes built in the 1980s and 1990s can develop ceiling cracks and nail pops as framing and finishes move over time. The repair needs to address the visible damage and leave the surrounding surface ready for paint.",
      "Water stains from an upstairs bathroom are a different kind of repair. Before replacing or sealing drywall, the source of the leak needs to be identified and the affected material checked for softness or swelling.",
    ],
    scopes: [
      {
        title: "Patches",
        text: "Ceiling cracks, nail pops and small wall damage in 1980s–90s East Cobb homes are opened, secured and filled as needed before finishing.",
      },
      {
        title: "Water damage",
        text: "Stained or softened drywall below an upstairs bath is assessed after the leak is addressed; damaged sections are removed back to sound material.",
      },
      {
        title: "Texture matching",
        text: "The surrounding wall or ceiling texture is reviewed before a patch is finished, with an honest recommendation when a larger blend area will look better.",
      },
      {
        title: "Finishing",
        text: "Repairs are taped, coated, sanded and primed to a paint-ready surface, with painting included only when it is part of the scope.",
      },
    ],
    faqs: [
      {
        q: "How quickly can a small East Cobb drywall repair be done?",
        a: "A small patch is usually a focused repair, but joint compound still needs drying time between coats and before sanding. We explain whether the work can be completed in one visit or needs a return for finishing and primer.",
      },
      {
        q: "Can you match the texture around a ceiling crack?",
        a: "Common wall and ceiling textures can often be blended closely. An older or heavier texture may need a larger feathered area or a broader re-texture to look right, and we will tell you that before promising an invisible patch.",
      },
      {
        q: "What is the process for a water stain from an upstairs bathroom?",
        a: "The leak source needs to be fixed first. We then check whether the drywall is sound, remove softened or otherwise damaged material, let the area dry and rebuild the section. Sound stained drywall may need stain-blocking primer before paint.",
      },
      {
        q: "Will my Marietta repair be paint-ready when you leave?",
        a: "The repair can be finished and primed to the agreed paint-ready level. For the least visible color transition, repainting the whole wall or ceiling section is often better than touching up only the patch, because older paint can change color over time.",
      },
    ],
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    county: "Fulton & DeKalb Counties",
    metaDescription:
      "Drywall and repairs in Atlanta, GA: intown plaster-and-lath repairs that blend plaster and drywall, plus large-format finishing for Buckhead homes. Free estimate.",
    introHeading: "Plaster-and-Lath Repairs and Broad, Even Finishes",
    intro: [
      "Intown Atlanta homes can have plaster-and-lath walls where a repair is not as simple as cutting out a modern drywall panel. The surrounding plaster, the lath and the transition to any new board all affect how the patch should be built.",
      "Buckhead projects often involve broad wall and ceiling surfaces where a small finish inconsistency can read across the room. Careful taping, wide feathering and a consistent final surface matter as much as the replacement board.",
    ],
    scopes: [
      {
        title: "Patches",
        text: "Intown plaster-and-lath damage is assessed for loose plaster and exposed lath, with a repair approach that can blend old plaster and new drywall where appropriate.",
      },
      {
        title: "Water damage",
        text: "Water-damaged wall or ceiling material is removed only after the source is addressed, with the surrounding plaster or drywall checked before the opening is rebuilt.",
      },
      {
        title: "Texture matching",
        text: "The finish is matched to the existing plaster or drywall surface, including its texture and flatness, rather than assuming a standard modern wall texture will blend.",
      },
      {
        title: "Finishing",
        text: "Large Buckhead wall and ceiling areas are taped and finished for a consistent paint-ready surface, with joints feathered and sanded to suit the surrounding room.",
      },
    ],
    faqs: [
      {
        q: "Can a plaster-and-lath wall be repaired with new drywall?",
        a: "Sometimes, yes. We first check whether the surrounding plaster is stable and how the lath is supporting it. The repair may involve securing loose plaster, rebuilding a section with new board and blending the transition so the old and new surfaces meet cleanly.",
      },
      {
        q: "How honest are you about matching an older plaster texture?",
        a: "We will tell you when a close blend is realistic and when a larger finishing area is the better recommendation. Plaster can have irregular texture and thickness, so a small patch that is technically filled may still need broader blending to look natural.",
      },
      {
        q: "What happens when water damages an intown wall or ceiling?",
        a: "The water source must be corrected before the finish is rebuilt. We assess whether the material is sound, remove damaged sections and allow the area to dry, then repair the plaster or drywall and prepare it for primer and paint.",
      },
      {
        q: "What paint-ready finish should I expect on a Buckhead repair?",
        a: "The scope defines whether the area is patched, sanded, textured and primed, and whether painting is included. On broad, visible surfaces, we discuss the finish level and the likelihood that a full wall or ceiling repaint will give the most consistent result.",
      },
    ],
  },
  {
    slug: "kennesaw",
    name: "Kennesaw",
    county: "Cobb County",
    metaDescription:
      "Drywall and repairs in Kennesaw, GA: paint-ready patches for rental turnovers near KSU and drywall work for subdivision garage conversions. Free estimate.",
    introHeading: "Rental-Turnover Patches and Garage Conversion Finishing",
    intro: [
      "Near Kennesaw State University, rental turnovers often call for practical, paint-ready repairs between tenants. Holes, dents and worn corners need to be patched efficiently without skipping the drying and finishing steps that keep them from showing through.",
      "In Kennesaw subdivisions, garage conversions and bonus spaces can require new drywall as well as repairs. The scope may include hanging board, taping joints and finishing the room to the level needed for its next use.",
    ],
    scopes: [
      {
        title: "Patches",
        text: "Rental-turnover holes, dents and corner damage are repaired with a paint-ready finish in mind, while larger openings are cut back and rebuilt cleanly.",
      },
      {
        title: "Water damage",
        text: "If a garage conversion or rental has water-damaged board, the source is addressed before the damaged section is removed and the surrounding framing is checked.",
      },
      {
        title: "Texture matching",
        text: "Existing wall and ceiling texture is reviewed before patching so a rental repair or converted garage does not end with a noticeably different smooth island.",
      },
      {
        title: "Finishing",
        text: "Garage conversions can include new drywall hanging, taping and finishing, with the final level chosen for the room's intended use and the paint scope.",
      },
    ],
    faqs: [
      {
        q: "Can small rental repairs be completed between tenants near KSU?",
        a: "They can often be scheduled as a focused turnover repair, but compound drying and primer still take time. We review the number and size of patches first, then give you a realistic sequence for the date the property needs to be ready.",
      },
      {
        q: "Will a patched rental wall match the surrounding texture?",
        a: "We aim to blend the existing texture and will explain where a close match is possible. If the wall has an unusual finish or many old repairs, a broader texture or full-wall repaint may be more honest than promising a perfect spot repair.",
      },
      {
        q: "How do you handle water damage in a garage conversion?",
        a: "The leak or moisture source needs to be corrected before new board goes in. We remove damaged drywall, check the exposed area and rebuild the section only when the surrounding materials are suitable for finishing.",
      },
      {
        q: "What does paint-ready mean for a garage or bonus room?",
        a: "It means the board is installed and the joints are finished to the agreed level, sanded and primed when included. We clarify whether final paint, trim and any texture work are part of the estimate so the room's next step is clear.",
      },
    ],
  },
  {
    slug: "roswell",
    name: "Roswell",
    county: "Fulton County",
    metaDescription:
      "Drywall and repairs in Roswell, GA: moisture-damaged drywall near the Chattahoochee and careful plaster repair for historic homes. Free estimate.",
    introHeading: "Moisture Damage and Plaster Repairs With a Light Touch",
    intro: [
      "Moisture-damaged drywall near the Chattahoochee needs more than a coat of stain blocker. The source of the moisture, the condition of the board and the surrounding materials all determine what should be removed and rebuilt.",
      "Historic Roswell homes can also have plaster that deserves a careful repair approach. The goal is to stabilize and blend the damaged area without unnecessarily disturbing sound original material.",
    ],
    scopes: [
      {
        title: "Patches",
        text: "Historic plaster repairs are planned around loose material, cracks and the surrounding wall surface, while modern drywall patches are cut back to solid board.",
      },
      {
        title: "Water damage",
        text: "Moisture-damaged drywall is assessed after the source is corrected, with softened or swollen sections removed and the area dried before new finishing begins.",
      },
      {
        title: "Texture matching",
        text: "Plaster texture and older wall finishes are reviewed before blending a repair, with a clear recommendation when a wider finish area will be less noticeable.",
      },
      {
        title: "Finishing",
        text: "Repairs are finished to a paint-ready surface with the level of taping, coating, sanding and priming suited to the wall or ceiling and the agreed paint scope.",
      },
    ],
    faqs: [
      {
        q: "What is the water-damage process for a Roswell home near the Chattahoochee?",
        a: "First the moisture source needs to be corrected. We then check for swelling, softness or other damage, remove unsound material and let the area dry before rebuilding. Sound stained surfaces may need a stain-blocking primer rather than replacement.",
      },
      {
        q: "Can you repair historic plaster without making the damage larger?",
        a: "We try to preserve sound material, but loose plaster cannot simply be covered. The repair is planned around what is actually stable, and we explain where securing, patching or a larger transition is needed to make the finished wall sound.",
      },
      {
        q: "Can you match the texture of an older Roswell wall?",
        a: "Often we can achieve a close blend, but irregular plaster and older finishes may require a wider feather or a larger re-finished area. We discuss that limitation before starting instead of promising that every patch will disappear completely.",
      },
      {
        q: "How paint-ready will a historic-home repair be?",
        a: "The agreed finish can include smoothing, texture blending and primer. Because older paint and plaster can vary across a wall, we also explain whether a full-wall repaint is the better way to make the color and sheen consistent.",
      },
    ],
  },
  {
    slug: "sandy-springs",
    name: "Sandy Springs",
    county: "Fulton County",
    metaDescription:
      "Drywall and repairs in Sandy Springs, GA: popcorn ceiling removal prep and skim coating for 1960s–80s ranches, plus Perimeter condo repairs. Free estimate.",
    introHeading: "Popcorn Ceiling Prep, Skim Coating and Condo Repairs",
    intro: [
      "Sandy Springs ranches from the 1960s through the 1980s can have popcorn ceilings that owners want to update. Removal preparation and skim coating are separate stages from a simple patch, and the condition underneath decides how much finishing is needed.",
      "Perimeter condos often need smaller, carefully contained wall and ceiling repairs. Access, protection of adjacent finishes and the final paint-ready surface matter when the work is inside a compact unit.",
    ],
    scopes: [
      {
        title: "Patches",
        text: "Condo wall and ceiling patches are cut back and finished with protection for the surrounding room, while ranch repairs can address cracks and damaged board before larger ceiling work.",
      },
      {
        title: "Water damage",
        text: "Water-damaged sections are assessed after the leak is corrected, with stained or softened drywall removed where needed and the remaining surface checked before finishing.",
      },
      {
        title: "Texture matching",
        text: "Popcorn removal prep and skim coating are planned around the existing ceiling, and wall patches are blended to the surrounding texture rather than left as smooth spots.",
      },
      {
        title: "Finishing",
        text: "Skim-coated ceilings and repaired condo walls are sanded and primed to the agreed paint-ready level, with the final texture and paint scope made clear.",
      },
    ],
    faqs: [
      {
        q: "Does popcorn ceiling removal include skim coating in a Sandy Springs ranch?",
        a: "Not automatically. Removal can expose joints, patches or uneven areas that need skim coating before the ceiling is ready for primer. We inspect the ceiling and explain the preparation and finishing stages separately.",
      },
      {
        q: "Can a skim-coated ceiling be made perfectly smooth?",
        a: "The result depends on the condition of the ceiling and the agreed finish level. We will tell you what can be blended and where additional coating or a broader finish is needed, rather than promising that every old surface will become flawless.",
      },
      {
        q: "How are water-damaged condo walls handled in a Perimeter unit?",
        a: "The source of the water needs to be resolved first. We then assess the board, remove damaged sections and dry the opening before rebuilding and finishing it, while protecting the surrounding unit and any access route.",
      },
      {
        q: "Will a Sandy Springs repair be ready for paint?",
        a: "It can be finished and primed to the agreed level, with texture work included where needed. We clarify whether final painting is part of the scope and whether the whole wall or ceiling should be painted for a consistent appearance.",
      },
    ],
  },
  {
    slug: "smyrna",
    name: "Smyrna",
    county: "Cobb County",
    metaDescription:
      "Drywall and repairs in Smyrna, GA: Vinings finishing work, Market Village townhome repairs and ranch basement wall restoration. Free estimate.",
    introHeading: "Basement Wall Repairs and Clean Finishing Across Townhomes",
    intro: [
      "Smyrna ranches can have basement walls that need repair after damage, moisture or previous alterations. The finish should start with a sound surface and a clear understanding of what caused the problem.",
      "Vinings finishing work and Market Village townhome repairs often happen in visible, connected spaces. Clean joints, consistent texture and a paint-ready transition help the repair sit naturally within the room.",
    ],
    scopes: [
      {
        title: "Patches",
        text: "Ranch basement wall damage and townhome holes are repaired back to sound material, with the surrounding framing and board checked before the patch is finished.",
      },
      {
        title: "Water damage",
        text: "Basement or lower-level drywall affected by water is assessed after the source is addressed, with damaged sections removed and the area dried before replacement.",
      },
      {
        title: "Texture matching",
        text: "Vinings walls and Market Village townhome surfaces are reviewed for texture and sheen so the repair can be blended rather than finished as an obvious smooth patch.",
      },
      {
        title: "Finishing",
        text: "Joints are taped, coated and sanded to the agreed finish level, with primer and painting included when they are part of the project scope.",
      },
    ],
    faqs: [
      {
        q: "How fast can a small Smyrna wall repair be completed?",
        a: "A small patch may need less installation time than a basement wall rebuild, but compound still has to dry between coats. We explain the visit sequence and whether primer or texture work requires a return.",
      },
      {
        q: "Can you match the finish in a Vinings room?",
        a: "We can often blend common textures closely, but the existing wall finish and lighting affect how visible a repair is. We will recommend a larger blend or full-wall finish when that is the more honest route to a consistent result.",
      },
      {
        q: "What is the process for a basement wall with water damage?",
        a: "The moisture source needs to be corrected before the wall is rebuilt. We check the board and framing, remove damaged material and allow the area to dry, then replace and finish the section to the agreed level.",
      },
      {
        q: "What paint-ready finish is included for a townhome repair?",
        a: "The scope can include patching, sanding, texture and primer, with painting added when requested. We explain whether the repair is ready for a full-wall repaint or whether a small touch-up is likely to leave a visible sheen difference.",
      },
    ],
  },
  {
    slug: "woodstock",
    name: "Woodstock",
    county: "Cherokee County",
    metaDescription:
      "Drywall and repairs in Woodstock, GA: settling cracks, corner bead damage and garage or bonus-room finishing in 2000s+ subdivisions. Free estimate.",
    introHeading: "Settling Cracks, Corner Bead and Bonus-Room Finishing",
    intro: [
      "Woodstock's 2000s+ subdivisions can develop settling cracks and damaged corner bead as homes are used and finishes move. A lasting repair starts by securing the damaged area rather than simply filling the visible line.",
      "Garages and bonus rooms may need a different level of finishing from a main living space. We define whether the project is a small repair, new board installation or a fuller finish before work begins.",
    ],
    scopes: [
      {
        title: "Patches",
        text: "Settling cracks, nail pops and corner bead damage are opened and secured as needed before compound is applied, so the visible repair has a stable base.",
      },
      {
        title: "Water damage",
        text: "Water-damaged garage or bonus-room drywall is assessed after the leak is corrected, with unsound sections removed and the surrounding material checked.",
      },
      {
        title: "Texture matching",
        text: "The existing subdivision wall or ceiling texture is reviewed before a patch is blended, with a larger finishing area recommended when a small patch would stand out.",
      },
      {
        title: "Finishing",
        text: "Garage and bonus-room work can range from patch-and-prime repairs to new drywall taping and finishing, with the final paint-ready level agreed in advance.",
      },
    ],
    faqs: [
      {
        q: "How quickly can a small settling crack be repaired in Woodstock?",
        a: "The visible patch may be small, but the area still needs preparation and drying between coats. We check whether the crack is only in the finish or whether movement has damaged the joint, then explain the repair sequence.",
      },
      {
        q: "Can damaged corner bead be repaired without replacing the whole wall?",
        a: "Often, yes. The damaged section can be exposed and secured or replaced as needed, then refinished and blended into the adjoining wall. We inspect the corner first to see how far the damage extends.",
      },
      {
        q: "Will the texture around a garage or bonus-room patch match?",
        a: "Common textures can usually be blended closely, but a converted or previously repaired room may have more than one finish. We discuss what is realistic and whether a broader texture or full-wall paint will look more consistent.",
      },
      {
        q: "What does paint-ready finishing mean for a bonus room?",
        a: "It means the joints and repairs are finished to the agreed level, sanded and primed when included. We clarify whether final paint and trim are included so you know what remains before the room is furnished.",
      },
    ],
  },
  {
    slug: "acworth",
    name: "Acworth",
    county: "Cobb County",
    metaDescription:
      "Drywall and repairs in Acworth, GA: humidity-swollen lower-level drywall and leak repairs for lake homes near Lake Acworth and Lake Allatoona. Free estimate.",
    introHeading: "Humidity-Swollen Drywall and Leak Repairs in Lake Homes",
    intro: [
      "Lower levels in lake homes near Lake Acworth and Lake Allatoona can show swelling, softness or staining when humidity or a leak affects the drywall. The damaged board is only one part of the assessment.",
      "Before new material is installed, the source of the water needs to be addressed and the area dried. That gives the repair a better chance of lasting and helps prevent a new finish from hiding an active problem.",
    ],
    scopes: [
      {
        title: "Patches",
        text: "Lower-level wall and ceiling patches are cut back to sound board, with swollen or softened areas removed rather than covered over.",
      },
      {
        title: "Water damage",
        text: "Leak repairs begin after the source is corrected, with damaged drywall removed, the opening dried and the surrounding framing or board checked before rebuilding.",
      },
      {
        title: "Texture matching",
        text: "The existing lower-level wall or ceiling texture is reviewed before the new section is blended, including any variation caused by previous repairs.",
      },
      {
        title: "Finishing",
        text: "Replacement board is taped, coated and sanded to the agreed paint-ready level, with primer and painting included only when they are part of the estimate.",
      },
    ],
    faqs: [
      {
        q: "What is the process for humidity-swollen drywall in an Acworth lower level?",
        a: "We first look for the moisture source and check whether the board is swollen, soft or otherwise damaged. After the source is addressed and the area is dry, unsound sections are removed and rebuilt before finishing.",
      },
      {
        q: "Can a small leak repair be completed quickly?",
        a: "The patch itself may be small, but drying the cavity and allowing joint compound to cure can require more than one stage. We give you a realistic sequence after seeing the damage and confirming that the leak is no longer active.",
      },
      {
        q: "Can you match the texture in a previously repaired lake-home wall?",
        a: "We can often blend the existing texture, but older patches and humidity-related repairs may have left different finishes. We will recommend a wider blend or full-wall repaint when a small patch is unlikely to disappear.",
      },
      {
        q: "Will the repaired area be ready for paint?",
        a: "The agreed scope can leave the area sanded, textured and primed for paint. If the surrounding paint has aged or the wall has several old repairs, we explain why painting the full wall may produce a more even final appearance.",
      },
    ],
  },
  {
    slug: "alpharetta",
    name: "Alpharetta",
    county: "Fulton County",
    metaDescription:
      "Drywall and repairs in Alpharetta, GA: two-story foyer and great-room drywall work with scaffold-height access in Windward and Avalon homes. Free estimate.",
    introHeading: "High Foyers, Great Rooms and Consistent Drywall Finishing",
    intro: [
      "Two-story foyers and great rooms in Windward and Avalon homes can make drywall work a height and access project as well as a finishing project. The walls, ceilings and surrounding finishes need a safe, organized work plan.",
      "Large, visible surfaces also show joints and patches differently from a small bedroom. We consider the viewing angles, lighting and finish level when deciding how a repair or new section should be blended.",
    ],
    scopes: [
      {
        title: "Patches",
        text: "High foyer and great-room patches are planned around scaffold or other appropriate access, with the surrounding wall and ceiling finishes protected before work starts.",
      },
      {
        title: "Water damage",
        text: "Water-damaged high walls or ceilings are assessed after the source is corrected, with access and removal planned so damaged material can be replaced safely.",
      },
      {
        title: "Texture matching",
        text: "Large wall and ceiling surfaces are reviewed for texture and light exposure, with blending extended where needed to avoid a visible repair boundary.",
      },
      {
        title: "Finishing",
        text: "New or repaired drywall is taped and finished to the agreed level, with sanding, priming and any final painting coordinated with the height of the space.",
      },
    ],
    faqs: [
      {
        q: "How do you handle drywall work at scaffold height in an Alpharetta foyer?",
        a: "The access and protection plan comes first. We identify how the wall or ceiling will be reached, protect the floor and furnishings below and explain the setup before the repair or finishing work begins.",
      },
      {
        q: "How fast can a small high-wall repair be done?",
        a: "A small patch may require less board work, but access setup and compound drying still affect the schedule. We give you the expected stages after seeing the height and the surrounding finish.",
      },
      {
        q: "Can you match texture across a large great-room wall?",
        a: "Common textures can often be blended, but light across a large wall can reveal a small difference. We will tell you when a wider finish area or full-wall repaint is more likely to give a consistent result.",
      },
      {
        q: "What paint-ready finish should I expect in a two-story space?",
        a: "The scope can include finishing, sanding, texture and primer, with painting added when requested. We define the finish level and whether the full wall or ceiling will be painted so the final appearance is not left ambiguous.",
      },
    ],
  },
  {
    slug: "decatur",
    name: "Decatur",
    county: "DeKalb County",
    metaDescription:
      "Drywall and repairs in Decatur, GA: plaster and lath repair for 1920s–40s bungalows and blending old walls with new drywall in additions. Free estimate.",
    introHeading: "Plaster, Lath and Clean Transitions in Older Homes",
    intro: [
      "Decatur's 1920s–40s bungalows often have plaster walls and lath that need a different repair approach from modern drywall. Loose plaster, cracks and the condition of the lath determine how much of the original surface can stay.",
      "In additions, old walls may meet new drywall with different thicknesses, textures and movement. Blending that transition carefully is part of making the new space feel connected to the original home.",
    ],
    scopes: [
      {
        title: "Patches",
        text: "Plaster-and-lath patches are planned around loose material and the support behind it, while modern drywall openings are cut back and rebuilt to sound board.",
      },
      {
        title: "Water damage",
        text: "Water-damaged plaster or drywall is assessed after the source is corrected, with unsound material removed and the surrounding old wall checked before rebuilding.",
      },
      {
        title: "Texture matching",
        text: "Old plaster and new drywall textures are reviewed together so an addition or repair can be blended without assuming the two surfaces start from the same finish.",
      },
      {
        title: "Finishing",
        text: "Transitions are taped, coated and sanded to the agreed paint-ready level, with the finish adapted to the original wall and the new addition rather than forced into one generic texture.",
      },
    ],
    faqs: [
      {
        q: "Can a Decatur bungalow's plaster and lath be repaired instead of replaced?",
        a: "Often, yes, when the surrounding plaster and lath are still sound. Loose or failed material has to be addressed, and we explain whether securing and patching the original surface or rebuilding a section is the more appropriate repair.",
      },
      {
        q: "How do you blend an old wall with new drywall in an addition?",
        a: "We look at the thickness, flatness and texture on both sides of the transition. The joint may need wider feathering, additional preparation or a broader finish so the change in construction does not remain a visible line.",
      },
      {
        q: "How honest are you about matching old plaster texture?",
        a: "We will distinguish a close blend from a truly invisible repair. Irregular older plaster may require a larger area to be finished, and we explain that before work begins rather than promising a small patch will disappear under any lighting.",
      },
      {
        q: "Will a Decatur repair be paint-ready when finished?",
        a: "The agreed scope can leave the repair sanded, textured and primed for paint. Because old and new surfaces can absorb paint differently, we discuss primer and whether a full-wall repaint is the best final step.",
      },
    ],
  },
];

export const getDrywallCity = (slug?: string) => drywallCities.find((city) => city.slug === slug);
