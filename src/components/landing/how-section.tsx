import { ArrowRight, Check, FileCheck2, Fingerprint, Route, Search, ShieldCheck } from "lucide-react";
import { LogoSymbol } from "@/components/logo-symbol";
import { ClearIcon, BlockIcon, ReviewIcon } from "@/components/verdict-icons";
import { VerdictBadge } from "@/components/portal/verdict-badge";
import { codeDescription, explainScreening } from "@/lib/screening-engine";
import { SectionHeading } from "./section-heading";

const DEMO_CODE = "8457100000";
const DEMO_RESULT = explainScreening(["DE", "PL", "KG"]);
const LEG_ICONS = { cleared: ClearIcon, review: ReviewIcon, blocked: BlockIcon };
const STEPS = [
  { Icon: Search, title: "Enter code and route", text: "Start with an EU TARIC / CN code or a product description. Add the origin, transit countries and destination." },
  { Icon: Route, title: "Get a per-leg verdict", text: "Export, every transit leg and import — checked separately. See which country triggers a rule, and why." },
  { Icon: FileCheck2, title: "Keep the proof", text: "The verdict, source regulation and screening date stay together in a PDF snapshot for your shipment file." },
];
const STATS = [
  { value: "66,565", label: "Commodity codes", note: "Code intelligence" },
  { value: "785,867", label: "Customs measures tracked", note: "Country-level context" },
  { value: "13", label: "Denied-party lists", note: "Party screening" },
  { value: "Daily", label: "TARIC updates", note: "Primary-source data" },
];

function CodePreview(): React.JSX.Element {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-background/12 bg-background/5 p-4">
        <p className="text-[9px] font-bold uppercase tracking-wider text-background/50">Commodity code · EU TARIC</p>
        <p className="mt-2 font-mono text-xl font-bold tracking-wider text-background">8457 <span className="text-primary">10</span> 0000</p>
        <p className="mt-1 text-[10px] leading-5 text-background/60">{codeDescription(DEMO_CODE)}</p>
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
        {DEMO_RESULT.legs.map((leg, index) => (
          <div key={leg.country} className="contents">
            {index > 0 && <ArrowRight className="size-3 text-background/35" />}
            <div className="rounded-lg border border-background/10 bg-background/5 px-2 py-2.5 text-center">
              <p className="font-mono text-sm font-bold text-background">{leg.country}</p>
              <p className="mt-1 text-[8px] capitalize text-background/50">{leg.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VerdictPreview(): React.JSX.Element {
  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] text-background/60">{DEMO_CODE}</span>
        <VerdictBadge status={DEMO_RESULT.status} />
      </div>
      <div className="mt-3 divide-y divide-background/10">
        {DEMO_RESULT.legs.map((leg) => {
          const Icon = LEG_ICONS[leg.status];
          return (
            <div key={leg.country} className="flex items-center gap-3 py-2.5">
              <Icon className="size-5 shrink-0 text-background/80" />
              <span className="font-mono text-xs font-bold text-background">{leg.country}</span>
              <span className="text-[10px] capitalize text-background/50">{leg.role}</span>
              <span className="ml-auto text-[9px] text-background/70">{leg.status === "blocked" ? "Re-export risk" : "No measures"}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-2 border-t border-background/10 pt-3 text-[9px] leading-4 text-background/55">{DEMO_RESULT.rules[0]?.reference}</p>
    </div>
  );
}

function ProofPreview(): React.JSX.Element {
  return (
    <div className="relative mx-auto max-w-[250px]">
      <div aria-hidden className="absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-3 rounded-xl border border-background/15 bg-background/5" />
      <div className="relative -rotate-2 rounded-xl border border-background/20 bg-background/10 p-4 backdrop-blur-xl">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[9px] font-extrabold text-background"><LogoSymbol size="xs" tone="onDark" />CARGOSCREEN</span>
          <span className="text-[8px] text-background/50">PDF / 01</span>
        </div>
        <p className="mt-4 text-[9px] uppercase tracking-wider text-background/50">Screening snapshot</p>
        <p className="mt-1 font-mono text-sm font-bold text-background">CS-2481 / {DEMO_CODE}</p>
        <div className="mt-3 space-y-2 border-y border-background/10 py-3">
          {["Verdict + country checks", "Linked source regulation", "17 Jul 2026 · 14:32 UTC"].map((item) => <p key={item} className="flex items-center gap-2 text-[9px] text-background/70"><Check className="size-3 text-primary" />{item}</p>)}
        </div>
        <div className="mt-3 flex items-center justify-between text-background/60">
          <span className="flex items-center gap-1 font-mono text-[8px]"><Fingerprint className="size-3" />Dated record</span>
          <ShieldCheck className="size-5 text-primary" />
        </div>
      </div>
    </div>
  );
}

const PREVIEWS = [CodePreview, VerdictPreview, ProofPreview];

export function HowSection(): React.JSX.Element {
  return (
    <section id="how" className="relative py-24">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-48 h-80 w-full max-w-3xl -translate-x-1/2 rounded-full bg-primary/8 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="How it works" title="Three steps, five seconds" text="A defensible record on the day of shipment." />
        <div className="relative mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => {
            const Preview = PREVIEWS[index];
            return (
              <article key={step.title} className="glass-panel relative flex min-w-0 flex-col overflow-hidden rounded-[2rem]">
                <div className="flex items-center gap-3 px-6 pb-4 pt-6">
                  <span className="grid size-9 place-items-center rounded-full bg-primary/10 text-primary"><step.Icon className="size-4" /></span>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Step 0{index + 1}</p>
                  <span className="ml-auto font-mono text-[10px] text-muted-foreground/60">0{index + 1} / 03</span>
                </div>
                <div className="mx-4 rounded-2xl border border-background/10 bg-foreground px-4 pb-5 pt-3 shadow-lg shadow-foreground/10">
                  <div className="mb-4 flex items-center justify-between border-b border-background/10 pb-3">
                    <span className="text-[8px] font-semibold uppercase tracking-wider text-background/45">{["Shipment input", "Country checks", "Audit file"][index]}</span>
                    <span className="rounded-full border border-background/10 px-2 py-0.5 text-[8px] text-background/50">Demo</span>
                  </div>
                  <div className="flex min-h-56 flex-col justify-center">{Preview && <Preview />}</div>
                </div>
                <div className="flex-1 px-6 pb-7 pt-6">
                  <h3 className="text-xl font-extrabold tracking-tight text-foreground">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.text}</p>
                </div>
                {index < 2 && <div aria-hidden className="hidden md:block"><ArrowRight className="absolute right-4 top-6 size-4 text-primary/50" /></div>}
              </article>
            );
          })}
        </div>
        <div className="glass-dark mt-8 overflow-hidden rounded-[2rem] bg-foreground">
          <div className="flex flex-wrap items-center gap-3 border-b border-background/10 px-6 py-4 sm:px-8">
            <LogoSymbol size="xs" tone="onDark" /><p className="text-xs font-bold text-background">The data behind every check</p>
            <span className="ml-auto flex items-center gap-2 text-[9px] font-bold uppercase tracking-wider text-background/50"><span className="size-1.5 rounded-full bg-primary" />Primary sources</span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="border-b border-r border-background/10 p-5 sm:p-8">
                <p className="text-[8px] font-semibold uppercase tracking-wider text-primary sm:text-[9px]">{stat.note}</p>
                <p className="mt-3 text-2xl font-extrabold tracking-tight text-background sm:text-3xl">{stat.value}</p>
                <p className="mt-2 text-[11px] leading-5 text-background/55">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
