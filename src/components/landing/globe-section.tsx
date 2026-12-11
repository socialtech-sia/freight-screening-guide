import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { VerdictBadge } from "@/components/portal/verdict-badge";
import { cn } from "@/lib/utils";
import { CONCEPT_ROUTES } from "./route-concepts/route-data";
import { RouteMap } from "./route-concepts/route-map";

export function GlobeSection(): React.JSX.Element {
  const [active, setActive] = useState("route-a");
  return (
    <section id="global-routes" aria-label="Global route screening" className="route-preview-theme route-concept-bg relative isolate scroll-mt-20 overflow-hidden lg:min-h-[780px]">
      <div className="absolute inset-x-0 bottom-16 top-12 hidden lg:block" data-testid="fullbleed-route-map">
        <RouteMap variant="background" active={active} />
      </div>
      <div aria-hidden className="route-map-reading-veil pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-[55%] lg:block" />
      <div className="pointer-events-none relative z-20 mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="pointer-events-auto max-w-xl lg:w-[43%]">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-route-signal"><span className="size-1.5 rounded-full bg-route-signal" />Global route screening</p>
          <h2 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-background sm:text-5xl">Every border on the route.<br /><span className="text-background/55">One clear picture.</span></h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-background/60">Follow cargo across continents. Understand the export, transit and import checks — and see exactly where a route needs attention.</p>
          <p className="mt-4 max-w-md text-sm font-semibold leading-7 text-background/85">Every route tells a different story. The same goods can receive a different verdict when the direction changes.</p>
          <div className="mt-8 space-y-2.5">
            {CONCEPT_ROUTES.map((route) => <button key={route.id} type="button" aria-pressed={active === route.id} onClick={() => setActive(route.id)} className={cn("grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border px-4 py-4 text-left backdrop-blur-xl transition-colors", active === route.id ? "border-route-signal/35 bg-background/8" : "border-background/10 bg-background/4 hover:bg-background/8")}>
              <span className="min-w-0"><span className="block text-xs font-bold text-background sm:text-sm">{route.title}</span><span className="mt-1 block text-[10px] leading-relaxed text-background/50">{route.detail}</span></span>
              <span className="[&_span]:h-7 [&_span]:w-28 [&_span]:px-2 [&_span]:text-[10px] [&_svg]:size-4"><VerdictBadge status={route.status} /></span>
            </button>)}
          </div>
          <p className="mt-5 flex items-center gap-2 text-[10px] text-background/40"><ShieldCheck className="size-3.5" />Illustrative routes & verdicts · not live screening</p>
        </div>
        <div className="pointer-events-auto relative -mx-6 mt-8 h-[330px] sm:h-[430px] lg:hidden">
          <RouteMap variant="background" active={active} />
        </div>
      </div>
    </section>
  );
}
