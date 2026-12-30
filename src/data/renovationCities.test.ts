import { describe, expect, it } from "vitest";
import { BATHROOM_PRICE_RANGE, bathroomCities } from "./bathroomCities";
import { countertopCities } from "./countertopCities";
import { drywallCities } from "./drywallCities";
import { flooringCities } from "./flooringCities";
import { KITCHEN_PRICE_RANGE, kitchenCities } from "./kitchenCities";
import { paintingCities } from "./paintingCities";
import { RENOVATION_PHASES, remodelProcess, renovationCities } from "./renovationCities";
import { tileCities } from "./tileCities";
import { seoRoutes } from "@/seo/routes";

const pricesIn = (value: unknown) => JSON.stringify(value).match(/\$\s?\d+(?:,\d{3})*/g) ?? [];

describe("full home renovation city pages", () => {
  it("covers the same 10 cities as the other city pages, each prerendered and in the sitemap", () => {
    expect(renovationCities.map((city) => city.slug)).toEqual(kitchenCities.map((city) => city.slug));
    for (const city of renovationCities) {
      const route = seoRoutes.find((r) => r.path === `/full-renovation/${city.slug}`);
      expect(route?.title).toBe(`Full Home Renovation in ${city.name}, GA | CasaLuma Group`);
      expect(route?.description).toBe(city.metaDescription);
      expect(route?.sitemap).toBeDefined();
    }
  });

  it("points /full-renovation at /remodel and keeps it out of the sitemap", () => {
    const route = seoRoutes.find((r) => r.path === "/full-renovation");
    expect(route?.canonicalPath).toBe("/remodel");
    expect(route?.sitemap).toBeUndefined();
  });

  it("states no whole-home total: only the approved kitchen and bathroom ranges as components", () => {
    expect(pricesIn([renovationCities, remodelProcess])).toEqual([]);
    expect(pricesIn(KITCHEN_PRICE_RANGE)).toEqual(["$15,000", "$60,000"]);
    expect(pricesIn(BATHROOM_PRICE_RANGE)).toEqual(["$8,000", "$25,000"]);
  });

  it("repeats no local copy across city families and keeps each renovation city complete", () => {
    const seen = new Set<string>();
    const allCities = [
      ...kitchenCities,
      ...bathroomCities,
      ...countertopCities,
      ...flooringCities,
      ...tileCities,
      ...paintingCities,
      ...drywallCities,
      ...renovationCities,
    ];
    for (const city of allCities) {
      for (const text of [...city.intro, ...city.faqs.map((faq) => faq.a), city.metaDescription, city.introHeading]) {
        expect(seen.has(text)).toBe(false);
        seen.add(text);
      }
    }
    for (const city of renovationCities) {
      expect(city.phases.map((phase) => phase.title)).toEqual([...RENOVATION_PHASES]);
      for (const phase of city.phases) {
        expect(seen.has(phase.text)).toBe(false);
        seen.add(phase.text);
      }
      expect(city.intro.length).toBeGreaterThanOrEqual(2);
      expect(city.intro.length).toBeLessThanOrEqual(3);
      expect(city.faqs.length).toBeGreaterThanOrEqual(3);
      expect(city.faqs.length).toBeLessThanOrEqual(4);
    }
  });
});
