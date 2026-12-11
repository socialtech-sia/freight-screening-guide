import { Check, ChevronDown, Clock3, FileCheck2, Minus, Scale } from "lucide-react";
import { LogoSymbol } from "@/components/logo-symbol";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { name: "Tariff portals", note: "Duty information" },
  { name: "Consultants", note: "€150–300 / hour" },
  { name: "Excel", note: "Manual upkeep" },
  { name: "CargoScreen", note: "One screening flow" },
];

const ROWS = [
  { capability: "Per-leg route verdict", values: ["Duty data only", "Manual review", "Manual lookup", "Every leg"] },
  { capability: "Sanctions + customs context", values: ["Tariffs alone", "On request", "Separate research", "One result"] },
  { capability: "Direct legal basis", values: ["Duty references", "In the advice", "No direct links", "Linked to source"] },
  { capability: "Dated audit proof", values: ["Not included", "No automatic trail", "Manual records", "Dated PDF"] },
  { capability: "Time to an answer", values: ["More research", "Days of waiting", "Hours of upkeep", "Seconds"] },
];

const OUTCOMES = [
  { Icon: Clock3, title: "Seconds, not days", text: "A shipment answer while the deal is still moving." },
  { Icon: Scale, title: "The rule behind the answer", text: "Open the legal basis instead of trusting a black box." },
  { Icon: FileCheck2, title: "Proof you can keep", text: "A dated snapshot for the shipment’s compliance file." },
];

interface ComparisonCellProps {
  value: string;
  isCargoScreen?: boolean;
}

function ComparisonCell({ value, isCargoScreen = false }: ComparisonCellProps): React.JSX.Element {
  return (
    <span className={cn("flex items-center gap-2 text-xs leading-5", isCargoScreen ? "font-bold text-foreground" : "text-muted-foreground")}>
      <span className={cn("grid size-5 shrink-0 place-items-center rounded-full", isCargoScreen ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
        {isCargoScreen ? <Check className="size-3" /> : <Minus className="size-3" />}
      </span>{value}
    </span>
  );
}

export function ComparisonSection(): React.JSX.Element {
  return (
    <section id="comparison" className="relative bg-surface py-24">
      <div className="pointer-events-none absolute left-0 top-28 size-96 rounded-full bg-primary/8 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Compare the workflow" title="Why not the tools you already use?" text="A code, a duty rate or a spreadsheet alone cannot answer whether this shipment can move." />

        <div className="glass-panel mt-14 overflow-hidden rounded-[2rem]">
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[920px] border-collapse text-left" aria-label="Comparison of tariff portals, consultants, Excel and CargoScreen">
              <thead>
                <tr>
                  <th className="w-[24%] p-6 align-bottom"><span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">What the shipment needs</span></th>
                  {OPTIONS.map((option) => (
                    <th key={option.name} className={cn("w-[19%] p-6 align-bottom", option.name === "CargoScreen" && "bg-primary/8")}>
                      {option.name === "CargoScreen" ? <span className="mb-3 flex items-center gap-2"><LogoSymbol size="sm" /><span className="rounded-full bg-primary px-2.5 py-1 text-[8px] font-bold uppercase tracking-wider text-primary-foreground">Complete picture</span></span> : null}
                      <p className="text-base font-extrabold text-foreground">{option.name}</p><p className="mt-1 text-[10px] font-medium text-muted-foreground">{option.note}</p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.capability} className="border-t border-border">
                    <th className="p-6 text-sm font-bold text-foreground">{row.capability}</th>
                    {row.values.map((value, index) => <td key={`${row.capability}-${OPTIONS[index]?.name}`} className={cn("p-6", index === 3 && "bg-primary/8")}><ComparisonCell value={value} isCargoScreen={index === 3} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="divide-y divide-border md:hidden">
            {[3, 0, 1, 2].map((optionIndex) => {
              const option = OPTIONS[optionIndex];
              if (!option) return null;
              const isCargoScreen = optionIndex === 3;
              return (
                <details key={option.name} className="group px-5 py-4" open={isCargoScreen}>
                  <summary className="flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
                    {isCargoScreen && <LogoSymbol size="sm" />}
                    <span><span className="block text-sm font-extrabold text-foreground">{option.name}</span><span className="mt-0.5 block text-[10px] text-muted-foreground">{option.note}</span></span>
                    <ChevronDown className="ml-auto size-4 shrink-0 text-primary transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="mt-5 space-y-4 border-t border-border pt-4">
                    {ROWS.map((row) => (
                      <div key={row.capability} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-3">
                        <p className="text-[11px] font-bold leading-5 text-foreground">{row.capability}</p>
                        <ComparisonCell value={row.values[optionIndex] ?? ""} isCargoScreen={isCargoScreen} />
                      </div>
                    ))}
                  </div>
                </details>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid overflow-hidden rounded-[2rem] border border-border bg-foreground text-background md:grid-cols-3">
          {OUTCOMES.map((outcome, index) => (
            <div key={outcome.title} className={cn("relative flex gap-4 p-6 sm:p-7", index > 0 && "border-t border-background/10 md:border-l md:border-t-0")}>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/15 text-primary"><outcome.Icon className="size-5" /></span>
              <div><h3 className="text-sm font-extrabold">{outcome.title}</h3><p className="mt-2 text-xs leading-6 text-background/50">{outcome.text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
