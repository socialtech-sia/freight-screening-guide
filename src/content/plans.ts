// Plan limits and prices, mirrored from the live PLANS config. Copy (names, row labels) comes from
// the dictionary's common.plans block.
import type { Dictionary } from "./index";
import { SITE } from "./site";

type Limit = number | "unlimited" | "custom" | null;
export type PlanCode = "free" | "pro" | "team" | "business" | "enterprise";
type PlansDict = Dictionary["common"]["plans"];

export interface Plan {
  code: PlanCode;
  priceMonthlyEur: number | null;
  priceAnnualEur: number | null;
  seats: Limit;
  screensPerMonth: Limit;
  batchRowsPerMonth: Limit;
  classificationRowsPerMonth: Limit;
  watchlistCodes: Limit;
  alerts: boolean;
  historyMonths: number | "unlimited";
  apiAccess: "none" | "read_only" | "full";
  apiCallsPerMonth: Limit;
  level3AltRoutes: boolean;
  pdfReport: boolean;
  sso: boolean;
  support: "community" | "standard" | "priority" | "dedicated_sla";
  highlight?: boolean;
  ctaKind: "startFree" | "contactSales";
  ctaHref: string;
}

const base = { pdfReport: true, sso: false, apiAccess: "none", apiCallsPerMonth: null, level3AltRoutes: false, ctaKind: "startFree", ctaHref: SITE.signupUrl } as const;

export const PLANS: Plan[] = [
  { ...base, code: "free", priceMonthlyEur: 0, priceAnnualEur: 0, seats: 1, screensPerMonth: 5, batchRowsPerMonth: null, classificationRowsPerMonth: null, watchlistCodes: null, alerts: false, historyMonths: 1, support: "community" },
  { ...base, code: "pro", priceMonthlyEur: 49, priceAnnualEur: 490, seats: 2, screensPerMonth: "unlimited", batchRowsPerMonth: 500, classificationRowsPerMonth: 1000, watchlistCodes: 25, alerts: false, historyMonths: 12, support: "standard" },
  { ...base, code: "team", priceMonthlyEur: 149, priceAnnualEur: 1490, seats: 5, screensPerMonth: "unlimited", batchRowsPerMonth: 5000, classificationRowsPerMonth: 10000, watchlistCodes: 250, alerts: true, historyMonths: 24, support: "standard", highlight: true },
  { ...base, code: "business", priceMonthlyEur: 299, priceAnnualEur: 2990, seats: 15, screensPerMonth: "unlimited", batchRowsPerMonth: 25000, classificationRowsPerMonth: 50000, watchlistCodes: 2000, alerts: true, historyMonths: "unlimited", apiAccess: "read_only", apiCallsPerMonth: 10000, level3AltRoutes: true, support: "priority" },
  { ...base, code: "enterprise", priceMonthlyEur: null, priceAnnualEur: null, seats: "custom", screensPerMonth: "unlimited", batchRowsPerMonth: "custom", classificationRowsPerMonth: "custom", watchlistCodes: "unlimited", alerts: true, historyMonths: "unlimited", apiAccess: "full", apiCallsPerMonth: "unlimited", level3AltRoutes: true, sso: true, support: "dedicated_sla", ctaKind: "contactSales", ctaHref: "/contact" },
];

const num = (n: number, locale: string) => new Intl.NumberFormat(locale).format(n);

export function fmtLimit(v: Limit, d: PlansDict, locale: string): string {
  if (v === null) return "—";
  if (v === "unlimited") return d.infinity;
  if (v === "custom") return d.custom;
  return num(v, locale);
}

export function fmtHistory(v: Plan["historyMonths"], d: PlansDict): string {
  if (v === "unlimited") return d.history.unlimited;
  return v === 1 ? d.history.one : d.history.n.replace("{n}", String(v));
}

export function fmtApi(p: Plan, d: PlansDict, locale: string): string {
  if (p.apiAccess === "none") return d.api.none;
  if (p.apiAccess === "full") return d.api.full;
  const c = p.apiCallsPerMonth;
  return typeof c === "number" ? d.api.readOnly.replace("{calls}", num(c, locale)) : d.api.readOnly;
}

export interface MatrixRow { label: string; coming?: boolean; values: (string | boolean)[] }

/** Comparison matrix in the live row order. */
export function matrixRows(d: PlansDict, locale: string): MatrixRow[] {
  const r = d.rows;
  const each = <T,>(f: (p: Plan) => T) => PLANS.map(f);
  return [
    { label: r.screensPerMonth, values: each((p) => fmtLimit(p.screensPerMonth, d, locale)) },
    { label: r.perLegVerdict, values: each(() => true) },
    { label: r.pdfReport, values: each((p) => p.pdfReport) },
    { label: r.history, values: each((p) => fmtHistory(p.historyMonths, d)) },
    { label: r.seats, values: each((p) => fmtLimit(p.seats, d, locale)) },
    { label: r.batch, values: each((p) => p.batchRowsPerMonth === null ? false : fmtLimit(p.batchRowsPerMonth, d, locale)) },
    { label: r.classification, values: each((p) => p.classificationRowsPerMonth === null ? false : fmtLimit(p.classificationRowsPerMonth, d, locale)) },
    { label: r.watchlist, values: each((p) => p.watchlistCodes === null ? false : fmtLimit(p.watchlistCodes, d, locale)) },
    { label: r.alerts, values: each((p) => p.alerts) },
    { label: r.level3, coming: true, values: each((p) => p.level3AltRoutes) },
    { label: r.api, coming: true, values: each((p) => p.apiAccess === "none" ? false : fmtApi(p, d, locale)) },
    { label: r.sso, coming: true, values: each((p) => p.sso) },
    { label: r.support, values: each((p) => d.support[p.support]) },
  ];
}

/** Rows shown on each plan card (live getCardRows). */
export function cardRows(p: Plan, d: PlansDict, locale: string): { label: string; value: string; coming?: boolean }[] {
  const compact = (v: Limit) => typeof v === "number" && v >= 1000
    ? new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }).format(v)
    : fmtLimit(v, d, locale);
  const api = p.apiAccess === "none" || p.apiCallsPerMonth == null ? "—"
    : p.apiCallsPerMonth === "unlimited" ? `${d.infinity}${d.perMonth}`
    : d.api.calls.replace("{calls}", compact(p.apiCallsPerMonth));
  return [
    { label: d.rows.screensPerMonth, value: fmtLimit(p.screensPerMonth, d, locale) },
    { label: d.rows.seats, value: fmtLimit(p.seats, d, locale) },
    { label: d.rows.history, value: fmtHistory(p.historyMonths, d) },
    { label: d.rows.batch, value: compact(p.batchRowsPerMonth) },
    { label: d.rows.watchlist, value: compact(p.watchlistCodes) },
    { label: d.rows.api, value: api, coming: true },
    { label: d.rows.support, value: d.support[p.support] },
  ];
}
