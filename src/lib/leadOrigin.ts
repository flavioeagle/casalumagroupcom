/**
 * Lead origin: service taxonomy + UTM/session attribution saved with every lead.
 * Browser APIs are only touched inside functions, so this module is safe to
 * import during prerender.
 */

/** Project Type options (visible label -> taxonomy service_id). Order = select order. */
export const SERVICE_OPTIONS = [
  { label: "Kitchen Remodeling", id: "kitchen-remodel" },
  { label: "Bathroom Remodeling", id: "bathroom-remodel" },
  { label: "Countertops (Granite & Quartz)", id: "countertops" },
  { label: "Flooring Installation", id: "flooring" },
  { label: "Tile & Porcelain Installation", id: "tile-porcelain" },
  { label: "Interior Painting", id: "painting" },
  { label: "Drywall & Repairs", id: "drywall-repairs" },
  { label: "Windows & Doors", id: "windows-doors" },
  { label: "Full Home Renovation", id: "full-renovation" },
] as const;

export const PROJECT_TYPE_LABELS: string[] = SERVICE_OPTIONS.map((o) => o.label);

/** Taxonomy ID for a project type label, or null when the label is not in the taxonomy. */
export const serviceIdForLabel = (label?: string | null): string | null => {
  const wanted = (label ?? "").trim().toLowerCase();
  if (!wanted) return null;
  return SERVICE_OPTIONS.find((o) => o.label.toLowerCase() === wanted)?.id ?? null;
};

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;
type UtmKey = (typeof UTM_KEYS)[number];
export type UtmParams = Record<UtmKey, string | null>;

const STORAGE_KEY = "casaluma_utm";
const MAX_LEN = 200;
const emptyUtm = (): UtmParams => ({ utm_source: null, utm_medium: null, utm_campaign: null });

/**
 * Call on landing: if the URL carries UTM parameters, remember them for the
 * rest of the browser session so they survive navigation to another page.
 */
export const captureUtmParams = (search?: string): void => {
  try {
    const params = new URLSearchParams(search ?? window.location.search);
    if (!UTM_KEYS.some((k) => params.get(k))) return;
    const utm = emptyUtm();
    for (const k of UTM_KEYS) utm[k] = params.get(k)?.trim().slice(0, MAX_LEN) || null;
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(utm));
  } catch {
    // Storage unavailable (private mode etc.) — attribution is best-effort.
  }
};

export const getStoredUtmParams = (): UtmParams => {
  const utm = emptyUtm();
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    const stored = raw ? JSON.parse(raw) : null;
    if (stored && typeof stored === "object") {
      for (const k of UTM_KEYS) if (typeof stored[k] === "string" && stored[k]) utm[k] = stored[k];
    }
  } catch {
    // ignore
  }
  return utm;
};

/** Origin fields stored on a lead at submit time. */
export const getLeadOrigin = (serviceType?: string | null) => {
  let source_page: string | null = null;
  try {
    source_page = window.location.href.slice(0, 2000);
  } catch {
    // ignore
  }
  return {
    source_page,
    ...getStoredUtmParams(),
    service_id: serviceIdForLabel(serviceType),
    city_id: null as string | null, // city pages do not exist yet
  };
};
