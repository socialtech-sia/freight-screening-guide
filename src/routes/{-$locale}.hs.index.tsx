import { createFileRoute, notFound } from "@tanstack/react-router";
import { fetchHsChapters, hsSlug } from "@/lib/hs";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { LLink } from "@/components/site/llink";
import { Disclaimer } from "@/components/site/ui";
import { useDict } from "@/lib/i18n";

// HS directory skeleton (English only, like live /hs). Lists the 2-digit chapters server-side
// so the directory is crawlable; deeper listing arrives with the HS generation slice.
const TITLE = "HS code directory — EU sanctions & TARIC | CargoScreen";
const DESC = "Browse EU sanctions and export-control measures by HS / TARIC code. Data snapshot from EU TARIC and consolidated EUR-Lex sanctions texts.";

export const Route = createFileRoute("/{-$locale}/hs/")({
  beforeLoad: ({ params }) => { if (params.locale) throw notFound(); },
  loader: () => fetchHsChapters(),
  head: () => pageHead({
    locale: "en", path: "/hs", title: TITLE, description: DESC, locales: ["en"],
    jsonLd: [breadcrumbLd("en", [{ name: "CargoScreen", path: "/" }, { name: "HS codes", path: "/hs" }])],
  }),
  component: HsIndex,
});

function HsIndex(): React.JSX.Element {
  const chapters = Route.useLoaderData();
  const d = useDict();
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">HS code directory</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{DESC}</p>
      {chapters.length > 0 ? (
        <ol className="mt-10 grid gap-2 sm:grid-cols-2">
          {chapters.map((c) => (
            <li key={c.code}>
              <LLink to={`/hs/${c.code}-${hsSlug(c.description)}`} className="flex gap-3 rounded-2xl border border-border px-4 py-3 text-sm hover:border-primary">
                <span className="font-mono font-bold text-primary">{c.code.slice(0, 2)}</span>
                <span className="text-foreground">{c.description.charAt(0) + c.description.slice(1).toLowerCase()}</span>
              </LLink>
            </li>
          ))}
        </ol>
      ) : (
        <p role="status" className="mt-10 rounded-2xl bg-muted p-5 text-muted-foreground">The code directory is temporarily unavailable. Please try again shortly.</p>
      )}
      <Disclaimer text={d.disclaimers.D1} className="mt-12" />
    </section>
  );
}
