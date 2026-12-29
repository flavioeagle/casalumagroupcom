import { beforeEach, describe, expect, it } from "vitest";
import {
  PROJECT_TYPE_LABELS,
  captureUtmParams,
  getLeadOrigin,
  serviceIdForLabel,
} from "./leadOrigin";

describe("project type -> service_id", () => {
  it("maps the 9 project types to their taxonomy IDs", () => {
    const expected: Record<string, string> = {
      "Kitchen Remodeling": "kitchen-remodel",
      "Bathroom Remodeling": "bathroom-remodel",
      "Countertops (Granite & Quartz)": "countertops",
      "Flooring Installation": "flooring",
      "Tile & Porcelain Installation": "tile-porcelain",
      "Interior Painting": "painting",
      "Drywall & Repairs": "drywall-repairs",
      "Windows & Doors": "windows-doors",
      "Full Home Renovation": "full-renovation",
    };
    expect(PROJECT_TYPE_LABELS).toEqual(Object.keys(expected));
    for (const [label, id] of Object.entries(expected)) expect(serviceIdForLabel(label)).toBe(id);
  });

  it("returns null for anything outside the taxonomy", () => {
    expect(serviceIdForLabel("Not specified")).toBeNull();
    expect(serviceIdForLabel(undefined)).toBeNull();
  });
});

describe("lead origin", () => {
  beforeEach(() => window.sessionStorage.clear());

  it("keeps UTMs captured on landing for a later submission on another page", () => {
    captureUtmParams("?utm_source=google&utm_medium=cpc&utm_campaign=kitchen-spring");
    captureUtmParams(""); // navigation to /quote without UTMs must not erase them
    expect(getLeadOrigin("Kitchen Remodeling")).toEqual({
      source_page: window.location.href,
      utm_source: "google",
      utm_medium: "cpc",
      utm_campaign: "kitchen-spring",
      service_id: "kitchen-remodel",
      city_id: null,
    });
  });

  it("saves null UTMs when the visitor arrived without any", () => {
    const origin = getLeadOrigin("Windows & Doors");
    expect(origin.utm_source).toBeNull();
    expect(origin.utm_medium).toBeNull();
    expect(origin.utm_campaign).toBeNull();
    expect(origin.city_id).toBeNull();
  });
});
