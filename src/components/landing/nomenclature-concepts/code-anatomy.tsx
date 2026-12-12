import { ArrowRight, FileCheck2, GitBranch, Layers, Route } from "lucide-react";
import { cn } from "@/lib/utils";

const SEGMENTS = [
  { code: "84", label: "Chapter", detail: "Machinery", level: "01" },
  { code: "57", label: "Heading", detail: "Machining centres", level: "02" },
  { code: "10", label: "Subheading", detail: "Numerically controlled", level: "03" },
  { code: "0000", label: "CN / TARIC", detail: "Full commodity code", level: "04" },
];
interface CodeAnatomyProps { isDark?: boolean }

export function CodeAnatomy({ isDark = false }: CodeAnatomyProps): React.JSX.Element {
  return <div className={cn("min-w-0 rounded-3xl border p-5 sm:p-8", isDark ? "border-background/12 bg-background/5 text-background" : "glass-panel border-background/80 text-foreground")}>
    <div className="flex items-center justify-between gap-3">
      <p className={cn("flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em]", isDark ? "text-background/55" : "text-muted-foreground")}><Layers className="size-4" />Commodity intelligence</p>
      <span className={cn("rounded-full border px-2.5 py-1 text-[9px] font-semibold", isDark ? "border-background/15 text-background/55" : "border-border text-muted-foreground")}>Example code</span>
    </div>
    <h3 className="mt-6 text-2xl font-extrabold leading-tight sm:text-3xl">Ten digits.<br />A complete shipment context.</h3>
    <p className={cn("mt-3 max-w-lg text-xs leading-6", isDark ? "text-background/55" : "text-muted-foreground")}>From the commodity family to the full TARIC code — connect each level to countries, measures and primary sources.</p>
    <div className={cn("mt-6 rounded-2xl border p-4 sm:p-5", isDark ? "border-background/10 bg-foreground/40" : "border-border bg-surface/80")}>
      <p className={cn("text-[9px] font-bold uppercase tracking-widest", isDark ? "text-background/40" : "text-muted-foreground")}>Full commodity code / EU TARIC</p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3"><p className="font-mono text-2xl font-bold tracking-wider sm:text-3xl">8457 10 00 00</p><span className="rounded-lg bg-primary/12 px-2.5 py-1.5 text-[9px] font-bold text-primary">10 digits</span></div>
      <p className={cn("mt-2 text-xs", isDark ? "text-background/55" : "text-muted-foreground")}>Machining centres for working metal</p>
    </div>
    <div className={cn("mt-5", isDark ? "space-y-2" : "grid grid-cols-2 gap-3 sm:grid-cols-4")} aria-label="Code breakdown">
      {SEGMENTS.map((item) => <div key={item.label} className={cn("relative rounded-2xl border", isDark ? "grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-3 border-background/10 bg-background/4 px-4 py-3" : "border-border bg-background/65 p-4")}>
        <p className={cn("font-mono font-bold", isDark ? "text-xl" : "mt-3 text-2xl")}>{item.code}</p>
        <div><p className={cn("text-[9px] font-bold uppercase tracking-wide", isDark ? "text-background/80" : "mt-3 text-foreground")}>{item.label}</p><p className={cn("mt-1 text-[9px] leading-4", isDark ? "text-background/40" : "text-muted-foreground")}>{item.detail}</p></div>
        <span className={cn("font-mono text-[9px]", isDark ? "text-background/25" : "absolute right-3 top-3 text-muted-foreground/50")}>{item.level}</span>
      </div>)}
    </div>
    <div className={cn("mt-6 rounded-2xl border p-4", isDark ? "border-background/10 bg-background/4" : "border-border bg-surface/50")}>
      <p className={cn("flex items-center gap-2 text-[9px] font-bold uppercase tracking-wider", isDark ? "text-background/50" : "text-muted-foreground")}><Route className="size-3.5" />Illustrative shipment context</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold"><span>Germany</span><ArrowRight className="size-3 text-primary" /><span>Poland</span><ArrowRight className="size-3 text-primary" /><span>Kyrgyzstan</span></div>
      <div className={cn("mt-4 flex flex-wrap gap-3 border-t pt-3 text-[9px]", isDark ? "border-background/10 text-background/55" : "border-border text-muted-foreground")}><span className="flex items-center gap-1.5"><GitBranch className="size-3" />Per-leg checks</span><span className="flex items-center gap-1.5"><FileCheck2 className="size-3" />Linked legal basis</span></div>
    </div>
  </div>;
}
