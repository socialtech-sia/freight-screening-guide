import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Search, ShieldCheck, X } from "lucide-react";
import { GlassCard } from "../glass-card";
import { CountrySelect, Field, PrimaryButton, TextInput } from "../form-controls";
import { ScreeningResult } from "../screening-result";
import { RouteChain } from "../route-chain";
import { StepIndicator } from "./step-indicator";
import { codeDescription, countryRisk, isValidCode } from "@/lib/screening-engine";
import { countryName } from "@/lib/portal-data";
import { cn } from "@/lib/utils";

const STEPS = ["Product", "Route", "Parties", "Result"];
const NOMENCLATURES = [
  { id: "eu", label: "EU TARIC/CN", hint: "EU exports, 8–10 digits" },
  { id: "ua", label: "UKTZED", hint: "Ukraine, 10 digits" },
  { id: "eaeu", label: "EAEU TN VED", hint: "Eurasian Union, 10 digits" },
];

export function ScreeningWizard(): React.JSX.Element {
  const [step, setStep] = useState(0);
  const [nomen, setNomen] = useState("eu");
  const [code, setCode] = useState("");
  const [from, setFrom] = useState("");
  const [transit, setTransit] = useState<string[]>([]);
  const [to, setTo] = useState("");
  const [isAdvanced, setIsAdvanced] = useState(false);
  const route = [from, ...transit, to];
  const desc = codeDescription(code);
  const isCodeOk = isValidCode(code);
  const isRouteOk = Boolean(from && to);
  const canNext = step === 0 ? isCodeOk : step === 1 ? isRouteOk : true;
  const flagged = [...transit, to].filter((c) => c && countryRisk(c) !== "cleared");

  return (
    <div className="grid gap-4 lg:grid-cols-[440px_minmax(0,1fr)]">
      <GlassCard className="lg:self-start">
        <StepIndicator steps={STEPS} current={step} onSelect={setStep} />
        <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); if (canNext) setStep(Math.min(step + 1, 3)); }}>
          {step === 0 && (
            <>
              <div>
                <p className="text-lg font-black text-foreground">What are you shipping?</p>
                <p className="text-sm text-muted-foreground">Enter the commodity code from the invoice.</p>
              </div>
              <div role="radiogroup" aria-label="Nomenclature" className="flex gap-1 rounded-full bg-muted p-1 text-xs font-bold">
                {NOMENCLATURES.map((n) => (
                  <button key={n.id} type="button" role="radio" aria-checked={nomen === n.id} title={n.hint} onClick={() => setNomen(n.id)}
                    className={cn("flex-1 rounded-full py-2 transition", nomen === n.id ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}>{n.label}</button>
                ))}
              </div>
              <Field label="Commodity code"><TextInput value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. 8457100000" className="font-mono" inputMode="numeric" /></Field>
              {code && (
                <p className={cn("rounded-2xl p-3 text-sm", isCodeOk ? "bg-accent text-accent-foreground" : "bg-warning/15 text-foreground")}>
                  {!isCodeOk ? "A code has 8 or 10 digits." : desc ? <><b>{desc}</b> — recognised</> : "Code not in the demo list, it will still be screened."}
                </p>
              )}
              <Link to="/app/codes" search={{ tab: "find" }} className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"><Search className="size-4" />Don't know the code? Find it by description</Link>
            </>
          )}
          {step === 1 && (
            <>
              <div>
                <p className="text-lg font-black text-foreground">Which way does it travel?</p>
                <p className="text-sm text-muted-foreground">Every country on the route is checked, transit included.</p>
              </div>
              <Field label="Origin"><CountrySelect value={from} onChange={(e) => setFrom(e.target.value)} /></Field>
              <div className="space-y-2">
                <p className="text-sm font-semibold text-foreground">Transit <span className="font-normal text-muted-foreground">(in order, optional)</span></p>
                {transit.map((c, i) => (
                  <div key={`${c}-${i}`} className="flex items-center justify-between rounded-2xl border border-border bg-background/70 px-4 py-2.5 text-sm font-semibold text-foreground">
                    <span>{i + 1}. {countryName(c)}</span>
                    <button type="button" aria-label={`Remove ${countryName(c)}`} onClick={() => setTransit(transit.filter((_, j) => j !== i))}><X className="size-4 text-muted-foreground" /></button>
                  </div>
                ))}
                <CountrySelect value="" aria-label="Add transit country" placeholder="+ Add transit country…" onChange={(e) => { if (e.target.value) setTransit([...transit, e.target.value]); }} />
              </div>
              <Field label="Destination"><CountrySelect value={to} onChange={(e) => setTo(e.target.value)} /></Field>
            </>
          )}
          {step === 2 && (
            <>
              <div>
                <p className="text-lg font-black text-foreground">Who receives it?</p>
                <p className="text-sm text-muted-foreground">Optional — we check names against sanctions lists.</p>
              </div>
              <Field label="Consignee"><TextInput placeholder="Company name" /></Field>
              <Field label="End user"><TextInput placeholder="Company name" /></Field>
              <button type="button" onClick={() => setIsAdvanced(!isAdvanced)} className="text-sm font-bold text-primary hover:underline">{isAdvanced ? "Hide" : "Show"} advanced options</button>
              {isAdvanced && <Field label="Check against rules on date" hint="default: today"><TextInput type="date" defaultValue="2026-12-08" /></Field>}
            </>
          )}
          {step === 3 && <><p className="rounded-2xl bg-accent p-4 text-sm text-accent-foreground">Screening done. See the verdict and reasons on the right.</p><button type="button" onClick={() => { setCode(""); setFrom(""); setTransit([]); setTo(""); setStep(0); }} className="text-sm font-bold text-primary hover:underline">Start a new screening</button></>}
          <div className="flex gap-2 pt-2">
            {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background/70 px-5 text-sm font-bold text-foreground"><ArrowLeft className="size-4" />Back</button>}
            {step < 3 && (
              <PrimaryButton className="flex-1" isDisabled={!canNext}>
                {step === 2 ? <><ShieldCheck className="size-4" />Screen cargo</> : <>Next<ArrowRight className="size-4" /></>}
              </PrimaryButton>
            )}
            {step === 2 && <button type="button" onClick={() => setStep(3)} className="h-12 px-3 text-sm font-semibold text-muted-foreground hover:text-foreground">Skip</button>}
          </div>
        </form>
      </GlassCard>

      {step === 3 ? <ScreeningResult code={code} route={route} onRetry={() => setStep(1)} /> : (
        <div className="glass-panel space-y-5 rounded-3xl p-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">Your shipment</h2>
          <div>
            <p className="text-xs font-semibold text-muted-foreground">Product</p>
            <p className="mt-1 font-mono text-lg font-bold text-foreground">{code || "—"}</p>
            {desc && <p className="text-sm text-muted-foreground">{desc}</p>}
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold text-muted-foreground">Route</p>
            <RouteChain stops={[{ country: from, label: "Origin" }, ...transit.map((c) => ({ country: c, label: "Transit" })), { country: to, label: "Destination" }]} />
          </div>
          {flagged.length > 0 ? (
            <p className="rounded-2xl bg-warning/15 p-4 text-sm text-foreground"><b>Heads up:</b> {flagged.map(countryName).join(", ")} {flagged.length > 1 ? "are" : "is"} high-risk. Expect extra checks.</p>
          ) : (
            <p className="text-sm text-muted-foreground">Fill in the steps on the left. You'll get a verdict for every country, the rules behind it and what to do next.</p>
          )}
        </div>
      )}
    </div>
  );
}
