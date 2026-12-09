import { BadgeCheck, Fingerprint } from "lucide-react";
import { LogoSymbol } from "@/components/logo-symbol";
import { cn } from "@/lib/utils";
import { BlockIcon } from "./verdict-icons";

const LEGS = [
  { role: "Origin", country: "Germany", note: "No origin measures", ok: true },
  { role: "Transit", country: "Poland", note: "No measures apply", ok: true },
  { role: "Destination", country: "Kyrgyzstan", note: "Re-export risk, Annex XXIII", ok: false },
];

const BASIS = [
  { ref: "Reg. (EU) 833/2014, Art. 12g", title: "Anti-circumvention, high-risk third country" },
  { ref: "Reg. (EU) 2021/821, Annex I", title: "Dual-use item, export authorisation" },
];

interface ReportDocumentProps {
  className?: string;
}

/** A dated, audit-ready PDF report as it would look printed. */
export function ReportDocument({ className }: ReportDocumentProps): React.JSX.Element {
  return (
    <article className={cn("relative overflow-hidden rounded-xl bg-card text-foreground shadow-[0_40px_90px_-30px_color-mix(in_oklab,var(--foreground)_45%,transparent)] ring-1 ring-border", className)}>
      <div className="h-1.5 bg-linear-to-r from-primary via-primary/70 to-destructive" />
      <div className="p-6">
        <header className="flex items-start justify-between gap-4">
          <span className="flex items-center gap-2 text-xs font-black tracking-wide"><LogoSymbol size="xs" />CARGOSCREEN</span>
          <div className="text-right font-mono text-[10px] leading-tight text-muted-foreground">
            <p>Report CS-2481</p><p>17 Jul 2026 · 14:32 UTC</p><p>Page 1 of 3</p>
          </div>
        </header>

        <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">Export control screening report</p>
        <h3 className="mt-1 text-xl font-black leading-tight">CNC machining centre</h3>

        <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-lg bg-destructive/10 p-3 text-destructive ring-1 ring-destructive/20">
          <BlockIcon className="size-9" />
          <div className="min-w-0">
            <p className="text-base font-black uppercase leading-none">Do not ship</p>
            <p className="mt-1 text-[11px] font-semibold text-foreground/70">Prohibited at destination · Kyrgyzstan</p>
          </div>
        </div>

        <dl className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-lg bg-border text-[10px]">
          {[["Commodity", "8457 10 90"], ["Route", "DE → PL → KG"], ["Consignee", "Altyn Tech LLC"]].map(([k, v]) => (
            <div key={k} className="bg-surface p-2.5"><dt className="text-muted-foreground">{k}</dt><dd className="mt-0.5 truncate font-mono font-bold">{v}</dd></div>
          ))}
        </dl>

        <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Check by country</p>
        <ul className="mt-2 divide-y divide-border text-[11px]">
          {LEGS.map((l) => (
            <li key={l.role} className="grid grid-cols-[70px_minmax(0,1fr)_auto] items-center gap-2 py-1.5">
              <span className="font-bold">{l.role}</span>
              <span className="truncate text-muted-foreground">{l.country} · {l.note}</span>
              <span className={cn("size-2 rounded-full", l.ok ? "bg-success" : "bg-destructive")} />
            </li>
          ))}
        </ul>

        <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Legal basis</p>
        <ul className="mt-2 space-y-1.5">
          {BASIS.map((b) => (
            <li key={b.ref} className="border-l-2 border-primary pl-2.5 text-[11px]"><p className="font-bold">{b.ref}</p><p className="text-muted-foreground">{b.title}</p></li>
          ))}
        </ul>

        <footer className="mt-5 flex items-end justify-between gap-4 border-t border-dashed border-border pt-4">
          <div className="min-w-0 text-[9px] leading-relaxed text-muted-foreground">
            <p className="flex items-center gap-1 font-mono"><Fingerprint className="size-3 shrink-0" />SHA-256 9f2c…a71e</p>
            <p>Sources frozen as of screening date: TARIC, EUR-Lex</p>
          </div>
          <div className="grid size-16 shrink-0 -rotate-12 place-items-center rounded-full border-2 border-primary/60 text-center text-primary">
            <div><BadgeCheck className="mx-auto size-4" /><p className="text-[7px] font-black uppercase leading-tight">Verified<br />snapshot</p></div>
          </div>
        </footer>
      </div>
    </article>
  );
}
