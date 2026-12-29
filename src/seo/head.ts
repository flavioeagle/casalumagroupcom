import { absoluteUrl, type SeoRoute } from "./routes";

export interface ResolvedHead {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;
  robots?: string;
}

export function resolveHead(route: SeoRoute): ResolvedHead {
  const ogTitle = route.ogTitle ?? route.title;
  const ogDescription = route.ogDescription ?? route.description;
  return {
    title: route.title,
    description: route.description,
    canonical: absoluteUrl(route.canonicalPath ?? route.path),
    ogTitle,
    ogDescription,
    twitterTitle: route.twitterTitle ?? ogTitle,
    twitterDescription: route.twitterDescription ?? ogDescription,
    robots: route.noindex ? "noindex, nofollow" : undefined,
  };
}

const esc = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The per-route block that replaces <!--seo:start-->…<!--seo:end--> in index.html at build time. */
export function renderHeadTags(route: SeoRoute): string {
  const h = resolveHead(route);
  const lines = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    h.robots ? `<meta name="robots" content="${h.robots}" data-route-head />` : "",
    `<link rel="canonical" href="${esc(h.canonical)}" />`,
    `<meta property="og:title" content="${esc(h.ogTitle)}" />`,
    `<meta property="og:description" content="${esc(h.ogDescription)}" />`,
    `<meta property="og:url" content="${esc(h.canonical)}" />`,
    `<meta name="twitter:title" content="${esc(h.twitterTitle)}" />`,
    `<meta name="twitter:description" content="${esc(h.twitterDescription)}" />`,
  ].filter(Boolean);
  return `<!--seo:start-->\n    ${lines.join("\n    ")}\n    <!--seo:end-->`;
}
