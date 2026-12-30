import { describe, expect, it } from "vitest";
import { BATHROOM_PRICE_RANGE, bathroomCities, bathroomScope } from "./bathroomCities";
import { kitchenCities } from "./kitchenCities";
import { seoRoutes } from "@/seo/routes";

// Owner rule: only the approved bathroom range, shown as a range.
const APPROVED = ["$8,000", "$25,000"];
const pricesIn = (value: unknown) => JSON.stringify(value).match(/\$\s?\d+(?:,\d{3})*/g) ?? [];

describe("bathroom city pages", () => {
  it("covers the same 10 cities as the kitchen pages, each prerendered and in the sitemap", () => {
    expect(bathroomCities.map((c) => c.slug)).toEqual(kitchenCities.map((c) => c.slug));
    for (const city of bathroomCities) {
      const route = seoRoutes.find((r) => r.path === `/bathroom-remodel/${city.slug}`);
      expect(route?.title).toBe(`Bathroom Remodeling in ${city.name}, GA | CasaLuma Group`);
      expect(route?.sitemap).toBeDefined();
    }
  });

  it("shows only the approved price range", () => {
    for (const price of pricesIn([bathroomCities, bathroomScope, BATHROOM_PRICE_RANGE])) {
      expect(APPROVED).toContain(price);
    }
    expect(BATHROOM_PRICE_RANGE).toContain("$8,000 to $25,000");
  });

  it("repeats no intro paragraph, FAQ answer or description between cities or with the kitchen pages", () => {
    const seen = new Set<string>();
    for (const city of [...kitchenCities, ...bathroomCities]) {
      for (const text of [...city.intro, ...city.faqs.map((f) => f.a), city.metaDescription, city.introHeading]) {
        expect(seen.has(text)).toBe(false);
        seen.add(text);
      }
    }
    for (const city of bathroomCities) {
      expect(city.intro.length).toBeGreaterThanOrEqual(2);
      expect(city.faqs.length).toBeGreaterThanOrEqual(3);
      expect(city.faqs.length).toBeLessThanOrEqual(4);
    }
  });
});
