import { ArrowDown, Check, FileCheck2, FileText, Scale, Ship, Stamp, Truck, UserCheck, type LucideIcon } from "lucide-react";
import { SectionHeading } from "./section-heading";

type RoleKind = "broker" | "forwarder" | "compliance";

interface Role {
  kind: RoleKind;
  Icon: LucideIcon;
  title: string;
  pain: string;
  win: string;
}

const ROLES: Role[] = [
  { kind: "broker", Icon: Stamp, title: "Customs brokers", pain: "The liability is on the declaration you sign.", win: "A defensible verdict and a PDF for the file, in seconds." },
  { kind: "forwarder", Icon: Truck, title: "Freight forwarders", pain: "You carry it, you pay the fine.", win: "Check the cargo before you accept it." },
  { kind: "compliance", Icon: UserCheck, title: "Compliance teams", pain: "Reading EUR-Lex by hand doesn't scale.", win: "Per-leg screening with sources and an audit trail." },
];

function BrokerPreview(): React.JSX.Element {
  return (
    <>
      <div className="flex items-center justify-between text-[9px] text-background/45"><span>DECLARATION FILE</span><span>CS-2485</span></div>
      <div className="mt-4 rounded-xl border border-background/10 bg-background/5 p-3">
        <div className="flex items-center gap-2"><FileText className="size-4 text-primary" /><span className="text-xs font-bold">Export declaration</span><FileCheck2 className="ml-auto size-4 text-primary" /></div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-[9px]"><p className="rounded-lg bg-background/5 p-2 text-background/45">Code<span className="mt-1 block font-mono font-bold text-background">8457100000</span></p><p className="rounded-lg bg-background/5 p-2 text-background/45">Evidence<span className="mt-1 block font-bold text-background">Report attached</span></p></div>
      </div>
      <p className="mt-3 flex items-center gap-2 text-[10px] font-bold text-primary"><Check className="size-3.5" />Audit file ready</p>
    </>
  );
}

function ForwarderPreview(): React.JSX.Element {
  return (
    <>
      <div className="flex items-center justify-between text-[9px] text-background/45"><span>SHIPMENT ROUTE</span><span>BEFORE BOOKING</span></div>
      <div className="mt-6 flex items-center">
        {["DE", "PL", "KG"].map((country, index) => (
          <div key={country} className={index < 2 ? "flex flex-1 items-center" : "flex items-center"}>
            <span className="grid size-9 place-items-center rounded-full border border-primary/40 bg-primary/10 font-mono text-[10px] font-bold text-primary">{country}</span>
            {index < 2 && <span className="h-px flex-1 bg-primary/35" />}
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-between text-[8px] uppercase tracking-wider text-background/40"><span>Origin</span><span>Transit</span><span>Destination</span></div>
      <div className="mt-5 flex items-center gap-2 rounded-xl bg-primary/10 p-3 text-[10px] font-bold text-primary"><Ship className="size-4" />Every leg checked before acceptance</div>
    </>
  );
}

function CompliancePreview(): React.JSX.Element {
  return (
    <>
      <div className="flex items-center justify-between text-[9px] text-background/45"><span>LEGAL BASIS</span><span>2 SOURCES LINKED</span></div>
      <div className="mt-4 space-y-2">
        {["Reg. (EU) 833/2014 · Art. 12g", "Reg. (EU) 765/2006"].map((source) => (
          <div key={source} className="flex items-center gap-2 rounded-xl border border-background/10 bg-background/5 p-3"><Scale className="size-4 shrink-0 text-primary" /><span className="truncate font-mono text-[9px] font-bold">{source}</span><Check className="ml-auto size-3.5 shrink-0 text-primary" /></div>
        ))}
      </div>
      <p className="mt-3 text-[10px] text-background/45">Verdict, source and screening date in one trail.</p>
    </>
  );
}

function RolePreview({ kind }: { kind: RoleKind }): React.JSX.Element {
  return (
    <div className="relative h-56 overflow-hidden rounded-2xl bg-foreground p-5 text-background">
      <div className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full bg-primary/15 blur-3xl" aria-hidden />
      <div className="relative">{kind === "broker" ? <BrokerPreview /> : kind === "forwarder" ? <ForwarderPreview /> : <CompliancePreview />}</div>
    </div>
  );
}

export function AudienceSection(): React.JSX.Element {
  return (
    <section id="audience" className="relative py-24">
      <div className="pointer-events-none absolute left-1/2 top-20 size-96 -translate-x-1/2 rounded-full bg-primary/8 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Built around your workflow" title="Who uses CargoScreen every day?" text="Built for the people who sign customs declarations, book the trucks and answer the auditor." />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {ROLES.map((role, index) => (
            <article key={role.title} className="glass-panel rounded-[2rem] p-4 sm:p-5">
              <RolePreview kind={role.kind} />
              <div className="px-2 pb-3 pt-6">
                <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-primary/10 text-primary"><role.Icon className="size-4" /></span><div><p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">0{index + 1} / Your workflow</p><h3 className="mt-0.5 text-lg font-extrabold text-foreground">{role.title}</h3></div></div>
                <p className="mt-5 min-h-12 text-sm leading-6 text-muted-foreground">{role.pain}</p>
                <div className="my-4 flex items-center gap-3"><span className="h-px flex-1 bg-border" /><ArrowDown className="size-4 text-primary" /><span className="h-px flex-1 bg-border" /></div>
                <p className="text-sm leading-6"><span className="font-bold text-foreground">With CargoScreen: </span><span className="text-muted-foreground">{role.win}</span></p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
