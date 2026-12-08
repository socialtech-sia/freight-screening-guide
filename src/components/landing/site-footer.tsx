import { ShieldCheck, UserRound } from "lucide-react";

export function SiteFooter(): React.JSX.Element {
  return (
    <footer>
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-[2.5rem] bg-primary px-8 py-16 text-center">
          <h2 className="text-3xl font-extrabold text-primary-foreground sm:text-5xl">Check before you ship.</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/85">Full Pro access for 7 days. No card required.</p>
          <a href="https://app.cargoscreen.eu/signup" className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-7 py-4 font-bold text-foreground transition-transform hover:scale-105">
            <UserRound className="size-5 text-primary" />Start free trial
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
          <span className="flex items-center gap-2 font-black text-foreground"><ShieldCheck className="size-5 text-primary" />CARGOSCREEN</span>
          <span>Informational screening results. Not legal advice. © 2026</span>
        </div>
      </div>
    </footer>
  );
}
