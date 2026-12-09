import { useId } from "react";
import { BlockIcon, ClearIcon, ReviewIcon } from "@/components/verdict-icons";
import { cn } from "@/lib/utils";
import { WORLD_LAND_PATH } from "./world-shape";
import { CONCEPT_ROUTES, ROUTE_NODES, ROUTE_TONE, type RouteNode } from "./route-data";

export type MapVariant = "dotted" | "background" | "network";
interface RouteMapProps { variant: MapVariant; active: string }
function point(node: RouteNode, isNetwork: boolean): { x: number; y: number } {
  return isNetwork ? { x: node.networkX, y: node.networkY } : { x: (node.lon + 180) * 1000 / 360, y: (85 - node.lat) * 500 / 145 };
}

export function RouteMap({ variant, active }: RouteMapProps): React.JSX.Element {
  const id = useId().replace(/:/g, "");
  const isNetwork = variant === "network";
  return (
    <div className={cn("relative", variant === "background" && "h-full")} data-testid={`route-map-${variant}`}>
      <svg viewBox={variant === "background" ? "0 0 970 500" : "0 0 1000 500"} preserveAspectRatio={variant === "background" ? "xMaxYMid slice" : "xMidYMid meet"} role="img" aria-label={isNetwork ? "Logistics network" : "World route map"} className={cn("pointer-events-none block w-full select-none", variant === "background" ? "h-full" : "aspect-[2/1]")}>
        <defs>
          <pattern id={`${id}-dots`} width="6" height="6" patternUnits="userSpaceOnUse" className="text-background/40"><circle cx="2" cy="2" r="1.2" fill="currentColor" /></pattern>
          <pattern id={`${id}-grid`} width="50" height="50" patternUnits="userSpaceOnUse" className="text-background/10"><path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" /></pattern>
          <clipPath id={`${id}-land`}><path d={WORLD_LAND_PATH} /></clipPath>
        </defs>
        <g data-testid="map-transform">
          <rect width="1000" height="500" fill={`url(#${id}-grid)`} className="text-background/10" />
          {!isNetwork && (variant === "dotted" ? <g clipPath={`url(#${id}-land)`}><rect width="1000" height="500" fill={`url(#${id}-dots)`} className="text-background/30" /></g> : <path d={WORLD_LAND_PATH} className="fill-background/10 stroke-background/20" strokeWidth="0.7" />)}
          {isNetwork && <><path d="M110 260 Q220 30 340 170 M340 170 Q330 240 355 340 M355 340 Q490 240 600 340 M600 340 Q720 480 840 350 M340 170 Q610 40 835 170" className="fill-none stroke-background/15" strokeDasharray="3 7" /><text x="85" y="65" className="fill-background/35 text-[11px] tracking-[3px]">AMERICAS</text><text x="320" y="65" className="fill-background/35 text-[11px] tracking-[3px]">EUROPE</text><text x="790" y="65" className="fill-background/35 text-[11px] tracking-[3px]">ASIA PACIFIC</text></>}
          {CONCEPT_ROUTES.map((route, i) => {
            const from = ROUTE_NODES.find((n) => n.id === route.from);
            const to = ROUTE_NODES.find((n) => n.id === route.to);
            if (!from || !to) return null;
            const a = point(from, isNetwork); const b = point(to, isNetwork);
            const controlY = Math.min(a.y, b.y) - (isNetwork ? 90 : 60 + i * 20);
            const path = `M${a.x},${a.y} Q${(a.x + b.x) / 2},${controlY} ${b.x},${b.y}`;
            const markerX = (a.x + b.x) / 2;
            const markerY = (a.y + 2 * controlY + b.y) / 4;
            const isActive = route.id === active;
            return <g key={route.id} className={cn(ROUTE_TONE[route.status], isActive ? "opacity-100" : "opacity-35")}>
              <path d={path} fill="none" stroke="currentColor" strokeWidth={isActive ? 1.8 : 0.8} />
              <circle cx={markerX} cy={markerY} r={isActive ? 5 : 3} fill="currentColor" />
              <circle cx={markerX} cy={markerY} r="10" fill="currentColor" opacity="0.13" />
            </g>;
          })}
          {ROUTE_NODES.map((node) => {
            const p = point(node, isNetwork);
            const selected = CONCEPT_ROUTES.find((r) => r.id === active);
            const isActive = selected?.from === node.id || selected?.to === node.id;
            const Icon = selected?.status === "blocked" ? BlockIcon : selected?.status === "review" ? ReviewIcon : ClearIcon;
            return <g key={node.id} transform={`translate(${p.x} ${p.y})`}>
              <circle r={isNetwork ? 23 : 9} className={cn("fill-foreground stroke-background/25", isActive && "stroke-route-signal/60")} strokeWidth="1" />
              {isNetwork ? <Icon x="-13" y="-13" width="26" height="26" className={isActive && selected ? ROUTE_TONE[selected.status] : "text-background/50"} /> : <circle r="3" className={isActive ? "fill-route-signal" : "fill-background/60"} />}
              <text x={isNetwork ? 0 : node.id === "hh" ? 12 : 0} y={isNetwork ? 44 : node.id === "hh" ? -11 : 26} textAnchor={isNetwork || node.id !== "hh" ? "middle" : "start"} className={cn("text-[12px] font-semibold", isActive ? "fill-background" : "fill-background/50")}>{node.name}</text>
              {isNetwork && <text x="0" y="61" textAnchor="middle" className="fill-background/35 text-[9px] uppercase tracking-[2px]">{node.id === "rt" || node.id === "hh" ? "EU CHECKPOINT" : "TRADE HUB"}</text>}
            </g>;
          })}
        </g>
      </svg>

    </div>
  );
}
