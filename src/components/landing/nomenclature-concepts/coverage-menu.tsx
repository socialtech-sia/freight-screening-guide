import { Boxes, ChevronDown, Database, MapPinned } from "lucide-react";
import { LogoSymbol } from "@/components/logo-symbol";
import { ClearIcon } from "@/components/verdict-icons";

const PLANNED = [
  { name: "UKTZED", region: "Ukraine", Icon: MapPinned },
  { name: "EAEU TN VED", region: "Eurasian Economic Union", Icon: Boxes },
];

export function CoverageMenu(): React.JSX.Element {
  return <aside aria-label="Coverage navigator" className="glass-dark flex min-w-0 flex-col rounded-3xl border border-background/12 bg-foreground p-5 text-background shadow-xl shadow-foreground/10 sm:p-6">
    <div className="flex items-center gap-2.5 border-b border-background/10 pb-5"><LogoSymbol tone="onDark" size="sm" /><div><p className="text-xs font-extrabold tracking-wide">CARGOSCREEN</p><p className="mt-1 text-[9px] text-background/40">Nomenclature navigator</p></div></div>
    <p className="mb-3 mt-6 text-[9px] font-bold uppercase tracking-[0.18em] text-background/35">Current coverage</p>
    <div className="rounded-2xl border border-primary/35 bg-primary/8 p-4">
      <div className="flex items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary"><Database className="size-4" /></span><div className="min-w-0"><h3 className="text-sm font-extrabold">EU TARIC / CN</h3><p className="mt-1 text-[9px] text-background/45">European Union</p></div><span className="ml-auto shrink-0 rounded-full bg-primary px-2 py-1 text-[8px] font-bold uppercase text-primary-foreground">Live</span></div>
      <ul className="mt-5 space-y-3">{["Customs measures by country", "Per-leg route screening", "Direct links to legal sources"].map(item => <li key={item} className="flex items-start gap-2 text-[10px] leading-5 text-background/80"><ClearIcon className="mt-0.5 size-4 shrink-0 text-primary" />{item}</li>)}</ul>
      <p className="mt-4 flex items-center gap-2 border-t border-background/10 pt-3 text-[9px] font-semibold text-background/50"><span className="size-1.5 rounded-full bg-primary" />Primary data · updated daily</p>
    </div>
    <p className="mb-3 mt-6 text-[9px] font-bold uppercase tracking-[0.18em] text-background/35">Coverage roadmap</p>
    <div className="space-y-2.5">{PLANNED.map(item => <details key={item.name} className="group rounded-2xl border border-background/10 bg-background/4 open:bg-background/7">
      <summary className="grid cursor-pointer list-none grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl p-4 focus-visible:outline-2 focus-visible:outline-primary"><item.Icon className="size-4 text-background/45" /><div><h4 className="text-xs font-bold">{item.name}</h4><p className="mt-1 text-[9px] text-background/35">{item.region}</p></div><ChevronDown className="size-3.5 text-background/40 transition-transform group-open:rotate-180" /></summary>
      <div className="px-4 pb-4"><span className="rounded-full border border-background/15 px-2 py-1 text-[8px] font-bold uppercase text-background/50">Planned</span><p className="mt-3 text-[10px] leading-5 text-background/50">Commodity-code coverage is planned. National duty rates will follow in a later stage.</p></div>
    </details>)}</div>
    <div className="mt-6 rounded-xl border border-background/10 p-3 text-[9px] leading-5 text-background/40">One workflow. Clear coverage.<br />Planned systems are not available for screening yet.</div>
  </aside>;
}
