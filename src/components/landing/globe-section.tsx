import { lazy, Suspense } from "react";
import { ClientOnly, Link } from "@tanstack/react-router";
import { Globe2, MousePointer2 } from "lucide-react";

const GlobeCanvas = lazy(() => import("./globe-canvas"));

const ROUTES = [
  { route: "Rotterdam → Singapore", detail: "EU export · transit · import", status: "Clear" },
  { route: "Shanghai → Hamburg", detail: "Sanctions + 13 party lists", status: "Screened" },
  { route: "New York → Rotterdam", detail: "Dual-use and customs measures", status: "Review" },
];

function GlobeFallback(): React.JSX.Element {
  return <div className="flex h-[420px] items-center justify-center rounded-full border border-background/10 bg-background/5 sm:h-[540px]"><Globe2 className="size-24 text-primary/40" /></div>;
}

export function GlobeSection(): React.JSX.Element {
  return (
    <section id="global-routes" className="overflow-hidden bg-foreground py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative z-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Global route screening</p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-background sm:text-5xl">Every border on the route. One clear picture.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-background/65">Follow cargo across continents and see where each rule changes — export, transit and import, screened as separate legs.</p>
          <div className="mt-9 space-y-3">
            {ROUTES.map((route) => (
              <div key={route.route} className="flex items-center justify-between gap-4 rounded-2xl border border-background/10 bg-background/5 px-5 py-4">
                <div>
                  <p className="text-sm font-bold text-background">{route.route}</p>
                  <p className="mt-1 text-xs text-background/50">{route.detail}</p>
                </div>
                <span className="rounded-full bg-primary/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">{route.status}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2 text-xs font-medium text-background/45"><MousePointer2 className="size-4" />Click the globe to compare three new design directions</p>
        </div>
        <div className="relative -mx-6 min-w-0 lg:mx-0">
          <Link to="/route-concepts" aria-label="Compare three global route designs" className="absolute inset-0 z-20 rounded-3xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary">
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-background/20 bg-foreground/80 px-5 py-2.5 text-xs font-semibold text-background backdrop-blur-xl">Explore 3 new directions →</span>
          </Link>
          <div className="pointer-events-none absolute inset-10 rounded-full bg-primary/10 blur-3xl" aria-hidden />
          <ClientOnly fallback={<GlobeFallback />}>
            <Suspense fallback={<GlobeFallback />}><GlobeCanvas /></Suspense>
          </ClientOnly>
        </div>
      </div>
    </section>
  );
}
