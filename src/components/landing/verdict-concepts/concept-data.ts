import type { VerdictStatus } from "@/lib/portal-data";

export interface ConceptCase {
  id: string;
  status: VerdictStatus;
  label: string;
  hint: string;
  direction: string;
  stops: string[];
  code: string;
  product: string;
  reason: string;
  source: string;
  report: string;
}

export const CONCEPT_CASES: ConceptCase[] = [
  { id: "CS-2481", status: "blocked", label: "Do not ship", hint: "Prohibited on this route", direction: "Export", stops: ["EU", "KG"], code: "8457 10 10 00", product: "Horizontal machining centres for metal", reason: "Dual-use / Common High Priority item. Export to Kyrgyzstan flagged for suspected re-export to Russia.", source: "Reg. (EU) 2021/821, Annex I", report: "17 Jul 2026 · 09:42" },
  { id: "CS-2482", status: "review", label: "Review", hint: "Conditions to confirm", direction: "Import", stops: ["RU", "DE"], code: "7208 51 20 00", product: "Hot-rolled flat steel, > 15 mm thick", reason: "Wind-down period applies to contracts concluded before the cut-off date. Proof of contract date required.", source: "Reg. (EU) 833/2014, Art. 3g", report: "17 Jul 2026 · 10:05" },
  { id: "CS-2483", status: "cleared", label: "Clear to ship", hint: "No measures on any leg", direction: "Import", stops: ["DE", "FR"], code: "2204 21 79 00", product: "Bordeaux red wine, bottles ≤ 2 l", reason: "Intra-EU movement. No duties, no sanctions match, no export licence required.", source: "TFEU Art. 28", report: "17 Jul 2026 · 10:11" },
];

/** Token classes per verdict, shared by every concept. */
export const TONE: Record<VerdictStatus, { text: string; bg: string; ring: string; border: string; glow: string }> = {
  blocked: { text: "text-verdict-negative", bg: "bg-verdict-negative", ring: "ring-verdict-negative/35", border: "border-verdict-negative/40", glow: "from-verdict-negative/25" },
  review: { text: "text-verdict-caution", bg: "bg-verdict-caution", ring: "ring-verdict-caution/45", border: "border-verdict-caution/50", glow: "from-verdict-caution/30" },
  cleared: { text: "text-verdict-positive", bg: "bg-verdict-positive", ring: "ring-verdict-positive/35", border: "border-verdict-positive/40", glow: "from-verdict-positive/25" },
};
