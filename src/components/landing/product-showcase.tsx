import { FileCheck2, Files, ListChecks, Sparkles, type LucideIcon } from "lucide-react";
import batchScreenshot from "@/assets/portal-batch-shield-verdicts.webp.asset.json";
import smartScreenshot from "@/assets/portal-smart-shield-verdicts.webp.asset.json";
import { SectionHeading } from "./section-heading";
import { ScreeningShowcase } from "./screening-showcase";
import { cn } from "@/lib/utils";

interface ShowcaseRowProps {
  name: string;
  title: string;
  text: string;
  Icon: LucideIcon;
  image: string;
  alt: string;
  points: { title: string; text: string }[];
  note: string;
  isReversed?: boolean;
}

function ShowcaseRow({ name, title, text, Icon, image, alt, points, note, isReversed = false }: ShowcaseRowProps): React.JSX.Element {
  return (
    <article className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
      <div className={cn("relative min-w-0", isReversed && "lg:order-2")}>
        <div aria-hidden className="pointer-events-none absolute inset-8 rounded-full bg-primary/15 blur-3xl" />
        <div className="glass-panel relative overflow-hidden rounded-2xl border border-background/80 shadow-xl shadow-foreground/5">
          <div className="flex items-center gap-1.5 border-b border-border/60 bg-background/55 px-4 py-3">
            <span className="size-2 rounded-full bg-destructive/50" /><span className="size-2 rounded-full bg-warning/60" /><span className="size-2 rounded-full bg-success/50" />
            <span className="ml-3 text-[10px] font-semibold text-muted-foreground">CargoScreen / {name}</span>
            <span className="ml-auto text-[9px] text-muted-foreground">Demo</span>
          </div>
          <img src={image} alt={alt} width={1728} height={1200} loading="lazy" className="block aspect-[36/25] w-full" />
        </div>
        <div className="glass-panel relative mx-3 -mt-3 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg shadow-foreground/5 sm:mx-6">
          <FileCheck2 className="size-5 shrink-0 text-primary" />
          <p className="text-xs leading-relaxed text-muted-foreground">{note}</p>
        </div>
      </div>
      <div className={cn("min-w-0", isReversed && "lg:order-1")}>
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary"><Icon className="size-4" />{name}</p>
        <h3 className="mt-4 text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl">{title}</h3>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{text}</p>
        <ol className="mt-6 space-y-5">
          {points.map((point, index) => (
            <li key={point.title} className="flex gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full border border-primary/20 bg-primary/8 text-xs font-bold text-primary">{index + 1}</span>
              <div><p className="text-sm font-bold text-foreground">{point.title}</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">{point.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}

export function ProductShowcase(): React.JSX.Element {
  return (
    <section id="product" className="overflow-hidden bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Inside CargoScreen"
          title="See the risk. Open the source. Keep the proof."
          text="A screening and its dated report stay together — from the first code lookup to the final compliance file."
        />
        <ScreeningShowcase />
        <div className="mx-auto mt-20 max-w-6xl space-y-20 lg:mt-28 lg:space-y-28">
          <ShowcaseRow name="Batch screening" Icon={Files} title="One manifest. Every code. A clear overview."
            text="Keep all your commodity codes and routes in one place. Review the whole shipment together instead of repeating the same check line by line."
            image={batchScreenshot.url} alt="Real CargoScreen Batch screening screen with seven commodity codes, routes, verdict filters and an editable invalid code"
            points={[
              { title: "Start with your shipment file", text: "Organise codes, origin, transit and destination in a manifest. The demo shows the CSV / XLSX workflow with a sample file." },
              { title: "Review all results together", text: "See a verdict beside each code. Filter by Prohibited, Clarify, Permitted or Needs fixing to focus on the lines that matter." },
              { title: "Resolve the exceptions", text: "Correct an invalid code inline. Open a result to see the country checks, applicable rules and recommended next actions." },
            ]}
            note="7 lines · 3 prohibited · 1 to clarify · 2 permitted · 1 code to fix" />
          <ShowcaseRow name="Smart check" Icon={Sparkles} title="From a client email to a shipment decision." isReversed
            text="Start with the message you already have. Review the proposed shipment details, make corrections and see the result alongside the original request."
            image={smartScreenshot.url} alt="Real CargoScreen Smart check screen with highlighted email, editable commodity code and route, and a Do not ship result"
            points={[
              { title: "Paste the client’s message", text: "The sample email highlights the product and locations that make up the shipment." },
              { title: "Confirm the details", text: "Review and edit the commodity code, origin, transit and destination before screening. You stay in control of the final input." },
              { title: "Understand the verdict", text: "See the result for each country, the regulation behind the warning and what to do next — without losing the context of the email." },
            ]}
            note="8457100000 · DE → PL → KG · country checks and legal basis together" />
        </div>
        <p className="mt-10 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
          <ListChecks className="size-4 shrink-0" />Actual screens from the UI concept. Shipment data and verdicts are illustrative.
        </p>
      </div>
    </section>
  );
}
