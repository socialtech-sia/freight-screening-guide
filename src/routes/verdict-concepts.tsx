import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { CONCEPT_CASES, type ConceptCase } from "@/components/landing/verdict-concepts/concept-data";
import { DarkGlassCard, NeutralGlassCard, ReportSlipCard } from "@/components/landing/verdict-concepts/concepts-a";
import { ShieldHeroCard, TimelineCard } from "@/components/landing/verdict-concepts/concepts-b";
import { ColourGlassCard, GlassBackdrop, ShieldGlassCard } from "@/components/landing/verdict-concepts/concepts-c";
import { cn } from "@/lib/utils";

const TITLE = "Verdict card concepts — CargoScreen";

export const Route = createFileRoute("/verdict-concepts")({
  head: () => ({ meta: [
    { title: TITLE },
    { name: "description", content: "Seven design directions for CargoScreen verdict cards." },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: "Seven design directions for CargoScreen verdict cards." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: VerdictConcepts,
});

const CONCEPTS: { n: string; name: string; text: string; Card: (p: { c: ConceptCase }) => React.JSX.Element; isDark?: boolean; isGlass?: boolean }[] = [
  { n: "01", name: "Neutral glass", text: "One calm glass card; colour lives only in the shield and the badge used across the portal.", Card: NeutralGlassCard },
  { n: "02", name: "Graphite glass", text: "Dark cards matching the Global route screening block, with a soft coloured glow.", Card: DarkGlassCard, isDark: true },
  { n: "03", name: "Report slip", text: "A printed screening record with a stamped verdict — ties directly to the PDF report.", Card: ReportSlipCard },
  { n: "04", name: "Route timeline", text: "Shows each leg of the route, then the verdict — explains why, not just what.", Card: TimelineCard },
  { n: "05", name: "Shield first", text: "A large shield and verdict at the centre; fewer details, maximum clarity.", Card: ShieldHeroCard },
  { n: "06", name: "Colour glass", text: "The current coloured cards, but as real frosted glass: the verdict colour tints the panel and the blur reads through it.", Card: ColourGlassCard, isGlass: true },
  { n: "07", name: "Shield first, glass", text: "Concept 05 with the same frosted treatment: a large shield over a tinted, blurred panel.", Card: ShieldGlassCard, isGlass: true },
];

function VerdictConcepts(): React.JSX.Element {
  return (
    <main className="min-h-screen bg-surface py-16 font-sans">
      <div className="mx-auto max-w-7xl px-6">
        <Link to="/" hash="demo" className="inline-flex items-center gap-2 text-sm font-semibold text-primary"><ArrowLeft className="size-4" />Back to landing</Link>
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-foreground">Verdict card concepts</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">Seven directions for the Live examples cards. Same data, same shields — pick a number.</p>
      </div>
      {CONCEPTS.map(({ n, name, text, Card, isDark, isGlass }) => (
        <section key={n} aria-label={name} className={cn("mt-16 py-14", isDark && "route-concept-bg", isGlass && "relative isolate")}>
          {isGlass && <GlassBackdrop />}
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex items-baseline gap-3"><span className="text-sm font-bold text-primary">{n}</span><h2 className={cn("text-2xl font-extrabold tracking-tight", isDark ? "text-background" : "text-foreground")}>{name}</h2></div>
            <p className={cn("mt-2 text-sm", isDark ? "text-background/55" : "text-muted-foreground")}>{text}</p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">{CONCEPT_CASES.map((c) => <Card key={c.id} c={c} />)}</div>
          </div>
        </section>
      ))}
    </main>
  );
}
