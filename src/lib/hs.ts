// HS code pages read the same public CargoScreen API as the live site (nginx-cached 24h).
import { createServerFn } from "@tanstack/react-start";
import { HS_LABELS } from "./hs-labels";

export const HS_LOCALES = ["en", "de", "pl", "lt", "et", "lv"] as const;
export type HsLocale = (typeof HS_LOCALES)[number];
export const isHsLocale = (v: string): v is HsLocale => (HS_LOCALES as readonly string[]).includes(v);

const API = "https://api.cargoscreen.eu/v1/public";

/** Same slug rule as the live site: ASCII-fold, hyphenate, cut to ≤60 chars at a hyphen. */
export function hsSlug(description: string): string {
  const f = description.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  if (f.length <= 60) return f;
  const c = f.slice(0, 60);
  const i = c.lastIndexOf("-");
  return (i > 0 ? c.slice(0, i) : c).replace(/-+$/, "");
}

export interface HsRestriction { regime: string; direction: string; annex: string | null; rule: string; explain: string; source_regulation: string; source_url: string | null; wind_down_until: string | null }
export interface HsRate { geo_name: string; measure_type_name: string; rates: string[] }
export interface HsProfile {
  code: string;
  description: string;
  summary: string | null;
  breadcrumbs: { code: string; description: string }[];
  restrictions: HsRestriction[];
  dual_use: { controlled: boolean; tier: string | null } | null;
  cbam: boolean;
  antidumping: boolean;
  chpl_tiers: string[];
  thresholds: { value_eur: number }[];
  measures: { third_country_duty: { rates: string[] } | null; preferences: HsRate[]; quotas: HsRate[]; antidumping: HsRate[]; documents: { code: string; name: string }[] };
  freshness: { sanctions_consolidated_to: string | null; taric_updated_at: string | null };
}

export type HsResult = { ok: true; profile: HsProfile } | { ok: false; kind: "not_found" | "unavailable" };

const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

export const fetchHsProfile = createServerFn({ method: "GET" })
  .inputValidator((d: { code: string; lang: HsLocale }) => {
    if (!/^\d{10}$/.test(d.code) || !isHsLocale(d.lang)) throw new Error("invalid");
    return d;
  })
  .handler(async ({ data }): Promise<HsResult> => {
    let res: Response;
    try { res = await fetch(`${API}/code/${data.code}?lang=${data.lang}`, { headers: { accept: "application/json" } }); }
    catch { return { ok: false, kind: "unavailable" }; }
    if (res.status === 404 || res.status === 422) return { ok: false, kind: "not_found" };
    if (!res.ok) return { ok: false, kind: "unavailable" };
    const p = (await res.json().catch(() => null)) as Record<string, any> | null;
    if (!p || p["error"] === "code_not_found") return { ok: false, kind: "not_found" };
    if (typeof p["code"] !== "string" || typeof p["description"] !== "string") return { ok: false, kind: "unavailable" };
    const m = (p["measures"] ?? {}) as Record<string, unknown>;
    const rate = (x: any): HsRate => ({ geo_name: String(x?.geo_name ?? ""), measure_type_name: String(x?.measure_type_name ?? ""), rates: arr<string>(x?.rates) });
    const tcd = m["third_country_duty"] as { rates?: string[] } | null;
    return {
      ok: true,
      profile: {
        code: p["code"],
        description: p["description"],
        summary: typeof p["summary"] === "string" ? p["summary"] : null,
        breadcrumbs: arr<any>(p["breadcrumbs"]).map((b) => ({ code: String(b.code), description: String(b.description) })),
        restrictions: arr<any>(p["restrictions"]).map((r) => ({ regime: String(r.regime), direction: String(r.direction), annex: r.annex ?? null, rule: String(r.rule ?? ""), explain: String(r.explain ?? ""), source_regulation: String(r.source_regulation ?? ""), source_url: r.source_url ?? null, wind_down_until: r.wind_down_until ?? null })),
        dual_use: p["dual_use"] ? { controlled: p["dual_use"].controlled === true, tier: p["dual_use"].tier ?? null } : null,
        cbam: p["cbam"] === true,
        antidumping: p["antidumping"] === true,
        chpl_tiers: arr<string>(p["chpl_tiers"]),
        thresholds: arr<any>(p["thresholds"]).filter((t) => typeof t.value_eur === "number"),
        measures: {
          third_country_duty: tcd && arr<string>(tcd.rates).length ? { rates: arr<string>(tcd.rates) } : null,
          preferences: arr(m["preferences"]).map(rate),
          quotas: arr(m["quotas"]).map(rate),
          antidumping: arr(m["antidumping"]).map(rate),
          documents: arr<any>(m["documents"]).filter((x, i, a) => a.findIndex((y) => y.code === x.code && y.name === x.name) === i).map((x) => ({ code: String(x.code), name: String(x.name) })),
        },
        freshness: { sanctions_consolidated_to: p["freshness"]?.sanctions_consolidated_to ?? null, taric_updated_at: p["freshness"]?.taric_updated_at ?? null },
      },
    };
  });

export interface HsListItem { code: string; description: string }

/** Chapter-level entries of the public code list, for the /hs directory skeleton. */
export const fetchHsChapters = createServerFn({ method: "GET" }).handler(async (): Promise<HsListItem[]> => {
  try {
    const res = await fetch(`${API}/codes`, { headers: { accept: "application/json" } });
    if (!res.ok) return [];
    const p = (await res.json()) as { codes?: { code: string; description: string }[] };
    return (p.codes ?? []).filter((c) => /^\d{2}0{8}$/.test(c.code)).map((c) => ({ code: c.code, description: c.description }));
  } catch {
    return [];
  }
});

export type HsLabels = (typeof HS_LABELS)["en"];
export const hsLabels = (l: HsLocale): HsLabels => (HS_LABELS as Record<HsLocale, HsLabels>)[l];

/** Canonical /hs/<code>-<slug> path per HS locale (each locale slugs its own description). */
export const fetchHsAltPaths = createServerFn({ method: "GET" })
  .inputValidator((d: { code: string }) => { if (!/^\d{10}$/.test(d.code)) throw new Error("invalid"); return d; })
  .handler(async ({ data }): Promise<Partial<Record<HsLocale, string>>> => {
    const out: Partial<Record<HsLocale, string>> = {};
    await Promise.all(HS_LOCALES.map(async (l) => {
      try {
        const r = await fetch(`${API}/code/${data.code}?lang=${l}`, { headers: { accept: "application/json" } });
        if (!r.ok) return;
        const j = (await r.json()) as { description?: unknown };
        if (typeof j.description === "string") out[l] = `/hs/${data.code}-${hsSlug(j.description)}`;
      } catch { /* omit this alternate */ }
    }));
    return out;
  });
