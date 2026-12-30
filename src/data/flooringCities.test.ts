import { describe, expect, it } from "vitest";
import { bathroomCities } from "./bathroomCities";
import { countertopCities } from "./countertopCities";
import { flooringCities } from "./flooringCities";
import { kitchenCities } from "./kitchenCities";
import { getServicePage } from "./servicePages";
import { seoRoutes } from "@/seo/routes";

const pricesIn = (value: unknown) => JSON.stringify(value).match(/\$\s?\d+(?:,\d{3})*/g) ?? [];

describe("flooring city pages", () => {
  it("covers the same 10 cities as the other city pages, each prerendered and in the sitemap", () => {
    expect(flooringCities.map((c) => c.slug)).toEqual(kitchenCities.map((c) => c.slug));
    for (const city of flooringCities) {
      const route = seoRoutes.find((r) => r.path === `/flooring/${city.slug}`);
      expect(route?.title).toBe(`Flooring Installation in ${city.name}, GA | CasaLuma Group`);
      expect(route?.sitemap).toBeDefined();
    }
  });

  it("uses materials and scope tiers without prices", () => {
    const mother = getServicePage("flooring");
    expect(pricesIn(flooringCities)).toEqual([]);
    expect(pricesIn(mother.tiers)).toEqual([]);
    for (const city of flooringCities) {
      expect(city.materials.map((material) => material.title)).toEqual([
        "Luxury vinyl plank (LVP)",
        "Hardwood",
        "Laminate",
      ]);
    }
  });

  it("repeats no local copy across any city family", () => {
    const seen = new Set<string>();
    for (const city of [...kitchenCities, ...bathroomCities, ...countertopCities, ...flooringCities]) {
      for (const text of [...city.intro, ...city.faqs.map((f) => f.a), city.metaDescription, city.introHeading]) {
        expect(seen.has(text)).toBe(false);
        seen.add(text);
      }
    }
    for (const city of flooringCities) {
      for (const material of city.materials) {
        expect(seen.has(material.text)).toBe(false);
        seen.add(material.text);
      }
      expect(city.intro.length).toBeGreaterThanOrEqual(2);
      expect(city.intro.length).toBeLessThanOrEqual(3);
      expect(city.faqs.length).toBeGreaterThanOrEqual(3);
      expect(city.faqs.length).toBeLessThanOrEqual(4);
    }
  });
});
