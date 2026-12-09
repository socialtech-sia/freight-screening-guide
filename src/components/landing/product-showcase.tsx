import { Clock, FileCheck2, Scale } from "lucide-react";
import screenshot from "@/assets/portal-screening.webp.asset.json";
import { SectionHeading } from "./section-heading";
import { ReportDocument } from "./report-document";

const POINTS = [
  { Icon: Scale, title: "Every rule linked", text: "Each verdict names the regulation and article behind it." },
  { Icon: Clock, title: "Dated and frozen", text: "The law is stored as it was at the moment of the check." },
  { Icon: FileCheck2, title: "Audit-ready PDF", text: "One file for the customs broker, the bank or the auditor." },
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
        <div className="relative mx-auto mt-16 max-w-6xl">
          <div className="absolute -inset-x-10 top-10 -z-0 h-3/4 rounded-full bg-primary/15 blur-3xl" />
          <div className="relative z-10 overflow-hidden rounded-2xl border border-border bg-card shadow-[0_40px_100px_-40px_color-mix(in_oklab,var(--foreground)_45%,transparent)] lg:w-[84%]">
            <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-2.5">
              <span className="size-2.5 rounded-full bg-destructive/60" />
              <span className="size-2.5 rounded-full bg-warning/70" />
              <span className="size-2.5 rounded-full bg-success/60" />
              <span className="mx-auto hidden rounded-md bg-background px-6 py-1 text-[11px] text-muted-foreground sm:block">app.cargoscreen.eu/app/screening</span>
            </div>
            <img src={screenshot.url} alt="CargoScreen screening result: Do not ship, with checks for Germany, Poland and Kyrgyzstan" width={1080} height={675} loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
          </div>
          <div className="relative z-20 mx-auto -mt-16 w-[88%] max-w-sm sm:w-[60%] lg:absolute lg:-right-2 lg:top-16 lg:mt-0 lg:w-[34%] lg:max-w-none">
            <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-xl bg-card ring-1 ring-border" />
            <ReportDocument className="rotate-1 lg:rotate-2" />
          </div>
        </div>
        <div className="mt-16 grid gap-4 sm:grid-cols-3 lg:mt-32">
          {POINTS.map((p) => (
            <div key={p.title} className="glass-panel flex gap-4 rounded-2xl p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/15 text-primary"><p.Icon className="size-5" /></span>
              <div><p className="text-sm font-bold text-foreground">{p.title}</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
