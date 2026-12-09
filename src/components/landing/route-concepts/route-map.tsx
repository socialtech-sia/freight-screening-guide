import { useEffect, useId, useRef } from "react";
import logoAsset from "@/assets/cargoscreen-logo-shield-dark.png.asset.json";
import { BlockIcon, ClearIcon, ReviewIcon } from "@/components/verdict-icons";
import { cn } from "@/lib/utils";
import { WORLD_LAND_PATH } from "./world-shape";
import { CONCEPT_ROUTES, MAP_ROUTES, ROUTE_NODES, ROUTE_TONE, type RouteNode } from "./route-data";

export type MapVariant = "dotted" | "background" | "network";
interface RouteMapProps { variant: MapVariant; active: string }
function point(node: RouteNode, isNetwork: boolean): { x: number; y: number } {
  return isNetwork ? { x: node.networkX, y: node.networkY } : { x: (node.lon + 180) * 1000 / 360, y: (85 - node.lat) * 500 / 145 };
}

export function RouteMap({ variant, active }: RouteMapProps): React.JSX.Element {
  const id = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement>(null);
  const isNetwork = variant === "network";
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = false;
    const syncMotion = (): void => {
      if (isVisible && !document.hidden && !motionPreference.matches) svg.unpauseAnimations();
      else svg.pauseAnimations();
    };
    svg.pauseAnimations();
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? false;
      syncMotion();
    });
    observer.observe(svg);
    document.addEventListener("visibilitychange", syncMotion);
    motionPreference.addEventListener("change", syncMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncMotion);
      motionPreference.removeEventListener("change", syncMotion);
    };
  }, []);
  return (
    <div className={cn("relative", variant === "background" && "h-full")} data-testid={`route-map-${variant}`}>
      <svg ref={svgRef} viewBox={variant === "background" ? "0 0 970 500" : "0 0 1000 500"} preserveAspectRatio={variant === "background" ? "xMaxYMid slice" : "xMidYMid meet"} role="img" aria-label={isNetwork ? "Logistics network" : "World route map"} className={cn("pointer-events-none block w-full select-none", variant === "background" ? "h-full" : "aspect-[2/1]")}>
        <defs>
          <pattern id={`${id}-dots`} width="6" height="6" patternUnits="userSpaceOnUse" className="text-background/40"><circle cx="2" cy="2" r="1.2" fill="currentColor" /></pattern>
          <pattern id={`${id}-grid`} width="50" height="50" patternUnits="userSpaceOnUse" className="text-background/10"><path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" /></pattern>
          <clipPath id={`${id}-land`}><path d={WORLD_LAND_PATH} /></clipPath>
        </defs>
        <g data-testid="map-transform">
          <rect width="1000" height="500" fill={`url(#${id}-grid)`} className="text-background/10" />
          {!isNetwork && (variant === "dotted" ? <g clipPath={`url(#${id}-land)`}><rect width="1000" height="500" fill={`url(#${id}-dots)`} className="text-background/30" /></g> : <path d={WORLD_LAND_PATH} className="fill-background/10 stroke-background/20" strokeWidth="0.7" />)}
          {isNetwork && <><path d="M110 260 Q220 30 340 170 M340 170 Q330 240 355 340 M355 340 Q490 240 600 340 M600 340 Q720 480 840 350 M340 170 Q610 40 835 170" className="fill-none stroke-background/15" strokeDasharray="3 7" /><text x="85" y="65" className="fill-background/35 text-[11px] tracking-[3px]">AMERICAS</text><text x="320" y="65" className="fill-background/35 text-[11px] tracking-[3px]">EUROPE</text><text x="790" y="65" className="fill-background/35 text-[11px] tracking-[3px]">ASIA PACIFIC</text></>}
          {MAP_ROUTES.map((route, i) => {
            const from = ROUTE_NODES.find((n) => n.id === route.from);
            const to = ROUTE_NODES.find((n) => n.id === route.to);
            if (!from || !to) return null;
            const a = point(from, isNetwork); const b = point(to, isNetwork);
            const controlY = Math.min(a.y, b.y) - (isNetwork ? 90 : 45 + (i % 3) * 18);
            const path = `M${a.x},${a.y} Q${(a.x + b.x) / 2},${controlY} ${b.x},${b.y}`;
            const isActive = route.id === active;
            return <g key={route.id} className={cn("text-primary", isActive ? "opacity-100" : "opacity-65")}>
              <path data-testid={`route-line-${route.id}`} d={path} fill="none" stroke="currentColor" strokeWidth={isActive ? 1 : 0.65} />
              <g data-testid={`route-traveler-${route.id}`} className="route-traveler">
                <animateMotion path={path} dur={`${route.duration}s`} begin={`${-i * 2}s`} repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" rotate="0" />
                <image href={logoAsset.url} x="-9" y="-9" width="18" height="18" />
              </g>
            </g>;
          })}
          {ROUTE_NODES.map((node) => {
            const p = point(node, isNetwork);
            const selected = CONCEPT_ROUTES.find((r) => r.id === active);
            const isActive = selected?.from === node.id || selected?.to === node.id;
            const Icon = selected?.status === "blocked" ? BlockIcon : selected?.status === "review" ? ReviewIcon : ClearIcon;
            return <g key={node.id} transform={`translate(${p.x} ${p.y})`}>
              <circle r={isNetwork ? 23 : 9} className={cn("fill-foreground stroke-background/25", isActive && "stroke-primary")} strokeWidth="1" />
              {isNetwork ? <Icon x="-13" y="-13" width="26" height="26" className={isActive && selected ? ROUTE_TONE[selected.status] : "text-background/50"} /> : <circle r="3" className={isActive ? "fill-primary" : "fill-background/60"} />}
              <text x={isNetwork ? 0 : node.id === "hh" ? 12 : 0} y={isNetwork ? 44 : node.id === "hh" ? -11 : 26} textAnchor={isNetwork || node.id !== "hh" ? "middle" : "start"} className={cn("text-[12px] font-semibold", isActive ? "fill-background" : "fill-background/50")}>{node.name}</text>
              {isNetwork && <text x="0" y="61" textAnchor="middle" className="fill-background/35 text-[9px] uppercase tracking-[2px]">{node.id === "rt" || node.id === "hh" ? "EU CHECKPOINT" : "TRADE HUB"}</text>}
            </g>;
          })}
        </g>
      </svg>

    </div>
  );
}
