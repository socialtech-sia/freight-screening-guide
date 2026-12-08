import { Fragment, useState } from "react";
import { ShieldCheck, Sparkles } from "lucide-react";
import { GlassCard } from "./glass-card";
import { CountrySelect, Field, PrimaryButton, TextInput } from "./form-controls";
import { ScreeningResult } from "./screening-result";
import { isValidCode } from "@/lib/screening-engine";

const SAMPLE = "Hi, we need to ship 2 CNC machining centres from Stuttgart via Poland to Bishkek next week. Can you confirm?";
const FOUND = ["CNC machining centres", "Stuttgart", "Poland", "Bishkek"];

function Highlighted({ text }: { text: string }): React.JSX.Element {
  const parts = text.split(new RegExp(`(${FOUND.join("|")})`, "g"));
  return <>{parts.map((p, i) => (FOUND.includes(p) ? <mark key={i} className="rounded-md bg-primary/20 px-1 font-semibold text-foreground">{p}</mark> : <Fragment key={i}>{p}</Fragment>))}</>;
}

export function SmartCheck(): React.JSX.Element {
  const [text, setText] = useState(SAMPLE);
  const [isExtracted, setIsExtracted] = useState(false);
  const [code, setCode] = useState("8457100000");
  const [from, setFrom] = useState("DE");
  const [via, setVia] = useState("PL");
  const [to, setTo] = useState("KG");
  const [route, setRoute] = useState<string[] | null>(null);

  return (
    <div className="grid gap-4 lg:grid-cols-[440px_minmax(0,1fr)]">
      <div className="space-y-4">
        <GlassCard title="1 · Paste a client email">
          {isExtracted ? (
            <p className="rounded-2xl border border-border bg-background/70 p-4 text-sm leading-relaxed text-foreground"><Highlighted text={text} /></p>
          ) : (
            <textarea aria-label="Client email" value={text} onChange={(e) => setText(e.target.value)} rows={6} className="w-full rounded-2xl border border-border bg-background/70 p-4 text-sm text-foreground outline-hidden focus:border-primary" />
          )}
          {isExtracted
            ? <button type="button" onClick={() => { setIsExtracted(false); setRoute(null); }} className="mt-3 text-sm font-bold text-primary hover:underline">Edit text</button>
            : <PrimaryButton className="mt-4" type="button" isDisabled={!text.trim()} onClick={() => setIsExtracted(true)}><Sparkles className="size-4" />Extract details</PrimaryButton>}
        </GlassCard>
        {isExtracted && (
          <GlassCard title="2 · Check what we found">
            <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); setRoute([from, ...(via ? [via] : []), to]); }}>
              <p className="text-sm text-muted-foreground">Highlighted words became these fields. Correct anything that's wrong.</p>
              <Field label="Commodity code" hint="from “CNC machining centres”"><TextInput value={code} onChange={(e) => setCode(e.target.value)} className="font-mono" /></Field>
              <Field label="Origin" hint="from “Stuttgart”"><CountrySelect value={from} onChange={(e) => setFrom(e.target.value)} /></Field>
              <Field label="Transit" hint="from “Poland”"><CountrySelect value={via} placeholder="No transit" onChange={(e) => setVia(e.target.value)} /></Field>
              <Field label="Destination" hint="from “Bishkek”"><CountrySelect value={to} onChange={(e) => setTo(e.target.value)} /></Field>
              <PrimaryButton className="w-full" isDisabled={!isValidCode(code) || !from || !to}><ShieldCheck className="size-4" />Screen these details</PrimaryButton>
            </form>
          </GlassCard>
        )}
      </div>
      {route ? <ScreeningResult code={code} route={route} onRetry={() => setRoute(null)} /> : (
        <div className="glass-panel grid min-h-60 place-items-center rounded-3xl p-8 text-center text-muted-foreground">
          {isExtracted ? "Review the fields, then screen them." : "We'll pull the code and route out of the email, you confirm them, then we screen."}
        </div>
      )}
    </div>
  );
}
