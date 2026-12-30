import { describe, expect, it } from "vitest";
import { SERVICE_CITIES, servicePages } from "./servicePages";
import { seoRoutes } from "@/seo/routes";

// Owner rule: only these price ranges may appear on the service pages.
const APPROVED_PRICES: Record<string, string[]> = {
  "bathroom-remodel": ["$8,000", "$25,000"],
  "drywall-repairs": ["$500", "$3,000"],
};

const pricesIn = (value: unknown) => JSON.stringify(value).match(/\$\s?\d+(?:,\d{3})*/g) ?? [];

describe("service pages", () => {
  it.each(servicePages.map((p) => [p.id, p] as const))("%s shows only approved prices", (id, page) => {
    const allowed = APPROVED_PRICES[id] ?? [];
    for (const price of pricesIn(page)) expect(allowed).toContain(price);
    const head = seoRoutes.find((r) => r.path === page.path);
    for (const price of pricesIn(head)) expect(allowed).toContain(price);
  });

  it.each(servicePages.map((p) => [p.path, p] as const))("%s is prerendered and in the sitemap", (path) => {
    const route = seoRoutes.find((r) => r.path === path);
    expect(route?.sitemap).toBeDefined();
    expect(route?.noindex).toBeFalsy();
  });

  it("has 4-6 FAQs per page and no FAQ repeated across pages", () => {
    const seen = new Set<string>();
    for (const page of servicePages) {
      expect(page.faqs.length).toBeGreaterThanOrEqual(4);
      expect(page.faqs.length).toBeLessThanOrEqual(6);
      for (const faq of page.faqs) {
        expect(seen.has(faq.a)).toBe(false);
        seen.add(faq.a);
      }
    }
  });

  it("lists the 10 cities served", () => {
    expect(SERVICE_CITIES).toHaveLength(10);
  });
});
