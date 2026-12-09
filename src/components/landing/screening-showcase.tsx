import { Clock, FileCheck2, Scale } from "lucide-react";
import screenshot from "@/assets/portal-by-code-shield-verdicts.webp.asset.json";
import { ReportDocument } from "./report-document";

const POINTS = [
  { Icon: Scale, title: "Every rule linked", text: "See the country checks and the regulation behind the verdict." },
  { Icon: Clock, title: "A dated snapshot", text: "Keep the screening date, shipment details and source references together." },
  { Icon: FileCheck2, title: "A report to keep", text: "A clear document layout for your shipment’s compliance file." },
];

export function ScreeningShowcase(): React.JSX.Element {
  return (
    <div className="mx-auto mt-16 max-w-6xl" data-testid="by-code-showcase">
      <div className="relative lg:pb-24">
        <div aria-hidden className="pointer-events-none absolute inset-x-10 top-10 h-3/4 rounded-full bg-primary/15 blur-3xl" />
        <div className="glass-panel relative overflow-hidden rounded-2xl border border-background/80 shadow-xl shadow-foreground/10 lg:w-[86%]">
          <div className="flex items-center gap-2 border-b border-border/60 bg-background/60 px-4 py-3">
            <span className="size-2.5 rounded-full bg-destructive/60" /><span className="size-2.5 rounded-full bg-warning/70" /><span className="size-2.5 rounded-full bg-success/60" />
            <span className="mx-auto text-[10px] text-muted-foreground sm:text-xs">CargoScreen / Screening / By code</span>
            <span className="text-[9px] text-muted-foreground">Demo</span>
          </div>
          <img src={screenshot.url} alt="CargoScreen By code screening result for 8457100000 on the Germany, Poland, Kyrgyzstan route" width={2160} height={1500} loading="lazy" className="block aspect-[36/25] w-full" />
        </div>
        <div className="relative z-10 mx-auto -mt-12 w-[90%] max-w-sm sm:-mt-24 sm:w-[65%] lg:absolute lg:-right-2 lg:top-32 lg:mt-0 lg:w-[37%] lg:max-w-none">
          <div aria-hidden className="absolute inset-0 translate-x-2 translate-y-3 rotate-3 rounded-xl bg-card ring-1 ring-border" />
          <ReportDocument className="relative rotate-1 lg:rotate-2" />
        </div>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-3 lg:mt-6">
        {POINTS.map((point) => (
          <div key={point.title} className="glass-panel flex gap-3 rounded-2xl p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/15 text-primary"><point.Icon className="size-5" /></span>
            <div><p className="text-sm font-bold text-foreground">{point.title}</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground">{point.text}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}