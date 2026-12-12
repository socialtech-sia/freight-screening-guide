import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CodeAnatomy } from "@/components/landing/nomenclature-concepts/code-anatomy";
import { CoverageMenu } from "@/components/landing/nomenclature-concepts/coverage-menu";

const TITLE = "Варианты номенклатур — CargoScreen";
const DESCRIPTION = "Два варианта блока номенклатур: светлая схема с тёмным меню и единое графитовое рабочее пространство.";
export const Route = createFileRoute("/nomenclature-concepts")({
  head: () => ({ meta: [
    { title: TITLE }, { name: "description", content: DESCRIPTION },
    { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: NomenclatureConcepts,
});

function NomenclatureConcepts(): React.JSX.Element {
  return <div className="min-h-screen bg-surface font-sans">
    <header className="border-b border-border bg-background/80"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5"><Link to="/" hash="nomenclatures" className="inline-flex items-center gap-2 text-xs font-bold text-foreground"><ArrowLeft className="size-4" />Вернуться к лендингу</Link><span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">CargoScreen / Design study</span></div></header>
    <main className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
      <p className="text-xs font-bold uppercase tracking-widest text-primary">Номенклатуры / 2 варианта</p>
      <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Больше продукта.<br />Меньше пустого пространства.</h1>
      <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">На лендинге пока ничего не заменено. Здесь можно сравнить композиции; справа раскрываются системы из роадмапа. Содержимое экранов демонстрационное.</p>
      <nav aria-label="Варианты оформления" className="mt-6 flex flex-wrap gap-3"><a href="#light-workspace" className="rounded-full border border-border bg-background px-4 py-2.5 text-xs font-bold">01 · Светлая схема</a><a href="#dark-workspace" className="rounded-full border border-border bg-background px-4 py-2.5 text-xs font-bold">02 · Графитовый кабинет</a></nav>
      <section id="light-workspace" aria-label="Вариант 01 — Светлая схема" className="mt-16 scroll-mt-6">
        <div className="mb-6"><p className="text-xs font-bold text-primary">ВАРИАНТ 01</p><h2 className="mt-2 text-2xl font-extrabold">Светлая схема + тёмный навигатор</h2><p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">Вместо тёмной пустоты — стеклянная рабочая область: полный код, четыре уровня расшифровки и маршрут. Справа — отдельное графитовое меню с закруглёнными краями.</p></div>
        <div className="relative rounded-[2rem] border border-border bg-background/50 p-3 sm:p-5"><div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]"><CodeAnatomy /><CoverageMenu /></div></div>
      </section>
      <section id="dark-workspace" aria-label="Вариант 02 — Графитовый кабинет" className="mt-20 scroll-mt-6">
        <div className="mb-6"><p className="text-xs font-bold text-primary">ВАРИАНТ 02</p><h2 className="mt-2 text-2xl font-extrabold">Единый графитовый кабинет</h2><p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">Обе части в одном тёмном контейнере. Слева — более плотная вертикальная иерархия кода; справа — меню покрытия. Стеклянные поверхности разделяют информацию без разноцветных карточек.</p></div>
        <div className="rounded-[2rem] bg-foreground p-3 sm:p-5"><div className="mb-5 flex flex-wrap items-center justify-between gap-3 px-3 pt-2 text-background"><p className="text-xs font-bold">Your code. Your system.</p><span className="flex items-center gap-2 text-[9px] text-background/45">EU TARIC / CN<ArrowUpRight className="size-3" /></span></div><div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]"><CodeAnatomy isDark /><CoverageMenu /></div></div>
      </section>
      <p className="mt-10 text-center text-sm text-muted-foreground">Выберите 01 или 02 — после выбора заменим блок на лендинге.</p>
    </main>
  </div>;
}
