import { SectionHeading } from "./section-heading";

const ROLES = [
  { title: "Customs brokers", pain: "The liability is on the declaration you sign.", win: "A defensible verdict and a PDF for the file, in seconds." },
  { title: "Freight forwarders", pain: "You carry it, you pay the fine.", win: "Check the cargo before you accept it." },
  { title: "Compliance teams", pain: "Reading EUR-Lex by hand doesn't scale.", win: "Per-leg screening with sources and an audit trail." },
];

const ALTERNATIVES = [
  { title: "A tariff browser", text: "Shows measures — but no verdict, and no sanctions annexes." },
  { title: "A consultant", text: "€150–300 an hour and days of waiting. A screening takes five seconds." },
  { title: "A spreadsheet", text: "Goes stale the day the next sanctions package lands. Ours updates daily." },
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
        <h3 className="mt-24 text-center text-2xl font-extrabold text-foreground sm:text-4xl">Why not the tools you already use?</h3>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ALTERNATIVES.map((a) => (
            <div key={a.title} className="glass-panel rounded-3xl p-8">
              <h4 className="text-lg font-extrabold text-secondary-foreground">{a.title}</h4>
              <p className="mt-2 leading-relaxed text-muted-foreground">{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
