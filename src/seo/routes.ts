/**
 * Single source of truth for every static URL of the site: its <head> tags,
 * whether it is prerendered to its own HTML file at build time, and whether
 * it is listed in sitemap.xml. Used by the browser (RouteHead), the build
 * (scripts/prerender.ts) and the dev server (/sitemap.xml).
 *
 * Keep this file (and what it imports) free of React, DOM and "@/" imports: vite.config.ts loads it in Node.
 *
 * Adding a page: add its <Route> in src/App.tsx and one entry here.
 * Adding a family of pages (e.g. /kitchen-remodel/:city): add ONE parametrised
 * <Route> in src/App.tsx and generate one entry per concrete URL here, e.g.
 *   ...cities.map((c) => ({ path: `/kitchen-remodel/${c.slug}`, title: ..., description: ..., sitemap: {...} }))
 */

import { bathroomCities } from "../data/bathroomCities";
import { countertopCities } from "../data/countertopCities";
import { flooringCities } from "../data/flooringCities";
import { kitchenCities } from "../data/kitchenCities";
import { tileCities } from "../data/tileCities";
import { paintingCities } from "../data/paintingCities";
import { drywallCities } from "../data/drywallCities";
import { renovationCities } from "../data/renovationCities";

export const SITE_URL = "https://www.casalumagroup.com";

export interface SeoRoute {
  /** Concrete URL path, no trailing slash (except "/"). */
  path: string;
  title: string;
  description: string;
  /** Default to title / description. */
  ogTitle?: string;
  ogDescription?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  /** Canonical path when it is not the page itself (duplicate URLs). */
  canonicalPath?: string;
  /** Adds <meta name="robots" content="noindex, nofollow">. */
  noindex?: boolean;
  /** Present = listed in sitemap.xml. */
  sitemap?: { changefreq: string; priority: string };
}

const servicesHead = {
  title: "Home & Business Services in Atlanta, GA | CasaLuma Group",
  description:
    "Explore CasaLuma Group's home and business services in Atlanta, GA: cleaning, windows & doors, remodeling and outdoor care. Request your quote online.",
};

const remodelHead = {
  title: "Home Remodeling & Flooring Services | CasaLuma Group",
  description:
    "Remodeling and flooring services from CasaLuma Group: LVP flooring, professional painting, kitchen and bathroom upgrades, custom carpentry, accent walls and backsplash installation.",
};

export const seoRoutes: SeoRoute[] = [
  {
    path: "/",
    title: "CasaLuma Group | Kitchen Remodeling & Home Services Atlanta, GA",
    description:
      "Atlanta's premier kitchen remodeling and home services company. Expert kitchen renovations, bathroom remodeling, flooring installation, and painting. Licensed & insured. Free estimates in Marietta, Sandy Springs, Buckhead & North Georgia.",
    ogDescription:
      "Premium kitchen remodeling, bathroom renovations, flooring & painting in Atlanta, GA. Licensed & insured. Fixed-price estimates. Serving Marietta, Sandy Springs, Buckhead & North Georgia.",
    twitterTitle: "CasaLuma Group | Kitchen Remodeling Atlanta, GA",
    twitterDescription:
      "Premium kitchen remodeling & home services in Atlanta. Licensed, insured, fixed-price estimates.",
    sitemap: { changefreq: "weekly", priority: "1.0" },
  },
  {
    path: "/services",
    ...servicesHead,
    sitemap: { changefreq: "monthly", priority: "0.9" },
  },
  {
    path: "/our-services",
    ...servicesHead,
    canonicalPath: "/services",
  },
  {
    path: "/remodel",
    ...remodelHead,
    sitemap: { changefreq: "monthly", priority: "0.9" },
  },
  // Redirects to /remodel in the browser; its city pages live under it.
  {
    path: "/full-renovation",
    ...remodelHead,
    canonicalPath: "/remodel",
  },
  ...renovationCities.map((city) => ({
    path: `/full-renovation/${city.slug}`,
    title: `Full Home Renovation in ${city.name}, GA | CasaLuma Group`,
    description: city.metaDescription,
    sitemap: { changefreq: "monthly", priority: "0.7" },
  })),
  {
    path: "/kitchen-remodel",
    title: "Kitchen Remodeling Packages | CasaLuma Group",
    description:
      "Kitchen remodeling packages from CasaLuma Group: cabinets, quartz countertops and full kitchen remodeling. Serving North Georgia and Western North Carolina. Get a free kitchen estimate.",
    sitemap: { changefreq: "monthly", priority: "0.9" },
  },
  ...kitchenCities.map((city) => ({
    path: `/kitchen-remodel/${city.slug}`,
    title: `Kitchen Remodeling in ${city.name}, GA | CasaLuma Group`,
    description: city.metaDescription,
    sitemap: { changefreq: "monthly", priority: "0.7" },
  })),
  {
    path: "/kitchen-remodel/thank-you",
    title: "Thank You — Kitchen Consultation Request Received | CasaLuma Group",
    description:
      "Your kitchen consultation request was received. Our team will review your project and contact you shortly to schedule your consultation.",
    noindex: true,
  },
  {
    path: "/bathroom-remodel",
    title: "Bathroom Remodeling in Marietta & Atlanta, GA | CasaLuma Group",
    description:
      "Bathroom remodeling in Marietta and Greater Atlanta: tub and shower surrounds, walk-in shower conversions, vanities and flooring. Projects from $8,000 to $25,000. Free estimate.",
    sitemap: { changefreq: "monthly", priority: "0.8" },
  },
  ...bathroomCities.map((city) => ({
    path: `/bathroom-remodel/${city.slug}`,
    title: `Bathroom Remodeling in ${city.name}, GA | CasaLuma Group`,
    description: city.metaDescription,
    sitemap: { changefreq: "monthly", priority: "0.7" },
  })),
  {
    path: "/countertops",
    title: "Granite & Quartz Countertops in Marietta & Atlanta, GA | CasaLuma Group",
    description:
      "Granite and quartz countertops for kitchens, islands and vanities in Marietta and Greater Atlanta. Templated to your cabinets and professionally installed. Free estimate.",
    sitemap: { changefreq: "monthly", priority: "0.8" },
  },
  ...countertopCities.map((city) => ({
    path: `/countertops/${city.slug}`,
    title: `Granite & Quartz Countertops in ${city.name}, GA | CasaLuma Group`,
    description: city.metaDescription,
    sitemap: { changefreq: "monthly", priority: "0.7" },
  })),
  {
    path: "/flooring",
    title: "Flooring Installation in Marietta & Atlanta, GA | CasaLuma Group",
    description:
      "Luxury vinyl plank flooring installation and flooring repairs in Marietta and Greater Atlanta, with subfloor preparation, baseboards and transitions. Free estimate.",
    sitemap: { changefreq: "monthly", priority: "0.8" },
  },
  ...flooringCities.map((city) => ({
    path: `/flooring/${city.slug}`,
    title: `Flooring Installation in ${city.name}, GA | CasaLuma Group`,
    description: city.metaDescription,
    sitemap: { changefreq: "monthly", priority: "0.7" },
  })),
  {
    path: "/tile-porcelain",
    title: "Tile & Porcelain Installation in Marietta & Atlanta, GA | CasaLuma Group",
    description:
      "Tile and porcelain installation in Marietta and Greater Atlanta: kitchen backsplashes, waterproofed showers and bathroom floors, with the layout planned first. Free estimate.",
    sitemap: { changefreq: "monthly", priority: "0.8" },
  },
  ...tileCities.map((city) => ({
    path: `/tile-porcelain/${city.slug}`,
    title: `Tile & Porcelain Installation in ${city.name}, GA | CasaLuma Group`,
    description: city.metaDescription,
    sitemap: { changefreq: "monthly", priority: "0.7" },
  })),
  {
    path: "/painting",
    title: "Interior Painting in Marietta & Atlanta, GA | CasaLuma Group",
    description:
      "Interior painting in Marietta and Greater Atlanta: walls, ceilings, trim and doors, with patching and priming done before the first coat. Free estimate.",
    sitemap: { changefreq: "monthly", priority: "0.8" },
  },
  ...paintingCities.map((city) => ({
    path: `/painting/${city.slug}`,
    title: `Interior Painting in ${city.name}, GA | CasaLuma Group`,
    description: city.metaDescription,
    sitemap: { changefreq: "monthly", priority: "0.7" },
  })),
  {
    path: "/drywall-repairs",
    title: "Drywall Installation & Repairs in Marietta & Atlanta, GA | CasaLuma Group",
    description:
      "Drywall repairs in Marietta and Greater Atlanta: holes, cracks, water damage and texture matching, finished ready for paint. Projects from $500 to $3,000. Free estimate.",
    sitemap: { changefreq: "monthly", priority: "0.8" },
  },
  ...drywallCities.map((city) => ({
    path: `/drywall-repairs/${city.slug}`,
    title: `Drywall & Repairs in ${city.name}, GA | CasaLuma Group`,
    description: city.metaDescription,
    sitemap: { changefreq: "monthly", priority: "0.7" },
  })),
  {
    path: "/windows",
    title: "Windows & Doors in Atlanta, GA | CasaLuma Group",
    description:
      "Premium windows and doors in Atlanta from CasaLuma Group. Energy-efficient, beautifully crafted, and built to last a lifetime. Request a free estimate.",
    sitemap: { changefreq: "monthly", priority: "0.8" },
  },
  {
    path: "/quote",
    title: "Get a Free Remodeling Estimate | CasaLuma Group",
    description:
      "Request a free remodeling estimate from CasaLuma Group: kitchen remodeling, bathroom remodeling, flooring installation, interior painting, windows & doors or a full home renovation.",
    sitemap: { changefreq: "monthly", priority: "0.8" },
  },
  {
    path: "/home-maintenance",
    title: "Preventive Home Maintenance Plans | CasaLuma Group",
    description:
      "Preventive home maintenance plans from CasaLuma Group. We don't fix problems — we prevent them. Request a home maintenance assessment or view our maintenance plans.",
    sitemap: { changefreq: "monthly", priority: "0.7" },
  },
  {
    path: "/junk-removal",
    title: "Same-Day Junk Removal | CasaLuma Group",
    description:
      "Same-day junk removal for homes, apartments and construction sites. No contracts. No hidden fees. Just fast results.",
    sitemap: { changefreq: "monthly", priority: "0.6" },
  },
  {
    path: "/financing",
    title: "Home Remodeling Financing | CasaLuma Financing Network",
    description:
      "Remodel your home now and pay over time. Flexible financing solutions for kitchen, bathroom, and home remodeling projects through the CasaLuma Partner Network.",
    sitemap: { changefreq: "monthly", priority: "0.7" },
  },
  {
    path: "/financing/agreement",
    title: "Project Financing Agreement | CasaLuma Financing Network",
    description:
      "Before applying for financing, please review and agree to the project commitment terms.",
    noindex: true,
  },
  {
    path: "/legal",
    title: "Legal Documents & Policies | CasaLuma Group",
    description:
      "Access all legal documents, agreements, and policies for CasaLuma Group services.",
    sitemap: { changefreq: "yearly", priority: "0.3" },
  },
  {
    path: "/legal/terms-privacy",
    title: "Terms of Use, Privacy Policy & Cookies | CasaLuma Group",
    description:
      "Terms governing the use of the CasaLuma Group website, including data protection, privacy practices, and cookie policies.",
    sitemap: { changefreq: "yearly", priority: "0.2" },
  },
  {
    path: "/legal/home-maintenance-agreement",
    title: "Home Maintenance Master Agreement | CasaLuma Group",
    description:
      "The official service agreement for CasaLuma Home Maintenance Plans. Review this document before subscribing to any of our maintenance services.",
  },
  {
    path: "/legal/contractor-terms",
    title: "Independent Contractor Agreement | CasaLuma Group",
    description:
      "Terms and conditions for service providers, contractors, and partners working with CasaLuma Group.",
  },
  {
    path: "/legal/service-scope",
    title: "Preventive Maintenance – Scope & Exclusions | CasaLuma Group",
    description:
      "What is included and excluded in CasaLuma preventive home maintenance plans: scope of services, visit frequency, and specific exclusions.",
  },
  {
    path: "/lrs",
    title: "Lead Response System | SMS + Call Automation",
    description: "Lead Response System: SMS and call automation.",
    noindex: true,
  },
];

/** Head used for any URL that is not in the list above (the 404 page). */
export const notFoundSeo: SeoRoute = {
  path: "/404",
  title: "Page Not Found | CasaLuma Group",
  description: "We couldn't find the page you're looking for.",
  noindex: true,
};

/** "/kitchen-remodel/" -> "/kitchen-remodel"; "" -> "/". */
export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function getSeoForPath(pathname: string): SeoRoute {
  const path = normalizePath(pathname);
  return seoRoutes.find((r) => r.path === path) ?? notFoundSeo;
}

export function absoluteUrl(path: string): string {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}
