import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { LogoSymbol } from "@/components/logo-symbol";
import { CONCEPTS, ConceptSection } from "@/components/landing/route-concepts/concept-section";
import type { MapVariant } from "@/components/landing/route-concepts/route-map";

const TITLE = "Global route concepts — CargoScreen";
const DESCRIPTION = "Compare three full-size design directions for CargoScreen global route screening.";
export const Route = createFileRoute("/route-concepts")({
  head: () => ({ meta: [
    { title: TITLE }, { name: "description", content: DESCRIPTION },
    { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: RouteConcepts,
});
function RouteConcepts(): React.JSX.Element {
  const [selected, setSelected] = useState<MapVariant | null>(null);
  const choice = CONCEPTS.find((concept) => concept.variant === selected);
  return (
    <div className="min-h-screen bg-surface font-sans">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <Link to="/" hash="global-routes" className="inline-flex items-center gap-2 text-xs font-bold text-foreground"><ArrowLeft className="size-4" /><span className="hidden sm:inline">Назад на лендинг</span><span className="sm:hidden">Назад</span></Link>
          <div className="flex items-center gap-2 text-xs font-black tracking-tight text-foreground"><LogoSymbol size="xs" />CARGOSCREEN<span className="hidden border-l border-border pl-3 font-medium tracking-widest text-muted-foreground sm:inline">DESIGN LAB</span></div>
          <span className="rounded-full border border-border px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">Temporary preview</span>
        </div>
        <nav aria-label="Варианты оформления" className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 pb-3">
          {CONCEPTS.map((concept) => <a key={concept.variant} href={`#${concept.variant}`} className="shrink-0 rounded-full border border-border bg-background px-4 py-2 text-[11px] font-semibold text-foreground transition hover:border-primary">{concept.number} / {concept.name}</a>)}
        </nav>
      </header>
      <main>
        <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Global route screening / Exploration</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-tight text-foreground sm:text-6xl">Три направления.<br /><span className="text-muted-foreground">Одна система.</span></h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">Три полноценные секции, а не картинки-превью. Сравните композицию, переключите маршруты и посмотрите движение точек. Нынешний блок на лендинге пока остаётся на месте.</p>
          <div role="status" className="mt-6 min-h-8 text-sm font-semibold text-primary">{choice && <span className="flex items-center gap-2"><Check className="size-4" />Выбран вариант {choice.number}: {choice.name}. Напишите в чате, чтобы перенести его на лендинг.</span>}</div>
        </div>
        <div className="space-y-16 pb-16 sm:space-y-24">
          {CONCEPTS.map((concept) => <ConceptSection key={concept.variant} concept={concept} isSelected={selected === concept.variant} onChoose={setSelected} />)}
        </div>
      </main>
      <footer className="border-t border-border px-6 py-8 text-center text-xs leading-6 text-muted-foreground">Временная страница для выбора направления. Выбор здесь не заменяет секцию автоматически.<br />После вашего решения перенесём выбранный вариант и удалим эту страницу.</footer>
    </div>
  );
}
