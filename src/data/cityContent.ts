/**
 * Shape of the local copy for one city page of any service
 * (/kitchen-remodel/{slug}, /bathroom-remodel/{slug}, …).
 * No imports: src/seo/routes.ts loads the city data files in Node.
 */
export interface CityContent {
  slug: string;
  name: string;
  /** Shown above the H1. */
  county: string;
  metaDescription: string;
  /** Neighborhoods and landmarks supplied by the owner, when there are any. */
  areas?: string[];
  introHeading: string;
  intro: string[];
  faqs: { q: string; a: string }[];
}
