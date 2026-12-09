import taric from "@/assets/source-taric.png.asset.json";
import eurlex from "@/assets/source-eurlex.png.asset.json";
import ofac from "@/assets/source-ofac.png.asset.json";
import un from "@/assets/source-un.png.asset.json";
import ofsi from "@/assets/source-ofsi.png.asset.json";

interface Source {
  name: string;
  owner: string;
  logo: string;
}

const SOURCES: Source[] = [
  { name: "EU TARIC", owner: "European Commission", logo: taric.url },
  { name: "EUR-Lex", owner: "EU law database", logo: eurlex.url },
  { name: "OFAC", owner: "US Treasury", logo: ofac.url },
  { name: "UN", owner: "Security Council", logo: un.url },
  { name: "UK OFSI", owner: "HM Treasury", logo: ofsi.url },
];

export function SourcesStrip(): React.JSX.Element {
  return (
    <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-10 gap-y-5 px-6 pb-16">
      <p className="text-xs font-bold uppercase leading-snug tracking-wider text-foreground">Built on primary sources<br />updated daily</p>
      {SOURCES.map((s) => (
        <div key={s.name} className="group flex items-center gap-3">
          <img src={s.logo} alt={`${s.name} logo`} loading="lazy" className="h-9 w-auto max-w-14 object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0" />
          <div className="leading-tight">
            <p className="text-base font-black tracking-tight text-foreground/70 transition group-hover:text-foreground">{s.name}</p>
            <p className="text-[11px] font-medium text-muted-foreground">{s.owner}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
