import { Link } from "@tanstack/react-router";
import { Zap, UserRound, ScanLine } from "lucide-react";
import { HeroVerdictCard } from "./hero-verdict-card";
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
          <div className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-background/25 bg-foreground/35 px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-background shadow-lg backdrop-blur-xl">
            <ScanLine className="size-4 shrink-0 text-primary" />
            <span>TARIC 8457 10 90</span>
          </div>
          <div className="absolute left-6 right-6 top-20 text-background sm:top-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">One shipment · every leg</p>
            <p className="mt-2 max-w-[17rem] text-2xl font-extrabold leading-tight sm:max-w-xs sm:text-3xl">The whole route, checked before it moves.</p>
          </div>
        </div>
        <HeroVerdictCard className="relative z-10 mx-auto -mt-16 w-[92%] sm:w-[86%] lg:absolute lg:-bottom-20 lg:-left-10 lg:mt-0 lg:w-[88%] lg:origin-bottom-left lg:-rotate-2 xl:-left-14" />
      </div>
    </section>
  );
}
