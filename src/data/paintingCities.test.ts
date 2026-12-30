import { describe, expect, it } from "vitest";
import { bathroomCities } from "./bathroomCities";
import { countertopCities } from "./countertopCities";
import { flooringCities } from "./flooringCities";
import { kitchenCities } from "./kitchenCities";
import { paintingCities } from "./paintingCities";
import { tileCities } from "./tileCities";
import { getServicePage } from "./servicePages";
import { seoRoutes } from "@/seo/routes";

const pricesIn = (value: unknown) => JSON.stringify(value).match(/\$\s?\d+(?:,\d{3})*/g) ?? [];

describe("painting city pages", () => {
  it("covers the same 10 cities as the other city pages, each prerendered and in the sitemap", () => {
    expect(paintingCities.map((city) => city.slug)).toEqual(kitchenCities.map((city) => city.slug));
    for (const city of paintingCities) {
      const route = seoRoutes.find((r) => r.path === `/painting/${city.slug}`);
      expect(route?.title).toBe(`Interior Painting in ${city.name}, GA | CasaLuma Group`);
      expect(route?.description).toBe(city.metaDescription);
      expect(route?.sitemap).toBeDefined();
    }
  });

  it("uses the mother scope tiers without prices and covers walls, ceilings, cabinets and prep", () => {
    const mother = getServicePage("painting");
    expect(pricesIn(paintingCities)).toEqual([]);
    expect(pricesIn(mother.tiers)).toEqual([]);
    expect(mother.tiers.items.map((tier) => tier.name)).toEqual(["Essential", "Premium", "Signature"]);
    for (const city of paintingCities) {
      expect(city.scopes.map((scope) => scope.title)).toEqual(["Walls", "Ceilings", "Cabinet painting", "Prep & repairs"]);
    }
  });

  it("repeats no local copy across city families and keeps each painting city complete", () => {
    const seen = new Set<string>();
    const allCities = [...kitchenCities, ...bathroomCities, ...countertopCities, ...flooringCities, ...tileCities, ...paintingCities];
    for (const city of allCities) {
      for (const text of [...city.intro, ...city.faqs.map((faq) => faq.a), city.metaDescription, city.introHeading]) {
        expect(seen.has(text)).toBe(false);
        seen.add(text);
      }
    }
    for (const city of paintingCities) {
      for (const scope of city.scopes) {
        expect(seen.has(scope.text)).toBe(false);
        seen.add(scope.text);
      }
      expect(city.intro.length).toBeGreaterThanOrEqual(2);
      expect(city.intro.length).toBeLessThanOrEqual(3);
      expect(city.faqs.length).toBeGreaterThanOrEqual(3);
      expect(city.faqs.length).toBeLessThanOrEqual(4);
    }
  });
});
