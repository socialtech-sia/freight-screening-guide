import { countryName, HIGH_RISK, type VerdictStatus } from "@/lib/portal-data";

export type LegRole = "origin" | "transit" | "destination";

export interface LegCheck {
  country: string;
  role: LegRole;
  status: VerdictStatus;
  reason: string;
}

export interface RuleHit {
  id: string;
  title: string;
  reference: string;
  effective: string;
  url: string;
}

export interface Explanation {
  status: VerdictStatus;
  summary: string;
  legs: LegCheck[];
  rules: RuleHit[];
  actions: string[];
}

export const TRANSIT_HUBS = ["TR", "AE", "CN"];
const SANCTIONED = ["RU", "BY"];

const CODE_NAMES: Record<string, string> = {
  "8457100000": "Machining centres for working metal",
  "3926909790": "Other articles of plastics",
  "9403300000": "Wooden office furniture",
  "8504409090": "Static converters",
  "7408110000": "Refined copper wire",
  "72071190": "Semi-finished products of iron",
  "8505902100": "Electromagnets for MRI apparatus",
};

const RULES: Record<string, RuleHit> = {
  ban: { id: "ban", title: "Export ban to Russia / Belarus", reference: "Reg. (EU) 833/2014, Art. 3k & Annex XXIII", effective: "8 Apr 2022", url: "https://eur-lex.europa.eu/eli/reg/2014/833/oj" },
  circumvention: { id: "circumvention", title: "Anti-circumvention: high-risk third country", reference: "Reg. (EU) 833/2014, Art. 12g & Annex XXIII", effective: "24 Feb 2024", url: "https://eur-lex.europa.eu/eli/reg/2014/833/oj" },
  hub: { id: "hub", title: "Common High Priority list — enhanced due diligence", reference: "EU Commission CHP list, rev. 2026", effective: "1 Jan 2026", url: "https://finance.ec.europa.eu/eu-and-world/sanctions-restrictive-measures_en" },
};

export function codeDescription(code: string): string | null {
  const clean = code.replace(/\s/g, "");
  return CODE_NAMES[clean] ?? null;
}

export function isValidCode(code: string): boolean {
  return /^\d{8}(\d{2})?$/.test(code.replace(/\s/g, ""));
}

export function countryRisk(code: string): VerdictStatus {
  if (HIGH_RISK.includes(code)) return "blocked";
  if (TRANSIT_HUBS.includes(code)) return "review";
  return "cleared";
}

const RANK: Record<VerdictStatus, number> = { cleared: 0, review: 1, blocked: 2 };

/** Demo-only screening: explains which country on the route triggers which rule. */
export function explainScreening(route: string[]): Explanation {
  const last = route.length - 1;
  const legs: LegCheck[] = route.map((country, i) => {
    const role: LegRole = i === 0 ? "origin" : i === last ? "destination" : "transit";
    const name = countryName(country);
    if (role === "origin") return { country, role, status: "cleared", reason: `Export from ${name}: no origin measures for this code.` };
    if (SANCTIONED.includes(country)) return { country, role, status: "blocked", reason: `Goods may not be sold, supplied or transferred to ${name}.` };
    if (HIGH_RISK.includes(country)) return { country, role, status: "blocked", reason: `${name} is listed as a re-export risk for this code.` };
    if (TRANSIT_HUBS.includes(country)) return { country, role, status: "review", reason: `${name} is a known diversion hub — end use must be confirmed.` };
    return { country, role, status: "cleared", reason: `No measures apply in ${name}.` };
  });
  const status = legs.reduce<VerdictStatus>((w, l) => (RANK[l.status] > RANK[w] ? l.status : w), "cleared");
  const rules: RuleHit[] = [];
  if (route.some((c) => SANCTIONED.includes(c))) rules.push(RULES["ban"] as RuleHit);
  if (route.some((c) => HIGH_RISK.includes(c) && !SANCTIONED.includes(c))) rules.push(RULES["circumvention"] as RuleHit);
  if (route.some((c) => TRANSIT_HUBS.includes(c))) rules.push(RULES["hub"] as RuleHit);
  const worst = legs.find((l) => l.status === status && status !== "cleared");
  const summary = status === "cleared"
    ? "No prohibitions or licence duties found on any leg."
    : status === "review"
      ? `Conditions apply in ${countryName(worst?.country ?? "")}.`
      : `This code is prohibited for ${countryName(worst?.country ?? "")}.`;
  const actions = status === "cleared"
    ? ["Download the PDF report and keep it with the shipment file.", "Add the code to Watchlist to hear about rule changes."]
    : status === "review"
      ? ["Request an end-user certificate from the consignee.", "Check the consignee against sanctions lists.", "Send to your compliance officer for sign-off."]
      : ["Do not accept the order on this route.", "Try a route without the flagged country.", "Escalate to your compliance officer and keep the report."];
  return { status, summary, legs, rules, actions };
}
