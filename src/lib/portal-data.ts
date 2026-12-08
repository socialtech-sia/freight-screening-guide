export type VerdictStatus = "cleared" | "review" | "blocked";

export interface Screening {
  id: string;
  date: string;
  code: string;
  description: string;
  route: string[];
  status: VerdictStatus;
  user: string;
}

export interface Country {
  code: string;
  name: string;
}

export const COUNTRIES: Country[] = [
  { code: "DE", name: "Germany" }, { code: "LV", name: "Latvia" }, { code: "LT", name: "Lithuania" },
  { code: "PL", name: "Poland" }, { code: "NL", name: "Netherlands" }, { code: "FI", name: "Finland" },
  { code: "KZ", name: "Kazakhstan" }, { code: "KG", name: "Kyrgyzstan" }, { code: "AM", name: "Armenia" },
  { code: "TR", name: "Türkiye" }, { code: "AE", name: "United Arab Emirates" }, { code: "CN", name: "China" },
  { code: "RU", name: "Russia" }, { code: "BY", name: "Belarus" }, { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" }, { code: "UA", name: "Ukraine" },
];

export const HIGH_RISK = ["RU", "BY", "KG", "AM", "KZ"];

export const SCREENINGS: Screening[] = [
  { id: "CS-2486", date: "8 Dec 2026, 16:35", code: "8457100000", description: "Machining centres for working metal", route: ["DE", "KG"], status: "blocked", user: "admin@socialtech.lv" },
  { id: "CS-2485", date: "8 Dec 2026, 16:02", code: "8457100000", description: "Machining centres for working metal", route: ["DE", "PL", "KG"], status: "blocked", user: "admin@socialtech.lv" },
  { id: "CS-2484", date: "7 Dec 2026, 11:20", code: "3926909790", description: "Other articles of plastics", route: ["LV", "KZ"], status: "review", user: "anna@socialtech.lv" },
  { id: "CS-2483", date: "5 Dec 2026, 09:47", code: "9403300000", description: "Wooden office furniture", route: ["LV", "FI"], status: "cleared", user: "janis@socialtech.lv" },
  { id: "CS-2482", date: "2 Dec 2026, 14:13", code: "8504409090", description: "Static converters", route: ["NL", "TR", "AM"], status: "review", user: "admin@socialtech.lv" },
  { id: "CS-2481", date: "28 Nov 2026, 10:05", code: "7408110000", description: "Copper wire, refined", route: ["PL", "AE"], status: "cleared", user: "anna@socialtech.lv" },
  { id: "CS-2480", date: "22 Sept 2026, 13:09", code: "72071190", description: "Semi-finished iron products", route: ["PL", "RU"], status: "blocked", user: "admin@socialtech.lv" },
];

export const TREND = Array.from({ length: 30 }, (_, i) => {
  const day = new Date(Date.UTC(2026, 10, 9 + i));
  const label = day.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Europe/Riga" });
  const wave = (i * 7) % 5;
  return { day: label, cleared: 2 + wave, review: wave % 3, blocked: i > 26 ? 2 : i % 6 === 0 ? 1 : 0 };
});

export interface WatchItem {
  code: string;
  label: string;
  route: string;
  change: string;
  changed: string;
  isAlert: boolean;
}

export const WATCHLIST: WatchItem[] = [
  { code: "8505902100", label: "MRI electromagnets", route: "DE → KZ", change: "Dual-use control re-confirmed", changed: "Today", isAlert: false },
  { code: "8457100000", label: "Machining centres", route: "DE → KG", change: "Added to Annex XXIII (Reg. 833/2014)", changed: "2 days ago", isAlert: true },
  { code: "8504409090", label: "Static converters", route: "NL → AM", change: "New CHP item listing", changed: "1 week ago", isAlert: true },
  { code: "9403300000", label: "Office furniture", route: "LV → FI", change: "No change", changed: "3 weeks ago", isAlert: false },
];

export const INVOICES = [
  { id: "INV-2026-012", date: "1 Dec 2026", amount: "€149.00", status: "Paid" },
  { id: "INV-2026-011", date: "1 Nov 2026", amount: "€149.00", status: "Paid" },
  { id: "INV-2026-010", date: "1 Oct 2026", amount: "€149.00", status: "Paid" },
];

export const TEAM = [
  { email: "admin@socialtech.lv", name: "Arturs Taranda", role: "Owner", last: "Now" },
  { email: "anna@socialtech.lv", name: "Anna Ozola", role: "Member", last: "Yesterday" },
  { email: "janis@socialtech.lv", name: "Jānis Bērziņš", role: "Member", last: "3 days ago" },
  { email: "liga@socialtech.lv", name: "Līga Kalniņa", role: "Viewer", last: "1 week ago" },
];

export function countryName(code: string): string {
  return COUNTRIES.find((c) => c.code === code)?.name ?? code;
}

/** Demo-only verdict: any high-risk country on the route blocks, a transit hub needs review. */
export function mockVerdict(route: string[]): VerdictStatus {
  if (route.some((c) => HIGH_RISK.includes(c))) return "blocked";
  if (route.some((c) => c === "TR" || c === "AE" || c === "CN")) return "review";
  return "cleared";
}
