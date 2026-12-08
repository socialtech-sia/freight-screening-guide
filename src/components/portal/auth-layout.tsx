import type { ReactNode } from "react";
import { Check } from "lucide-react";
import portAsset from "@/assets/port-at-dawn.webp.asset.json";
import { LogoMark } from "./logo-mark";

const POINTS = ["7-day Pro trial, no credit card", "Data hosted in the EU, GDPR-compliant", "Every verdict links to the source regulation", "Dated PDF snapshot of every check"];

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps): React.JSX.Element {
  return (
    <div className="grid min-h-screen bg-surface lg:grid-cols-[1.05fr_1fr]">
      <div className="relative hidden overflow-hidden lg:block">
        <img src={portAsset.url} alt="Container terminal at dawn" className="absolute inset-0 size-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-linear-to-t from-foreground via-foreground/45 to-foreground/10" />
        <div className="relative flex h-full flex-col justify-between p-10 text-background">
          <LogoMark isLight />
          <div className="glass-dark glass-panel max-w-lg rounded-[2rem] p-8">
            <h2 className="text-4xl font-black leading-tight">Know before <span className="text-primary">you load.</span></h2>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {[["34,075", "commodity codes"], ["785,867", "trade measures"], ["4", "sanctions lists"], ["Daily", "TARIC updates"]].map(([v, l]) => (
                <div key={l} className="rounded-2xl bg-background/8 p-4"><p className="text-2xl font-black">{v}</p><p className="text-xs text-background/65">{l}</p></div>
              ))}
            </div>
            <ul className="mt-6 space-y-2.5">
              {POINTS.map((p) => <li key={p} className="flex items-center gap-2.5 text-sm text-background/85"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary"><Check className="size-3 text-primary-foreground" /></span>{p}</li>)}
            </ul>
          </div>
          <p className="text-xs text-background/55">social.tech SIA · Reģ.nr. 40203514705 · Informational tool, not legal advice.</p>
        </div>
      </div>
      <div className="relative flex items-center justify-center overflow-hidden px-4 py-12">
        <div className="pointer-events-none absolute right-[-20%] top-[-10%] size-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative w-full max-w-md">
          <div className="mb-8 lg:hidden"><LogoMark /></div>
          <div className="glass-panel rounded-[2rem] p-7 sm:p-9">
            <h1 className="text-3xl font-black tracking-tight text-foreground">{title}</h1>
            <p className="mt-2 text-muted-foreground">{subtitle}</p>
            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
