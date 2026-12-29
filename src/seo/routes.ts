/**
 * Single source of truth for every static URL of the site: its <head> tags,
 * whether it is prerendered to its own HTML file at build time, and whether
 * it is listed in sitemap.xml. Used by the browser (RouteHead), the build
 * (scripts/prerender.ts) and the dev server (/sitemap.xml).
 *
 * Keep this file free of React, DOM and "@/" imports: vite.config.ts loads it in Node.
 *
 * Adding a page: add its <Route> in src/App.tsx and one entry here.
 * Adding a family of pages (e.g. /kitchen-remodel/:city): add ONE parametrised
 * <Route> in src/App.tsx and generate one entry per concrete URL here, e.g.
 *   ...cities.map((c) => ({ path: `/kitchen-remodel/${c.slug}`, title: ..., description: ..., sitemap: {...} }))
 */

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
    title: "Home Remodeling & Flooring Services | CasaLuma Group",
    description:
      "Remodeling and flooring services from CasaLuma Group: LVP flooring, professional painting, kitchen and bathroom upgrades, custom carpentry, accent walls and backsplash installation.",
    sitemap: { changefreq: "monthly", priority: "0.9" },
  },
  {
    path: "/kitchen-remodel",
    title: "Kitchen Remodeling Packages | CasaLuma Group",
    description:
      "Kitchen remodeling packages from CasaLuma Group: cabinets, quartz countertops and full kitchen remodeling. Serving North Georgia and Western North Carolina. Get a free kitchen estimate.",
    sitemap: { changefreq: "monthly", priority: "0.9" },
  },
  {
    path: "/kitchen-remodel/thank-you",
    title: "Thank You — Kitchen Consultation Request Received | CasaLuma Group",
    description:
      "Your kitchen consultation request was received. Our team will review your project and contact you shortly to schedule your consultation.",
    noindex: true,
  },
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
