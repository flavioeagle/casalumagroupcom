import { describe, expect, it } from "vitest";
import { bathroomCities } from "./bathroomCities";
import { countertopCities } from "./countertopCities";
import { kitchenCities } from "./kitchenCities";
import { getServicePage } from "./servicePages";
import { seoRoutes } from "@/seo/routes";

const pricesIn = (value: unknown) => JSON.stringify(value).match(/\$\s?\d+(?:,\d{3})*/g) ?? [];

describe("countertop city pages", () => {
  it("covers the same 10 cities as the other city pages, each prerendered and in the sitemap", () => {
    expect(countertopCities.map((c) => c.slug)).toEqual(kitchenCities.map((c) => c.slug));
    for (const city of countertopCities) {
      const route = seoRoutes.find((r) => r.path === `/countertops/${city.slug}`);
      expect(route?.title).toBe(`Granite & Quartz Countertops in ${city.name}, GA | CasaLuma Group`);
      expect(route?.sitemap).toBeDefined();
    }
  });

  it("uses scope tiers without prices", () => {
    const mother = getServicePage("countertops");
    expect(pricesIn(countertopCities)).toEqual([]);
    expect(pricesIn(mother.tiers)).toEqual([]);
    expect(mother.tiers.items.map((tier) => tier.name)).toEqual(["Essential", "Premium", "Signature"]);
  });

  it("repeats no intro paragraph, FAQ answer or description across any city family", () => {
    const seen = new Set<string>();
    for (const city of [...kitchenCities, ...bathroomCities, ...countertopCities]) {
      for (const text of [...city.intro, ...city.faqs.map((f) => f.a), city.metaDescription, city.introHeading]) {
        expect(seen.has(text)).toBe(false);
        seen.add(text);
      }
    }
    for (const city of countertopCities) {
      expect(city.intro.length).toBeGreaterThanOrEqual(2);
      expect(city.intro.length).toBeLessThanOrEqual(3);
      expect(city.faqs.length).toBeGreaterThanOrEqual(3);
      expect(city.faqs.length).toBeLessThanOrEqual(4);
    }
  });
});
