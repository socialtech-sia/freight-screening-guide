import { ArrowRight, ExternalLink, ScanLine, Zap } from "lucide-react";
import portImage from "@/assets/port-at-dawn.webp.asset.json";
import type { Verdict } from "@/content";
import { useDict } from "@/lib/i18n";
import { PrimaryCta, SecondaryCta, VerdictPill } from "../ui";

export function HomeHero(): React.JSX.Element {
  const d = useDict();
  const h = d.home.hero;
  const c = h.heroCase;
  const vc = d.common.verdictCard;
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
      <div>
        <p className="flex items-center gap-2 text-[15px] font-medium text-foreground/80"><Zap className="size-4 text-primary" aria-hidden />{h.kicker}</p>
        <h1 className="mt-5 text-4xl font-extrabold leading-[1.06] tracking-tight text-foreground sm:text-6xl">{h.h1}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{h.sub}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <PrimaryCta>{h.ctaPrimary}</PrimaryCta>
          <SecondaryCta href="#demo">{h.ctaSecondary}</SecondaryCta>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{h.ctaNote}</p>
        <p className="mt-6 text-sm font-semibold text-foreground/80">{h.trustLine}</p>
      </div>
      <div className="relative mx-auto w-full max-w-xl">
        <div className="absolute -inset-4 -z-10 rounded-full bg-accent blur-3xl" aria-hidden />
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-foreground shadow-[0_30px_80px_-35px_color-mix(in_oklab,var(--foreground)_60%,transparent)]">
          <img src={portImage.url} alt="Container ship, port cranes and a truck at an international cargo terminal" width="1800" height="1344" fetchPriority="high" className="h-[360px] w-full object-cover sm:h-[460px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/10 to-foreground/60" aria-hidden />
          <p className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-background/25 bg-foreground/35 px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-background backdrop-blur-xl">
            <ScanLine className="size-4 text-primary" aria-hidden />{vc.hs} {c.hsCode}
          </p>
        </div>
        {/* Live example verdict, glass card over the photo */}
        <aside aria-label={d.common.misc.example} className="glass-panel relative z-10 mx-auto -mt-24 w-[92%] rounded-3xl p-5 sm:w-[86%] lg:absolute lg:-bottom-16 lg:-left-10 lg:mt-0 lg:-rotate-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{vc.hs} {c.hsCode}</p>
              <p className="mt-0.5 font-bold text-foreground">{c.goods}</p>
            </div>
            <VerdictPill verdict={c.overall as Verdict} />
          </div>
          <ul className="mt-3 space-y-1.5">
            {c.legs.map((l) => (
              <li key={l.id} className="flex items-center justify-between rounded-xl bg-muted px-3 py-2 text-sm">
                <span className="font-semibold">{d.common.legRoles[l.role as "Import"] ?? l.role}: {l.from} <ArrowRight className="inline size-3.5" aria-label="to" /> {l.to}</span>
                <VerdictPill verdict={l.verdict as Verdict} />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground"><span className="font-bold text-foreground">{vc.reason}: </span>{c.reason}</p>
          <a href={c.sourceHref} rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
            <ExternalLink className="size-3.5" aria-hidden />{vc.source}: EUR-Lex
          </a>
        </aside>
      </div>
    </section>
  );
}
