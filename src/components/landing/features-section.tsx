import { ScanLine, MessageSquareText, Sheet, Users, FileText, Database, Bell, Cpu, Flag } from "lucide-react";
import { SectionHeading } from "./section-heading";

const FEATURES = [
  { Icon: ScanLine, title: "Code + route screening", text: "Per-leg verdict: export, transit, import, each checked on its own." },
  { Icon: MessageSquareText, title: "Smart Check from plain text", text: "Paste a client's email — the system pulls out the goods and the route." },
  { Icon: Sheet, title: "Screen a whole manifest", text: "Upload Excel or CSV as it is — every line checked, problems flagged." },
  { Icon: Users, title: "Check the parties", text: "Screen shipper, consignee and end-user against 13 denied-party lists." },
  { Icon: FileText, title: "A dated PDF you can defend", text: "Every check saved as a snapshot — proof of due diligence." },
  { Icon: Database, title: "Primary sources, daily", text: "EU TARIC and consolidated EUR-Lex texts — not second-hand aggregators." },
  { Icon: Bell, title: "Watchlist alerts", text: "Get an email when a measure or sanction on your codes changes." },
  { Icon: Cpu, title: "Dual-use by parameters", text: "A short questionnaire shows whether an item falls under a control entry." },
  { Icon: Flag, title: "UK sanctions on GB legs", text: "Routes through Great Britain screened under UK Russia and Belarus regimes." },
];

export function FeaturesSection(): React.JSX.Element {
  return (
    <section id="features" className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="What you can do" title="One tool for goods, route and parties" text="Not a code lookup. An answer to “can this deal go through?”, with the regulation attached." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-3xl border border-border bg-card p-7 transition-shadow hover:shadow-lg">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary"><f.Icon className="size-6" /></div>
              <h3 className="mt-5 text-lg font-extrabold text-foreground">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
