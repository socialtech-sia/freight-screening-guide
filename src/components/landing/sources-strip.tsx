const SOURCES = ["EU TARIC", "EUR-Lex", "OFAC", "UN", "UK OFSI"];

export function SourcesStrip(): React.JSX.Element {
  return (
    <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-12 gap-y-4 px-6 pb-16">
      <p className="text-xs font-bold uppercase leading-snug tracking-wider text-foreground">Built on primary sources<br />updated daily</p>
      {SOURCES.map((s) => (
        <span key={s} className="text-xl font-black tracking-tight text-foreground/40">{s}</span>
      ))}
    </div>
  );
}
