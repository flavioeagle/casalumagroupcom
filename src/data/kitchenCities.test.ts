import { describe, expect, it } from "vitest";
import { KITCHEN_PRICE_RANGE, kitchenCities, kitchenPackages, kitchenProcess } from "./kitchenCities";
import { seoRoutes } from "@/seo/routes";
import motherPage from "@/pages/KitchenRemodel.tsx?raw";

// Owner rule: only the mother-page package prices and the approved kitchen range.
const APPROVED = ["$18,900", "$28,900", "$39,900", "$15,000", "$60,000"];
const pricesIn = (value: unknown) => JSON.stringify(value).match(/\$\s?\d+(?:,\d{3})*/g) ?? [];

describe("kitchen city pages", () => {
  it("covers the 10 cities, each prerendered and in the sitemap", () => {
    expect(kitchenCities.map((c) => c.slug)).toEqual([
      "marietta", "atlanta", "kennesaw", "roswell", "sandy-springs",
      "smyrna", "woodstock", "acworth", "alpharetta", "decatur",
    ]);
    for (const city of kitchenCities) {
      const route = seoRoutes.find((r) => r.path === `/kitchen-remodel/${city.slug}`);
      expect(route?.title).toBe(`Kitchen Remodeling in ${city.name}, GA | CasaLuma Group`);
      expect(route?.sitemap).toBeDefined();
    }
  });

  it("shows only approved prices", () => {
    const all = [kitchenCities, kitchenPackages, kitchenProcess, KITCHEN_PRICE_RANGE];
    for (const price of pricesIn(all)) expect(APPROVED).toContain(price);
  });

  it("uses the mother page's package names and prices", () => {
    for (const pkg of kitchenPackages) {
      expect(motherPage).toContain(`title="${pkg.title}"`);
      expect(motherPage).toContain(`price="${pkg.price}"`);
      for (const feature of pkg.features) expect(motherPage).toContain(`"${feature}"`);
    }
  });

  it("repeats no intro paragraph, FAQ answer or description between cities", () => {
    const seen = new Set<string>();
    for (const city of kitchenCities) {
      expect(city.intro.length).toBeGreaterThanOrEqual(2);
      expect(city.intro.length).toBeLessThanOrEqual(3);
      expect(city.faqs.length).toBeGreaterThanOrEqual(3);
      expect(city.faqs.length).toBeLessThanOrEqual(4);
      for (const text of [...city.intro, ...city.faqs.map((f) => f.a), city.metaDescription, city.introHeading]) {
        expect(seen.has(text)).toBe(false);
        seen.add(text);
      }
    }
  });
});
