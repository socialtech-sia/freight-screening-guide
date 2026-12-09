import { useState } from "react";
import { Download, Upload, X } from "lucide-react";
import { GlassCard } from "../glass-card";
import { VerdictBadge } from "../verdict-badge";
import { ScreeningResult } from "../screening-result";
import { explainScreening, isValidCode } from "@/lib/screening-engine";
import type { VerdictStatus } from "@/lib/portal-data";
import { cn } from "@/lib/utils";

interface BatchRow {
  line: number;
  code: string;
  route: string[];
}

const SAMPLE_ROWS: BatchRow[] = [
  { line: 1, code: "9403300000", route: ["LV", "FI"] },
  { line: 2, code: "8457100000", route: ["DE", "PL", "KG"] },
  { line: 3, code: "7408110000", route: ["PL", "AE"] },
  { line: 4, code: "8504409090", route: ["NL", "TR", "AM"] },
  { line: 5, code: "39269097", route: ["LV", "LT"] },
  { line: 6, code: "84571", route: ["DE", "KZ"] },
  { line: 7, code: "72071190", route: ["PL", "RU"] },
];
const TEMPLATE = "code,origin,transit,destination\n8457100000,DE,PL,KG\n9403300000,LV,,FI\n";
type Filter = "all" | VerdictStatus | "error";
const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" }, { id: "blocked", label: "Prohibited" }, { id: "review", label: "Clarify" }, { id: "cleared", label: "Permitted" }, { id: "error", label: "Needs fixing" },
];

function downloadTemplate(): void {
  const url = URL.createObjectURL(new Blob([TEMPLATE], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url; a.download = "cargoscreen-template.csv"; a.click();
  URL.revokeObjectURL(url);
}

export function BatchScreening(): React.JSX.Element {
  const [rows, setRows] = useState<BatchRow[] | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<number | null>(null);
  const statusOf = (r: BatchRow): Filter => (isValidCode(r.code) ? explainScreening(r.route).status : "error");
  const visible = (rows ?? []).filter((r) => filter === "all" || statusOf(r) === filter);
  const picked = rows?.find((r) => r.line === selected);

  if (!rows) {
    return (
      <GlassCard>
        <button type="button" onClick={() => setRows(SAMPLE_ROWS)} className="grid w-full place-items-center rounded-3xl border-2 border-dashed border-primary/30 bg-primary/5 px-6 py-14 text-center transition hover:bg-primary/10">
          <Upload className="size-10 text-primary" />
          <p className="mt-4 text-lg font-bold text-foreground">Drop a manifest or invoice (XLSX, CSV)</p>
          <p className="mt-1 text-sm text-muted-foreground">Columns: code, origin, transit, destination. Up to 500 lines per file.</p>
          <span className="mt-4 rounded-full bg-primary px-5 py-2 text-sm font-bold text-primary-foreground">Try with sample file</span>
        </button>
        <button type="button" onClick={downloadTemplate} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"><Download className="size-4" />Download CSV template</button>
      </GlassCard>
    );
  }

  return (
    <div className={cn("grid gap-4", picked && "xl:grid-cols-[minmax(0,1fr)_480px]")}>
      <GlassCard title={`manifest-dec.xlsx · ${rows.length} lines`} action={<button type="button" onClick={() => { setRows(null); setSelected(null); }} className="text-sm font-bold text-primary">Upload another</button>}>
        <div className="mb-4 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const count = f.id === "all" ? rows.length : rows.filter((r) => statusOf(r) === f.id).length;
            return <button key={f.id} type="button" onClick={() => setFilter(f.id)} className={cn("rounded-full px-3 py-1.5 text-xs font-bold transition", filter === f.id ? "bg-foreground text-background" : "bg-muted text-muted-foreground hover:text-foreground")}>{f.label} · {count}</button>;
          })}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead><tr className="text-left text-xs uppercase tracking-wider text-muted-foreground"><th className="py-2 pr-3">#</th><th className="py-2 pr-3">Code</th><th className="py-2 pr-3">Route</th><th className="w-44 py-2">Verdict</th></tr></thead>
            <tbody className="divide-y divide-border">
              {visible.map((r) => {
                const isError = !isValidCode(r.code);
                return (
                  <tr key={r.line} onClick={() => { if (!isError) setSelected(r.line); }} className={cn("transition", !isError && "cursor-pointer hover:bg-primary/5", selected === r.line && "bg-primary/10")}>
                    <td className="py-3 pr-3 text-muted-foreground">{r.line}</td>
                    <td className="py-3 pr-3">
                      {isError ? (
                        <input aria-label={`Fix code on line ${r.line}`} defaultValue={r.code} onClick={(e) => e.stopPropagation()}
                          onBlur={(e) => setRows(rows.map((x) => (x.line === r.line ? { ...x, code: e.target.value } : x)))}
                          className="w-36 rounded-xl border border-destructive/40 bg-destructive/5 px-2 py-1 font-mono text-foreground outline-hidden focus:border-primary" />
                      ) : <span className="font-mono font-semibold text-foreground">{r.code}</span>}
                    </td>
                    <td className="py-3 pr-3 font-semibold text-foreground">{r.route.join(" → ")}</td>
                    <td className="py-3 align-middle">{isError ? <span className="text-xs font-bold text-destructive">Invalid code — edit it</span> : <VerdictBadge status={explainScreening(r.route).status} />}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {visible.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">No lines match this filter.</p>}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Click a line to see why it got its verdict.</p>
      </GlassCard>
      {picked && (
        <div className="relative">
          <button type="button" aria-label="Close details" onClick={() => setSelected(null)} className="absolute right-3 top-3 z-10 grid size-8 place-items-center rounded-full bg-background/80 text-foreground"><X className="size-4" /></button>
          <ScreeningResult code={picked.code} route={picked.route} />
        </div>
      )}
    </div>
  );
}
