import { SectionHeading } from "./section-heading";

const ROLES = [
  { title: "Customs brokers", pain: "The liability is on the declaration you sign.", win: "A defensible verdict and a PDF for the file, in seconds." },
  { title: "Freight forwarders", pain: "You carry it, you pay the fine.", win: "Check the cargo before you accept it." },
  { title: "Compliance teams", pain: "Reading EUR-Lex by hand doesn't scale.", win: "Per-leg screening with sources and an audit trail." },
];

export function AudienceSection(): React.JSX.Element {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute left-1/3 top-20 size-96 rounded-full bg-primary/10 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading title="Who uses CargoScreen every day?" text="Built for the people who sign customs declarations, book the trucks and answer the auditor." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {ROLES.map((r) => (
            <div key={r.title} className="glass-panel rounded-3xl p-8">
              <h3 className="text-xl font-extrabold text-foreground">{r.title}</h3>
              <p className="mt-4 text-sm"><span className="font-bold text-destructive">Pain: </span><span className="text-muted-foreground">{r.pain}</span></p>
              <p className="mt-2 text-sm"><span className="font-bold text-primary">Win: </span><span className="text-muted-foreground">{r.win}</span></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
