import { createFileRoute } from "@tanstack/react-router";
import { fmt } from "@/content/site";
import { toLocale, useDict } from "@/lib/i18n";
import { LegalShell, legalHead } from "@/components/site/legal-page";

export const Route = createFileRoute("/{-$locale}/legal/disclaimer")({
  head: ({ params }) => legalHead("disclaimer", toLocale(params.locale)),
  component: DisclaimerPage,
});

function DisclaimerPage(): React.JSX.Element {
  const x = useDict().legal.disclaimer;
  return (
    <LegalShell toc={x.sections.map((s) => ({ id: s.id, text: s.h }))}>
      <h1 className="legal-title">{x.h1}</h1>
      {x.sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
          <h2 id={`${s.id}-h`}>{s.h}</h2>
          <p>{fmt(s.p)}</p>
        </section>
      ))}
    </LegalShell>
  );
}
