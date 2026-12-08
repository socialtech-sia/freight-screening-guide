import { Link } from "@tanstack/react-router";
import { Zap, UserRound, Radio, ScanLine } from "lucide-react";
import { VerdictCard } from "./verdict-card";
import portImage from "@/assets/port-at-dawn.webp.asset.json";

export function Hero(): React.JSX.Element {
  return (
    <section id="top" className="mx-auto grid max-w-7xl items-center gap-16 overflow-hidden px-6 py-20 lg:grid-cols-[1.05fr_1fr] lg:py-28">
      <div>
        <p className="flex items-center gap-2 text-[15px] font-medium text-foreground/80"><Zap className="size-4 text-primary" />Know what you're carrying</p>
        <h1 className="mt-5 text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
          Cargo{" "}
          <span className="relative inline-block">
            sanctions
            <svg viewBox="0 0 300 14" className="absolute -bottom-2 left-0 h-3 w-full text-primary" preserveAspectRatio="none" aria-hidden>
              <path d="M3 9 Q 150 0 297 7" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
            </svg>
          </span>{" "}
          & TARIC screening for brokers and forwarders
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Per-leg sanctions screening on primary EU sources. CargoScreen turns a TARIC code and a route into a clear verdict, with the regulation attached.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link to="/signup" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-bold text-primary-foreground transition-colors hover:bg-primary/90">
            <UserRound className="size-5" />Start free — 7-day Pro trial
          </Link>
          <a href="#demo" className="rounded-full border border-border px-7 py-4 text-base font-bold text-foreground transition-colors hover:border-primary">See a live verdict ↓</a>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Full Pro access for 7 days. No card required.</p>
      </div>
      <div className="relative mx-auto w-full max-w-xl">
        <div className="absolute -inset-8 -z-10 rounded-full bg-accent blur-3xl" aria-hidden />
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-foreground shadow-[0_30px_80px_-35px_color-mix(in_oklab,var(--foreground)_60%,transparent)]">
          <img src={portImage.url} alt="Container ship, port cranes and a truck at an international cargo terminal" width="1800" height="1344" fetchPriority="high" className="h-[390px] w-full object-cover sm:h-[500px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/80 via-foreground/15 to-foreground/70" aria-hidden />
          <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-background/20 bg-foreground/55 px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-background backdrop-blur-md"><Radio className="size-3.5 text-primary" />Live primary sources</div>
          <div className="absolute left-6 right-6 top-16 text-background">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">One shipment · every leg</p>
            <p className="mt-2 max-w-[17rem] text-2xl font-extrabold leading-tight sm:max-w-xs sm:text-3xl">The whole route, checked before it moves.</p>
          </div>
        </div>
        <div className="glass-panel absolute -left-5 top-[54%] hidden items-center gap-2.5 rounded-2xl px-4 py-3 lg:flex">
          <ScanLine className="size-4 shrink-0 text-primary" />
          <span className="text-xs font-bold tracking-wide text-foreground">TARIC 8457 10 90</span>
        </div>
        <VerdictCard
          className="relative z-10 mt-6 sm:ml-10 lg:absolute lg:-bottom-14 lg:right-0 lg:mt-0 lg:w-[86%] lg:-rotate-[1.2deg]"
          direction="Export"
          route="EU → KG"
          verdict="block"
          reason="Machine tool listed as dual-use item. Export flagged under anti-circumvention monitoring."
          source="Reg. (EU) 2021/821, Annex I →"
        />
      </div>
    </section>
  );
}
