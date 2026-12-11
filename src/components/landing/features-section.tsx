import { Bell, Cpu, Database, FileText, Flag, MessageSquareText, ScanLine, Files, Users } from "lucide-react";
import { FeatureVisual, type FeatureVisualKind } from "./feature-visual";

const SPOTLIGHTS = [
  { kind: "manifest" as FeatureVisualKind, Icon: Files, title: "Batch screening. One upload.", text: "Upload Excel or CSV with all your commodity codes. Review every route and verdict together — not line by line." },
  { kind: "smart" as FeatureVisualKind, Icon: MessageSquareText, title: "Smart Check from plain text", text: "Paste a client's email — CargoScreen pulls out the goods, code and route." },
  { kind: "parties" as FeatureVisualKind, Icon: Users, title: "Check every party", text: "Screen shipper, consignee and end-user against 13 denied-party lists." },
  { kind: "report" as FeatureVisualKind, Icon: FileText, title: "A dated PDF you can defend", text: "Keep a snapshot of the verdict and the rules behind it — proof of due diligence." },
  { kind: "watchlist" as FeatureVisualKind, Icon: Bell, title: "Watchlist alerts", text: "Get an email when a measure or sanction on one of your codes changes." },
];

const FEATURES = [
  { Icon: ScanLine, title: "Code + route screening", text: "Export, transit and import — each leg checked on its own." },
  { Icon: Database, title: "Primary sources, daily", text: "EU TARIC and consolidated EUR-Lex texts, not second-hand aggregators." },
  { Icon: Cpu, title: "Dual-use by parameters", text: "A short questionnaire shows whether an item falls under a control entry." },
  { Icon: Flag, title: "UK sanctions on GB legs", text: "Routes through Great Britain screened under UK Russia and Belarus regimes." },
];

export function FeaturesSection(): React.JSX.Element {
  return (
    <section id="features" className="glass-dark relative overflow-hidden bg-foreground py-24">
      <div className="pointer-events-none absolute -left-32 top-32 size-96 rounded-full bg-primary/15 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-32 bottom-20 size-96 rounded-full bg-success/10 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">What you can do</p>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-background sm:text-5xl">Everything you need to clear cargo with confidence</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-background/60">Nine capabilities in one screening flow. An answer to “can this deal go through?”, with the regulation attached.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SPOTLIGHTS.map((feature, index) => (
            <article key={feature.title} className={index === 0 ? "glass-panel overflow-hidden rounded-[2rem] md:col-span-2 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-center" : "glass-panel overflow-hidden rounded-[2rem]"}>
              <div className="p-7 sm:p-8">
                <div className="flex size-11 items-center justify-center rounded-full bg-primary/15 text-primary"><feature.Icon className="size-5" /></div>
                <h3 className="mt-6 text-2xl font-extrabold text-background">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-background/55">{feature.text}</p>
              </div>
              <div className="px-4 pb-4 sm:px-6 sm:pb-6"><FeatureVisual kind={feature.kind} /></div>
            </article>
          ))}
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <article key={feature.title} className="glass-panel rounded-3xl p-6">
              <feature.Icon className="size-6 text-primary" />
              <h3 className="mt-5 text-base font-extrabold text-background">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-background/55">{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
