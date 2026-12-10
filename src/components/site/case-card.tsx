import { ArrowRight, ExternalLink, FileText } from "lucide-react";
import type { DemoCase, Verdict } from "@/content";
import { useDict } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { VerdictPill } from "./ui";

/** A real screening example: per-leg chain, overall verdict, reason and cited sources. */
export function CaseCard({ c, className, headingLevel = 3 }: { c: DemoCase; className?: string; headingLevel?: 2 | 3 }): React.JSX.Element {
  const d = useDict();
  const vc = d.common.verdictCard;
  const H = headingLevel === 2 ? "h2" : "h3";
  const wd = c.wind_down as unknown as string | null;
  return (
    <article className={cn("glass-panel flex flex-col rounded-3xl p-6 sm:p-7", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{c.codeLabel}</p>
          <H className="mt-1 text-lg font-bold leading-snug text-foreground">{c.title}</H>
        </div>
        <VerdictPill verdict={c.verdict as Verdict} />
      </div>
      <ol className="mt-5 space-y-2" aria-label="Route legs">
        {c.legs.map((l, i) => (
          <li key={i} className="flex items-center justify-between gap-3 rounded-2xl bg-muted px-4 py-2.5 text-sm">
            <span className="font-semibold text-foreground">
              {l.label}: <span className="font-mono">{l.from}</span> <ArrowRight className="inline size-3.5" aria-label="to" /> <span className="font-mono">{l.to}</span>
            </span>
            <VerdictPill verdict={l.verdict as Verdict} />
          </li>
        ))}
      </ol>
      <dl className="mt-5 space-y-3 text-sm">
        <div><dt className="font-bold text-foreground">{vc.reason}</dt><dd className="mt-1 leading-relaxed text-muted-foreground">{c.reason}</dd></div>
        {wd && <div><dt className="font-bold text-foreground">{vc.windDown}</dt><dd className="mt-1 text-muted-foreground">{wd}</dd></div>}
        <div>
          <dt className="font-bold text-foreground">{vc.source}</dt>
          <dd className="mt-1">
            <ul className="space-y-1">
              {(c.sources?.length ? c.sources : [{ href: c.source_url, label: c.source_regulation }]).map((s) => (
                <li key={s.href}>
                  <a href={s.href} rel="noopener noreferrer" className="inline-flex items-start gap-1.5 text-primary hover:underline">
                    <ExternalLink className="mt-0.5 size-3.5 shrink-0" aria-hidden />{s.label}
                  </a>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
      <p className="mt-auto flex items-center gap-1.5 pt-5 text-xs font-semibold text-muted-foreground"><FileText className="size-4" aria-hidden />{vc.pdfReport}</p>
    </article>
  );
}
