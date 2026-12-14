const BASE = import.meta.env?.BASE_URL ?? "/";

export const slug = (s: string): string =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Apni asli photo yahan rakho: public/images/products/<slug>.jpg  (slug = product name, e.g. tata-basmati-rice.jpg) */
export const productImage = (name: string): string => `${BASE}images/products/${slug(name)}.jpg`;
export const categoryImage = (id: string): string => `${BASE}images/categories/${slug(id)}.jpg`;

interface CommonsPage {
  index?: number;
  imageinfo?: { thumburl?: string; mime?: string }[];
}

const memory = new Map<string, Promise<string | null>>();
const CACHE_KEY = "freshcart-photo-v1:";

/** Wikimedia Commons se real photograph dhoondhta hai (free, no API key). Result browser me cache hota hai. */
export function lookupPhoto(query: string): Promise<string | null> {
  const q = query.trim();
  if (!q) return Promise.resolve(null);
  const hit = memory.get(q);
  if (hit) return hit;

  try {
    const cached = localStorage.getItem(CACHE_KEY + q);
    if (cached) {
      const p = Promise.resolve(cached);
      memory.set(q, p);
      return p;
    }
  } catch {
    /* storage unavailable */
  }

  const params = new URLSearchParams({
    action: "query", format: "json", origin: "*", generator: "search", gsrnamespace: "6", gsrlimit: "8",
    gsrsearch: `${q} filetype:bitmap`, prop: "imageinfo", iiprop: "url|mime", iiurlwidth: "600",
  });
  const p = fetch(`https://commons.wikimedia.org/w/api.php?${params}`)
    .then((r) => r.json())
    .then((d: { query?: { pages?: Record<string, CommonsPage> } }) => {
      const pages = Object.values(d.query?.pages ?? {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
      const url = pages.find((pg) => pg.imageinfo?.[0]?.mime === "image/jpeg")?.imageinfo?.[0]?.thumburl ?? null;
      if (url) {
        try { localStorage.setItem(CACHE_KEY + q, url); } catch { /* ignore */ }
      }
      return url;
    })
    .catch(() => null);
  memory.set(q, p);
  return p;
}