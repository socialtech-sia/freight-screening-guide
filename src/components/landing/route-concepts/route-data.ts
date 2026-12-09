import type { VerdictStatus } from "@/lib/portal-data";

export interface RouteNode {
  id: string;
  name: string;
  lat: number;
  lon: number;
  networkX: number;
  networkY: number;
}
export interface ConceptRoute {
  id: string;
  from: string;
  to: string;
  title: string;
  detail: string;
  status: VerdictStatus;
  duration: number;
}
export const ROUTE_NODES: RouteNode[] = [
  { id: "ny", name: "New York", lat: 40.71, lon: -74, networkX: 110, networkY: 260 },
  { id: "rt", name: "Rotterdam", lat: 51.92, lon: 4.48, networkX: 340, networkY: 170 },
  { id: "hh", name: "Hamburg", lat: 53.55, lon: 9.99, networkX: 355, networkY: 340 },
  { id: "dx", name: "Dubai", lat: 25.2, lon: 55.27, networkX: 600, networkY: 340 },
  { id: "sh", name: "Shanghai", lat: 31.23, lon: 121.47, networkX: 835, networkY: 170 },
  { id: "sg", name: "Singapore", lat: 1.35, lon: 103.82, networkX: 840, networkY: 350 },
];
export const CONCEPT_ROUTES: ConceptRoute[] = [
  { id: "route-a", from: "rt", to: "sg", title: "Rotterdam → Singapore", detail: "EU export · transit · import", status: "cleared", duration: 12 },
  { id: "route-b", from: "hh", to: "dx", title: "Hamburg → Dubai", detail: "Confirm end use before shipment", status: "review", duration: 15 },
  { id: "route-c", from: "sh", to: "rt", title: "Shanghai → Rotterdam", detail: "Review the applicable restriction", status: "blocked", duration: 18 },
];
interface MapRoute {
  id: string;
  from: string;
  to: string;
  duration: number;
}
// Extra connections enrich the background without inventing screening verdicts.
export const MAP_ROUTES: MapRoute[] = [
  ...CONCEPT_ROUTES,
  { id: "atlantic", from: "ny", to: "rt", duration: 20 },
  { id: "indian-ocean", from: "dx", to: "sg", duration: 16 },
  { id: "asia-pacific", from: "sg", to: "sh", duration: 14 },
];
export const ROUTE_TONE: Record<VerdictStatus, string> = {
  cleared: "text-route-signal", review: "text-warning", blocked: "text-route-alert",
};
