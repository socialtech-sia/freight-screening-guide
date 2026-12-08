import { AlertTriangle, ArrowRight, CheckCircle2, FileText, MapPin, ShieldCheck, XCircle } from "lucide-react";
import { SectionHeading } from "./section-heading";

const LEGS = [
  { label: "Export", route: "Germany", status: "Blocked", Icon: XCircle, className: "bg-destructive/10 text-destructive" },
  { label: "Transit", route: "Poland", status: "Clear", Icon: CheckCircle2, className: "bg-success/10 text-success" },
  { label: "Import", route: "Kyrgyzstan", status: "Review", Icon: AlertTriangle, className: "bg-warning/20 text-foreground" },
];

export function ProductShowcase(): React.JSX.Element {
  return (
    <section id="product" className="overflow-hidden bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Inside CargoScreen"
          title="See the risk. Open the source. Keep the proof."
          text="A working screening and its dated report stay together — from the first code lookup to the final compliance file."
        />
        <div className="relative mx-auto mt-16 max-w-6xl lg:px-16">
          <div className="relative z-10 overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_90px_-35px_color-mix(in_oklab,var(--foreground)_35%,transparent)] lg:w-[88%]">
            <div className="flex items-center gap-2 border-b border-border bg-surface px-5 py-3">
              <span className="size-2.5 rounded-full bg-destructive/60" />
              <span className="size-2.5 rounded-full bg-warning/70" />
              <span className="size-2.5 rounded-full bg-success/60" />
              <span className="ml-3 hidden text-xs text-muted-foreground sm:block">app.cargoscreen.eu/screening/CS-2481</span>
              <span className="ml-auto rounded-full bg-secondary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground">Example workspace</span>
            </div>
            <div className="grid sm:grid-cols-[150px_1fr]">
              <aside className="hidden border-r border-border p-5 sm:block">
                <div className="flex items-center gap-2 text-xs font-black text-foreground"><ShieldCheck className="size-4 text-primary" />CARGOSCREEN</div>
                <div className="mt-8 space-y-2 text-xs font-semibold text-muted-foreground">
                  <p className="rounded-lg bg-accent px-3 py-2 text-accent-foreground">New screening</p>
                  <p className="px-3 py-2">History</p>
                  <p className="px-3 py-2">Watchlist</p>
                  <p className="px-3 py-2">Reports</p>
                </div>
              </aside>
              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Screening CS-2481</p>
                    <h3 className="mt-2 text-xl font-extrabold text-foreground">CNC machining centre</h3>
                    <p className="mt-1 text-xs text-muted-foreground">TARIC 8457 10 90 · 17 Jul 2026, 14:32 UTC</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive/10 px-3 py-1.5 text-xs font-bold uppercase text-destructive"><XCircle className="size-4" />Do not ship</span>
                </div>
                <div className="mt-6 flex items-center gap-2 rounded-2xl bg-surface p-4 text-sm font-bold text-foreground">
                  <MapPin className="size-4 text-primary" />DE <ArrowRight className="size-4 text-muted-foreground" />PL <ArrowRight className="size-4 text-muted-foreground" />KG
                  <span className="ml-auto hidden text-xs font-medium text-muted-foreground md:block">3 legs checked</span>
                </div>
                <div className="mt-5 space-y-2">
                  {LEGS.map((leg) => (
                    <div key={leg.label} className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border border-border px-4 py-3 text-xs sm:grid-cols-[70px_1fr_auto]">
                      <span className="font-bold text-foreground">{leg.label}</span>
                      <span className="hidden text-muted-foreground sm:block">{leg.route}</span>
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-bold ${leg.className}`}><leg.Icon className="size-3.5" />{leg.status}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl border-l-4 border-destructive bg-destructive/5 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-destructive">Blocking measure found</p>
                  <p className="mt-2 text-sm font-semibold text-foreground">Regulation (EU) 2021/821 · Annex I</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Dual-use control entry matched. Export authorisation and end-use documentation required.</p>
                </div>
              </div>
            </div>
          </div>
          <article className="relative z-20 mx-auto -mt-8 w-[88%] rotate-1 rounded-2xl border border-border bg-card p-6 shadow-[0_25px_70px_-25px_color-mix(in_oklab,var(--foreground)_35%,transparent)] sm:p-8 lg:absolute lg:-right-1 lg:top-24 lg:mt-0 lg:w-[34%] lg:rotate-2">
            <div className="flex items-center justify-between border-b border-border pb-5">
              <span className="flex items-center gap-2 text-xs font-black text-foreground"><ShieldCheck className="size-4 text-primary" />CARGOSCREEN</span>
              <FileText className="size-5 text-muted-foreground" />
            </div>
            <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Dated PDF snapshot</p>
            <h3 className="mt-2 text-2xl font-extrabold text-foreground">Screening report</h3>
            <p className="mt-2 text-xs text-muted-foreground">CS-2481 · 17 July 2026</p>
            <div className="mt-6 rounded-xl bg-destructive/10 p-4 text-destructive">
              <XCircle className="size-6" />
              <p className="mt-2 text-lg font-extrabold">DO NOT SHIP</p>
            </div>
            <dl className="mt-6 space-y-3 text-xs">
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Commodity</dt><dd className="font-bold text-foreground">8457 10 90</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Route</dt><dd className="font-bold text-foreground">DE → PL → KG</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Sources</dt><dd className="font-bold text-foreground">TARIC + EUR-Lex</dd></div>
            </dl>
            <div className="mt-6 border-t border-border pt-4 text-[10px] leading-relaxed text-muted-foreground">Regulation text and measures preserved as they were on the screening date.</div>
          </article>
        </div>
      </div>
    </section>
  );
}
