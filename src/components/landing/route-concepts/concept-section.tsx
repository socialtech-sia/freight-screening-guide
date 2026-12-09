import { useState } from "react";
import { ArrowRight, Check, Route, ShieldCheck } from "lucide-react";
import { VerdictBadge } from "@/components/portal/verdict-badge";
import { cn } from "@/lib/utils";
import { CONCEPT_ROUTES } from "./route-data";
import { RouteMap, type MapVariant } from "./route-map";

export interface ConceptDefinition {
  variant: MapVariant;
  number: string;
  name: string;
  description: string;
  tag: string;
}
export const CONCEPTS: ConceptDefinition[] = [
  { variant: "dotted", number: "01", name: "Карта мира из точек", description: "Чёткая композиция: описание слева, воздушная карта справа. Тонкие дуги и движущиеся точки — без шара и неонового свечения.", tag: "PRECISE / QUIET / GLOBAL" },
  { variant: "background", number: "02", name: "Карта как фон всей секции", description: "Континенты становятся частью всего блока. Текст и стеклянные карточки лежат поверх карты, а маршруты связывают композицию.", tag: "IMMERSIVE / EDITORIAL / LAYERED" },
  { variant: "network", number: "03", name: "Логистическая сеть", description: "Вместо географии — связанные города и контрольные точки. Световые импульсы проходят через узлы с щитами вердиктов.", tag: "CONNECTED / PRODUCT / TECHNICAL" },
];
interface ConceptSectionProps {
  concept: ConceptDefinition;
  isSelected: boolean;
  onChoose: (variant: MapVariant) => void;
}

function RouteOptions({ active, onChange }: { active: string; onChange: (id: string) => void }): React.JSX.Element {
  return <div className="mt-8 space-y-2.5">
    {CONCEPT_ROUTES.map((route) => <button key={route.id} type="button" aria-pressed={active === route.id} onClick={() => onChange(route.id)} className={cn("grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border px-4 py-4 text-left backdrop-blur-xl transition-colors", active === route.id ? "border-route-signal/35 bg-background/8" : "border-background/10 bg-background/4 hover:bg-background/8")}>
      <span className="min-w-0"><span className="block text-xs font-bold text-background sm:text-sm">{route.title}</span><span className="mt-1 block text-[10px] leading-relaxed text-background/45">{route.detail}</span></span>
      <span className="[&_span]:h-7 [&_span]:w-28 [&_span]:px-2 [&_span]:text-[10px] [&_svg]:size-4"><VerdictBadge status={route.status} /></span>
    </button>)}
  </div>;
}

export function ConceptSection({ concept, isSelected, onChoose }: ConceptSectionProps): React.JSX.Element {
  const [active, setActive] = useState("route-a");
  const route = CONCEPT_ROUTES.find((r) => r.id === active) ?? CONCEPT_ROUTES[0];
  const isBackground = concept.variant === "background";
  const isNetwork = concept.variant === "network";
  return (
    <section id={concept.variant} aria-label={concept.name} className="scroll-mt-28">
      <div className="mx-auto mb-6 grid max-w-7xl gap-4 px-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div className="min-w-0">
          <div className="flex items-center gap-3"><span className="text-sm font-bold text-primary">{concept.number}</span><h2 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">{concept.name}</h2></div>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{concept.description}</p>
        </div>
        <button type="button" onClick={() => onChoose(concept.variant)} className={cn("inline-flex shrink-0 items-center justify-center gap-2 rounded-full border px-5 py-3 text-xs font-bold transition-colors", isSelected ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:border-primary")}>
          {isSelected ? <Check className="size-4" /> : <ArrowRight className="size-4" />}{isSelected ? "Выбран этот вариант" : `Выбрать вариант ${concept.number}`}
        </button>
      </div>
      <div className={cn("route-preview-theme route-concept-bg relative overflow-hidden", isBackground && "lg:min-h-[740px]")}>
        {isBackground && <div className="pointer-events-none absolute inset-0 route-fullbleed-scrim z-10 hidden lg:block" />}
        <div className={cn("relative mx-auto max-w-7xl px-6 py-16 lg:py-20", !isBackground && "grid items-center gap-12 lg:grid-cols-[0.85fr_1.3fr]")}>
          <div className={cn("relative z-20", isBackground && "lg:w-[41%]")}>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-route-signal"><span className="size-1.5 rounded-full bg-route-signal" />Global route screening</p>
            <h3 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-background lg:text-[48px]">Every border on the route.<br /><span className="text-background/55">One clear picture.</span></h3>
            <p className="mt-5 max-w-md text-sm leading-7 text-background/55">Follow cargo across continents. Understand the export, transit and import checks — and see exactly where a route needs attention.</p>
            <RouteOptions active={active} onChange={setActive} />
            <p className="mt-5 flex items-center gap-2 text-[10px] text-background/35"><ShieldCheck className="size-3.5" />Illustrative routes & verdicts · not live screening</p>
          </div>
          <div className={cn("relative min-w-0", isBackground && "mt-10 lg:absolute lg:inset-x-8 lg:top-24 lg:mt-0")}>
            {!isBackground && <div className="mb-7 flex items-center justify-between gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-background/35"><span>{concept.tag}</span><span className="rounded-full border border-background/15 px-2 py-1">CARGOSCREEN / NETWORK</span></div>}
            <RouteMap variant={concept.variant} active={active} />
            {!isBackground && <div className="mt-7 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-background/12 bg-background/5 p-4 backdrop-blur-xl">
              <div><p className="text-[9px] font-bold uppercase tracking-[0.18em] text-background/40">{isNetwork ? "Connected journey" : "Selected route"}</p><p className="mt-2 text-xs font-semibold text-background">{route?.title}</p></div><Route className="size-5 text-route-signal/70" />
            </div>}
          </div>
          {isBackground && <div className="pointer-events-none relative z-20 mt-6 flex justify-end lg:mt-14"><div className="rounded-full border border-background/15 bg-foreground/60 px-4 py-2 text-[10px] tracking-wider text-background/50 backdrop-blur-xl">WORLD TRADE / PRIMARY-SOURCE CHECKS</div></div>}
        </div>
      </div>
    </section>
  );
}
