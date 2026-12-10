import { ChevronRight, ExternalLink } from "lucide-react";
import { hsLabels, hsSlug, type HsLocale, type HsProfile } from "@/lib/hs";
import { useDict } from "@/lib/i18n";
import { LLink } from "./llink";
import { Disclaimer, PrimaryCta } from "./ui";

const uniq = <T,>(a: T[]) => [...new Set(a)];

/** Self-contained factual answer under the H1 (AEO): what the code covers and what applies. */
export function hsCapsule(p: HsProfile, l: HsLocale): string {
  const t = hsLabels(l);
  const snap = p.freshness.sanctions_consolidated_to ?? "";
  const parts = [t.capsuleCovers(p.code, p.description)];
  if (p.restrictions.length) {
    parts.push(t.capsuleMeasuresApply({
      directions: uniq(p.restrictions.map((r) => (t.direction as Record<string, string>)[r.direction] ?? r.direction.replace(/_/g, " "))),
      regimes: uniq(p.restrictions.map((r) => r.regime)),
      annexes: uniq(p.restrictions.map((r) => r.annex).filter(Boolean)),
      measureCount: p.restrictions.length,
      snap,
    }));
  } else if (p.cbam || p.antidumping || p.dual_use?.controlled || p.chpl_tiers.length) {
    parts.push(t.capsuleNoDirectMeasures(snap));
  } else {
    return t.fallbackCapsule(p.code, p.description, snap);
  }
  parts.push(t.capsuleRouteQualifier);
  return parts.join(" ");
}

function RateTable({ title, rows, t }: { title: string; rows: { geo_name: string; measure_type_name: string; rates: string[] }[]; t: any }): React.JSX.Element | null {
  if (!rows.length) return null;
  return (
    <section className="mt-8">
      <h3 className="text-lg font-bold">{title}</h3>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted"><tr><th scope="col" className="px-4 py-2.5 text-left">{t.tariffColArea}</th><th scope="col" className="px-4 py-2.5 text-left">{t.tariffColMeasure}</th><th scope="col" className="px-4 py-2.5 text-left">{t.tariffColRate}</th></tr></thead>
          <tbody className="divide-y divide-border">
            {rows.map((r, i) => <tr key={i}><td className="px-4 py-2.5">{r.geo_name}</td><td className="px-4 py-2.5 text-muted-foreground">{r.measure_type_name}</td><td className="px-4 py-2.5 font-mono">{r.rates.join(", ") || "—"}</td></tr>)}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function HsProfileView({ p, l }: { p: HsProfile; l: HsLocale }): React.JSX.Element {
  const t = hsLabels(l);
  const d = useDict();
  const facts: [string, string][] = [];
  const wd = uniq(p.restrictions.map((r) => r.wind_down_until).filter(Boolean) as string[]);
  if (wd.length) facts.push([t.windDownLabel, `${t.windDownValuePrefix} ${wd.join(", ")}`]);
  if (p.thresholds[0]) facts.push([t.thresholdLabel, t.thresholdValue(p.thresholds[0].value_eur)]);
  if (p.chpl_tiers.length) facts.push([t.chplLabel, t.chplValue(p.chpl_tiers.join(", "))]);
  if (p.dual_use?.controlled) facts.push([t.dualUseLabel, t.dualUseValue(p.dual_use.tier)]);
  if (p.cbam) facts.push([t.cbamLabel, t.cbamValue]);
  if (p.antidumping) facts.push([t.adLabel, t.adValue]);
  const m = p.measures;
  return (
    <article className="mx-auto max-w-5xl px-6 py-14">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          <li><LLink to="/" className="hover:text-primary">{t.bcRoot}</LLink></li>
          <li aria-hidden><ChevronRight className="size-3.5" /></li>
          <li><LLink to="/hs" className="hover:text-primary">{t.bcCodes}</LLink></li>
          {p.breadcrumbs.map((b) => (
            <li key={b.code} className="flex items-center gap-1.5"><ChevronRight className="size-3.5" aria-hidden /><LLink to={`/hs/${b.code}-${hsSlug(b.description)}`} className="hover:text-primary">{b.code.replace(/0+$/, "")}</LLink></li>
          ))}
        </ol>
      </nav>
      <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl"><span className="font-mono text-primary">{p.code}</span>—{p.description}</h1>
      <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{hsCapsule(p, l)}</p>
      <p className="mt-3 text-xs text-muted-foreground">
        {t.dataUpdated}: <time dateTime={p.freshness.taric_updated_at ?? undefined}>{p.freshness.taric_updated_at?.slice(0, 10)}</time> · {t.sanctionsSnapshot}: <time>{p.freshness.sanctions_consolidated_to}</time>
      </p>
      {facts.length > 0 && (
        <section aria-labelledby="facts" className="glass-panel mt-10 rounded-3xl p-7">
          <h2 id="facts" className="text-2xl font-extrabold">{t.factsH}</h2>
          <dl className="mt-4 divide-y divide-border">{facts.map(([k, v]) => <div key={k} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr]"><dt className="font-bold">{k}</dt><dd className="text-muted-foreground">{v}</dd></div>)}</dl>
        </section>
      )}
      {p.restrictions.length > 0 && (
        <section aria-labelledby="measures" className="mt-12">
          <h2 id="measures" className="text-2xl font-extrabold">{t.measuresH}</h2>
          <p className="mt-2 text-muted-foreground">{t.measuresIntro(p.code)}</p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-muted"><tr>{[t.colType, t.colRegime, t.colAnnex, t.colDirection, t.colSource].map((h: string) => <th key={h} scope="col" className="px-4 py-2.5 text-left">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-border">
                {p.restrictions.map((r, i) => (
                  <tr key={i}>
                    <td className="px-4 py-2.5 font-semibold">{r.rule.includes("prohibition") ? t.ruleProhibition : t.ruleObligation}</td>
                    <td className="px-4 py-2.5">{r.regime}</td>
                    <td className="px-4 py-2.5">{r.annex ?? "—"}</td>
                    <td className="px-4 py-2.5">{(t.directionShort as Record<string, string>)[r.direction] ?? r.direction}</td>
                    <td className="px-4 py-2.5">{r.source_url ? <a href={r.source_url} rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline"><ExternalLink className="size-3.5" aria-hidden />{r.source_regulation}</a> : r.source_regulation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      <section aria-labelledby="tariff" className="mt-12">
        <h2 id="tariff" className="text-2xl font-extrabold">{t.tariffH}</h2>
        <p className="mt-2 text-muted-foreground">{t.tariffIntro(p.code)}</p>
        {m.third_country_duty && <p className="mt-4"><span className="font-bold">{t.tariffThirdCountry}: </span><span className="font-mono">{m.third_country_duty.rates.join(", ")}</span> <span className="text-sm text-muted-foreground">— {t.tariffThirdCountryNote}</span></p>}
        <RateTable title={t.tariffPreferences(m.preferences.length)} rows={m.preferences} t={t} />
        <RateTable title={t.tariffQuotas(m.quotas.length)} rows={m.quotas} t={t} />
        <RateTable title={t.tariffAd(m.antidumping.length)} rows={m.antidumping} t={t} />
        {m.documents.length > 0 && (
          <section className="mt-8">
            <h3 className="text-lg font-bold">{t.tariffDocs(m.documents.length)}</h3>
            <ul className="mt-3 space-y-1.5 text-sm">{m.documents.map((x) => <li key={x.code + x.name}><span className="font-mono font-bold">{x.code}</span> — <span className="text-muted-foreground">{x.name}</span></li>)}</ul>
          </section>
        )}
      </section>
      <section aria-labelledby="hs-cta" className="mt-14 rounded-[2rem] bg-accent p-8 text-center">
        <h2 id="hs-cta" className="text-2xl font-extrabold">{t.ctaH}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">{t.ctaP}</p>
        <div className="mt-6"><PrimaryCta>{t.ctaBtn}</PrimaryCta></div>
      </section>
      <Disclaimer text={d.disclaimers.D1} className="mt-10" />
    </article>
  );
}
