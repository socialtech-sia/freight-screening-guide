import { ArrowRight, Boxes, Check, Database, MapPinned } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { LogoSymbol } from "@/components/logo-symbol";
import { SectionHeading } from "./section-heading";

const CODE_SEGMENTS = [
  { code: "84", label: "Chapter", detail: "Machinery" },
  { code: "57", label: "Heading", detail: "Machining centres" },
  { code: "10", label: "Subheading", detail: "Numerically controlled" },
  { code: "0000", label: "CN / TARIC", detail: "Full commodity code" },
];

const ROADMAP = [
  {
    Icon: MapPinned,
    name: "UKTZED",
    region: "Ukraine",
    text: "Commodity-code coverage is planned. National duty rates will follow in a later stage.",
  },
  {
    Icon: Boxes,
    name: "EAEU TN VED",
    region: "Eurasian Economic Union",
    text: "Commodity-code coverage is planned. National duty rates will follow in a later stage.",
  },
];

const LIVE_CAPABILITIES = ["Customs measures by country", "Per-leg route screening", "Direct links to legal sources"];

export function NomenclatureSection(): React.JSX.Element {
  return (
    <section id="nomenclatures" className="relative bg-surface py-24">
      <div className="pointer-events-none absolute right-0 top-20 size-96 rounded-full bg-primary/10 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Nomenclatures" title="Your code. Your system." text="One screening workflow, with current coverage and future plans stated clearly." />

        <div className="glass-panel mt-14 overflow-hidden rounded-[2rem]">
          <div className="flex flex-wrap items-center gap-3 border-b border-border bg-background/55 px-5 py-4 sm:px-7">
            <span className="flex items-center gap-2 text-xs font-extrabold tracking-wide"><LogoSymbol size="xs" />CARGOSCREEN</span>
            <span className="hidden text-xs text-muted-foreground sm:inline">/ Commodity intelligence</span>
            <span className="ml-auto flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-primary">
              <span className="size-1.5 rounded-full bg-primary" />EU TARIC · Updated daily
            </span>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)]">
            <div className="relative overflow-hidden bg-foreground p-6 text-background sm:p-9 lg:p-10">
              <div className="pointer-events-none absolute -left-20 bottom-0 size-72 rounded-full bg-primary/15 blur-3xl" aria-hidden />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Live code anatomy</p>
                  <p className="font-mono text-xs text-background/45">EU TARIC / CN</p>
                </div>
                <h3 className="mt-6 max-w-lg text-2xl font-extrabold leading-tight sm:text-3xl">Ten digits become a shipment answer.</h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-background/55">CargoScreen reads the full commodity code, then connects it to measures, countries and the legal basis behind each verdict.</p>

                <div className="mt-9 grid grid-cols-4 gap-1.5 sm:gap-3" aria-label="TARIC code 8457100000 broken down by level">
                  {CODE_SEGMENTS.map((segment, index) => (
                    <div key={segment.label} className="min-w-0">
                      <div className="grid h-16 place-items-center rounded-xl border border-background/12 bg-background/6 font-mono text-xl font-bold tracking-wider sm:h-20 sm:text-3xl">
                        {segment.code}
                      </div>
                      <p className="mt-3 text-[8px] font-bold uppercase tracking-normal text-primary sm:text-[10px] sm:tracking-wider">{segment.label}</p>
                      <p className="mt-1 hidden text-[10px] leading-relaxed text-background/40 sm:block">{segment.detail}</p>
                      {index < CODE_SEGMENTS.length - 1 && <span className="sr-only">then</span>}
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-background/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div><p className="font-mono text-sm font-bold">8457100000</p><p className="mt-1 text-xs text-background/45">Machining centres for working metal</p></div>
                  <Link to="/nomenclature-concepts" target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">Ready to screen<ArrowRight className="size-3.5" /></Link>
                </div>
              </div>
            </div>

            <div className="flex flex-col p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary"><Database className="size-5" /></span>
                <div><div className="flex flex-wrap items-center gap-2"><h3 className="text-lg font-extrabold">EU TARIC / CN</h3><span className="rounded-full bg-primary/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-primary">Live</span></div><p className="mt-1 text-xs text-muted-foreground">Current screening coverage</p></div>
              </div>
              <ul className="mt-5 space-y-3">
                {LIVE_CAPABILITIES.map((item) => <li key={item} className="flex items-center gap-2.5 text-xs font-semibold text-foreground"><span className="grid size-5 place-items-center rounded-full bg-primary/10 text-primary"><Check className="size-3" /></span>{item}</li>)}
              </ul>

              <div className="my-7 h-px bg-border" />
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">On the roadmap</p>
              <div className="mt-4 space-y-3">
                {ROADMAP.map((system) => (
                  <article key={system.name} className="rounded-2xl border border-border bg-surface/80 p-4">
                    <div className="flex items-center gap-3"><system.Icon className="size-4 shrink-0 text-muted-foreground" /><div><h4 className="text-sm font-extrabold">{system.name}</h4><p className="text-[10px] text-muted-foreground">{system.region}</p></div><span className="ml-auto rounded-full border border-border px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Planned</span></div>
                    <p className="mt-3 text-xs leading-5 text-muted-foreground">{system.text}</p>
                    <p className="mt-3 flex items-center gap-2 text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Code coverage<ArrowRight className="size-3" />Duty rates later</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
        <p className="mt-6 text-center text-xs leading-6 text-muted-foreground">Live coverage: EU TARIC/CN. UKTZED and EAEU TN VED are roadmap items; their national duty rates come later.</p>
      </div>
    </section>
  );
}
