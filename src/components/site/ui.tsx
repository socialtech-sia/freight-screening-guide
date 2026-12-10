import type { ReactNode } from "react";
import { ArrowRight, UserRound } from "lucide-react";
import brokerImage from "@/assets/broker-at-terminal.webp.asset.json";
import { BlockIcon, ClearIcon, ReviewIcon } from "@/components/verdict-icons";
import type { Verdict } from "@/content";
import { SITE } from "@/content/site";
import { useDict } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LLink } from "./llink";

export function Section({ id, className, children, tone }: { id?: string; className?: string; children: ReactNode; tone?: "surface" | undefined }): React.JSX.Element {
  return (
    <section id={id} className={cn("scroll-mt-24", tone === "surface" && "bg-surface", className)}>
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">{children}</div>
    </section>
  );
}

export function Heading({ eyebrow, title, lead, align = "center", id }: { eyebrow?: string; title: string; lead?: string; align?: "center" | "left"; id?: string }): React.JSX.Element {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>}
      <h2 id={id} className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">{title}</h2>
      {lead && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{lead}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, sub, children }: { eyebrow?: string; title: string; sub?: string; children?: ReactNode }): React.JSX.Element {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-40 left-1/2 -z-10 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-accent blur-3xl" aria-hidden />
      <div className="mx-auto max-w-4xl px-6 pb-12 pt-20 text-center sm:pt-28">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>}
        <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-6xl">{title}</h1>
        {sub && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{sub}</p>}
        {children && <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function PrimaryCta({ href = SITE.signupUrl, children }: { href?: string; children: ReactNode }): React.JSX.Element {
  return (
    <LLink to={href} className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-bold text-primary-foreground hover:bg-primary/90">
      <UserRound className="size-5" aria-hidden />{children}
    </LLink>
  );
}

export function SecondaryCta({ href, children }: { href: string; children: ReactNode }): React.JSX.Element {
  return <LLink to={href} className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-4 text-base font-bold text-foreground hover:border-primary">{children}</LLink>;
}

export function TextLink({ to, children }: { to: string; children: ReactNode }): React.JSX.Element {
  return <LLink to={to} className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline">{children}<ArrowRight className="size-4" aria-hidden /></LLink>;
}

/** Closing green band (v2 footer CTA style) — each page passes its own final CTA copy. */
export function CtaBand({ title, sub, primary, secondary, secondaryHref = "/contact" }: { title: string; sub?: string; primary: string; secondary?: string; secondaryHref?: string }): React.JSX.Element {
  return (
    <section aria-labelledby="final-cta" className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid overflow-hidden rounded-[2.5rem] bg-primary lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col items-start justify-center px-8 py-14 sm:px-14 sm:py-16">
          <h2 id="final-cta" className="text-3xl font-extrabold text-primary-foreground sm:text-5xl">{title}</h2>
          {sub && <p className="mt-4 max-w-xl text-lg text-primary-foreground/85">{sub}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <LLink to={SITE.signupUrl} className="inline-flex items-center gap-2 rounded-full bg-background px-7 py-4 font-bold text-foreground hover:scale-105 motion-reduce:hover:scale-100">
              <UserRound className="size-5 text-primary" aria-hidden />{primary}
            </LLink>
            {secondary && <LLink to={secondaryHref} className="inline-flex items-center rounded-full border border-primary-foreground/40 px-7 py-4 font-bold text-primary-foreground hover:bg-primary-foreground/10">{secondary}</LLink>}
          </div>
        </div>
        <div className="relative min-h-64 lg:min-h-[400px]">
          <img src={brokerImage.url} alt="" width="1500" height="1120" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent" aria-hidden />
        </div>
      </div>
    </section>
  );
}

export function FaqList({ items }: { items: { id?: string; q: string; a: string; withD1?: boolean }[] }): React.JSX.Element {
  const d = useDict();
  return (
    <div className="mx-auto mt-12 max-w-3xl divide-y divide-border rounded-3xl border border-border">
      {items.map((i) => (
        <details key={i.id ?? i.q} id={i.id} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden" open>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
            <h3 className="text-lg font-bold text-foreground">{i.q}</h3>
            <span className="mt-1 text-primary transition-transform group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <p className="mt-3 leading-relaxed text-muted-foreground">{i.a}</p>
          {i.withD1 && <p role="note" className="mt-3 rounded-2xl bg-muted p-3 text-sm text-muted-foreground">{d.disclaimers.D1}</p>}
        </details>
      ))}
    </div>
  );
}

export function Disclaimer({ text, className }: { text: string; className?: string }): React.JSX.Element {
  return <p role="note" className={cn("rounded-2xl border border-border bg-muted px-4 py-3 text-sm leading-relaxed text-muted-foreground", className)}>{text}</p>;
}

const VERDICT: Record<Verdict, { cls: string; Icon: typeof ClearIcon }> = {
  green: { cls: "bg-verdict-positive/15 text-verdict-positive border-verdict-positive/35", Icon: ClearIcon },
  amber: { cls: "bg-verdict-caution/25 text-verdict-caution-foreground border-verdict-caution/50", Icon: ReviewIcon },
  red: { cls: "bg-verdict-negative/12 text-verdict-negative border-verdict-negative/35", Icon: BlockIcon },
};

export function VerdictPill({ verdict, className }: { verdict: Verdict; className?: string }): React.JSX.Element {
  const d = useDict();
  const v = VERDICT[verdict];
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-bold", v.cls, className)}>
      <v.Icon className="size-4 shrink-0" aria-hidden />{d.common.verdicts[verdict]}
    </span>
  );
}

export function NumberedSteps({ steps }: { steps: { t: string; d: string }[] }): React.JSX.Element {
  return (
    <ol className="mt-14 grid gap-6 md:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.t} className="glass-panel rounded-3xl p-7">
          <span className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-primary-foreground" aria-hidden>{i + 1}</span>
          <h3 className="mt-5 text-xl font-bold text-foreground">{s.t}</h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}
