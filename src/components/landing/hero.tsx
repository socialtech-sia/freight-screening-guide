import { Zap, UserRound } from "lucide-react";
import { VerdictCard } from "./verdict-card";

export function Hero(): React.JSX.Element {
  return (
    <section id="top" className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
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
          <a href="https://app.cargoscreen.eu/signup" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-bold text-primary-foreground transition-colors hover:bg-primary/90">
            <UserRound className="size-5" />Start free — 7-day Pro trial
          </a>
          <a href="#demo" className="rounded-full border border-border px-7 py-4 text-base font-bold text-foreground transition-colors hover:border-primary">See a live verdict ↓</a>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Full Pro access for 7 days. No card required.</p>
      </div>
      <div className="relative mx-auto w-full max-w-md">
        <div className="absolute -inset-10 -z-10 rounded-full bg-accent blur-3xl" aria-hidden />
        <div className="-rotate-3 opacity-70">
          <VerdictCard direction="Export" route="EU → KG" verdict="block" reason="Machine tool listed as dual-use item. Export flagged under anti-circumvention monitoring." source="Reg. (EU) 2021/821, Annex I →" />
        </div>
        <VerdictCard className="relative -mt-24 ml-8 rotate-2" direction="Import" route="DE → FR" verdict="clear" reason="Intra-EU movement of frozen fish. No sanctions match. No export licence required." source="Source: TFEU Art. 28 →" />
      </div>
    </section>
  );
}
