import { Bookmark, ChevronRight } from "lucide-react";
import { BlockIcon, ReviewIcon } from "@/components/verdict-icons";
import { GlassCard } from "./glass-card";

const RESTRICTIONS = [
  { text: "Export to third countries (listed)", kind: "prohibition" },
  { text: "Export to RU, BY — Reg. (EU) 833/2014 Annex XXIII", kind: "prohibition" },
  { text: "Export outside EU — dual-use authorisation", kind: "condition" },
];

interface CodeProfileProps {
  code: string;
}

export function CodeProfile({ code }: CodeProfileProps): React.JSX.Element {
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="space-y-4">
        <GlassCard>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3"><h2 className="font-mono text-3xl font-black text-foreground">{code}</h2><button type="button" aria-label="Add to watchlist" className="grid size-9 place-items-center rounded-xl border border-border text-primary"><Bookmark className="size-4" /></button></div>
            <div className="text-right text-xs text-muted-foreground"><p>TARIC data: 8 Dec 2026</p><p>EU sanctions: 15 Oct 2026</p></div>
          </div>
          <p className="mt-3 text-foreground">Electromagnets of a kind used solely or principally for magnetic resonance imaging apparatus</p>
          <p className="mt-3 flex flex-wrap items-center gap-1 text-xs uppercase text-muted-foreground">Electrical machinery<ChevronRight className="size-3" />Electromagnets<ChevronRight className="size-3" />Other, including parts</p>
        </GlassCard>
        <GlassCard title="Restrictions">
          <ul className="space-y-2">
            {RESTRICTIONS.map((r) => (
              <li key={r.text} className={r.kind === "prohibition" ? "flex items-center gap-3 rounded-2xl border border-destructive/20 bg-destructive/8 px-4 py-3 text-sm font-semibold text-destructive" : "flex items-center gap-3 rounded-2xl border border-warning/40 bg-warning/10 px-4 py-3 text-sm font-semibold text-foreground"}>
                {r.kind === "prohibition" ? <BlockIcon className="size-6 shrink-0" /> : <ReviewIcon className="size-6 shrink-0 text-warning" />}{r.text}
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
      <div className="space-y-4">
        <div className="glass-panel glass-ink rounded-3xl p-6 text-background">
          <p className="text-xs font-bold uppercase tracking-widest text-background/55">Summary</p>
          <p className="mt-3 text-sm leading-relaxed text-background/85">Export from the EU is dual-use controlled (taric_478) — a Regulation 2021/821 authorisation is required. Third-country duty rate is <b className="text-primary">0.0%</b>. A ship / do-not-ship verdict depends on route, counterparties and end use.</p>
        </div>
        <GlassCard title="Facts on this code">
          <p className="flex items-center gap-2 font-bold text-foreground"><ReviewIcon className="size-6 text-warning" />Dual-use control</p>
          <p className="mt-1 text-sm text-muted-foreground">Export authorisation may be required (Reg. (EU) 2021/821). Verify the item against the control list before shipping.</p>
          <button type="button" className="mt-4 rounded-full border border-border bg-background/70 px-4 py-2 text-sm font-bold text-foreground">Check by characteristics</button>
        </GlassCard>
      </div>
    </div>
  );
}
