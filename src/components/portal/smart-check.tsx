import { useState } from "react";
import { Sparkles } from "lucide-react";
import { GlassCard } from "./glass-card";
import { PrimaryButton } from "./form-controls";
import { ScreeningResult } from "./screening-result";

const SAMPLE = "Hi, we need to ship 2 CNC machining centres from Stuttgart via Poland to Bishkek next week. Can you confirm?";

export function SmartCheck(): React.JSX.Element {
  const [text, setText] = useState(SAMPLE);
  const [isDone, setIsDone] = useState(false);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <GlassCard title="Paste a client email or description">
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={7} className="w-full rounded-2xl border border-border bg-background/70 p-4 text-sm text-foreground outline-hidden focus:border-primary" />
        <PrimaryButton className="mt-4" type="button" isDisabled={!text.trim()} onClick={() => setIsDone(true)}><Sparkles className="size-4" />Extract & screen</PrimaryButton>
        {isDone && (
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
            {["Code 8457 10 00 00", "Origin DE", "Transit PL", "Destination KG"].map((t) => <span key={t} className="rounded-full bg-accent px-3 py-1.5 text-accent-foreground">{t}</span>)}
          </div>
        )}
      </GlassCard>
      {isDone ? <ScreeningResult code="8457100000" route={["DE", "PL", "KG"]} status="blocked" /> : (
        <div className="glass-panel grid min-h-60 place-items-center rounded-3xl p-8 text-center text-muted-foreground">We'll pull out the code and route, then screen it.</div>
      )}
    </div>
  );
}
