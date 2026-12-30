import { describe, expect, it } from "vitest";
import { bathroomCities } from "./bathroomCities";
import { countertopCities } from "./countertopCities";
import { drywallCities } from "./drywallCities";
import { flooringCities } from "./flooringCities";
import { kitchenCities } from "./kitchenCities";
import { paintingCities } from "./paintingCities";
import { tileCities } from "./tileCities";
import { getServicePage } from "./servicePages";
import { seoRoutes } from "@/seo/routes";

const pricesIn = (value: unknown) => JSON.stringify(value).match(/\$\s?\d+(?:,\d{3})*/g) ?? [];

describe("drywall city pages", () => {
  it("covers the same 10 cities as the other city pages, each prerendered and in the sitemap", () => {
    expect(drywallCities.map((city) => city.slug)).toEqual(kitchenCities.map((city) => city.slug));
    for (const city of drywallCities) {
      const route = seoRoutes.find((r) => r.path === `/drywall-repairs/${city.slug}`);
      expect(route?.title).toBe(`Drywall & Repairs in ${city.name}, GA | CasaLuma Group`);
      expect(route?.description).toBe(city.metaDescription);
      expect(route?.sitemap).toBeDefined();
    }
  });

  it("uses the approved range and covers patches, water damage, texture and finishing", () => {
    const mother = getServicePage("drywall-repairs");
    expect(pricesIn(drywallCities)).toEqual([]);
    expect(pricesIn(mother.tiers)).toEqual(["$500", "$3,000"]);
    expect(mother.tiers.priceNote).toContain("$500 to $3,000");
    expect(mother.tiers.items.map((tier) => tier.name)).toEqual(["Essential", "Premium", "Signature"]);
    for (const city of drywallCities) {
      expect(city.scopes.map((scope) => scope.title)).toEqual(["Patches", "Water damage", "Texture matching", "Finishing"]);
    }
  });

  it("repeats no local copy across city families and keeps each drywall city complete", () => {
    const seen = new Set<string>();
    const allCities = [...kitchenCities, ...bathroomCities, ...countertopCities, ...flooringCities, ...tileCities, ...paintingCities, ...drywallCities];
    for (const city of allCities) {
      for (const text of [...city.intro, ...city.faqs.map((faq) => faq.a), city.metaDescription, city.introHeading]) {
        expect(seen.has(text)).toBe(false);
        seen.add(text);
      }
    }
    for (const city of drywallCities) {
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
