import { SITE } from "@/content/site";
import { UserRound } from "lucide-react";
import brokerImage from "@/assets/broker-at-terminal.webp.asset.json";
import { LogoSymbol } from "@/components/logo-symbol";

/** Green "Check before you ship" band from the original landing footer. */
export function LandingCta(): React.JSX.Element {
  return (
      <section aria-label="Start free trial" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid overflow-hidden rounded-[2.5rem] bg-primary lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col items-start justify-center px-8 py-14 sm:px-14 sm:py-16">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground/70">Your next shipment</p>
            <h2 className="mt-4 text-3xl font-extrabold text-primary-foreground sm:text-5xl">Check before you ship.</h2>
            <p className="mt-4 max-w-xl text-lg text-primary-foreground/85">Full Pro access for 7 days. No card required.</p>
            <a href={SITE.signupUrl} className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-7 py-4 font-bold text-foreground transition-transform hover:scale-105">
              <UserRound className="size-5 text-primary" />Start free trial
            </a>
          </div>
          <div className="relative min-h-72 lg:min-h-[430px]">
            <img src={brokerImage.url} alt="Customs logistics professional reviewing a shipment on a tablet at a container terminal" width="1500" height="1120" loading="lazy" className="absolute inset-0 size-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/25 to-transparent lg:from-primary/35" aria-hidden />
          </div>
        </div>
      </section>
  );
}

export function SiteFooter(): React.JSX.Element {
  return (
    <footer>
      <LandingCta />
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
          <span className="flex items-center gap-2 font-black text-foreground"><LogoSymbol size="xs" />CARGOSCREEN</span>
          <span>Informational screening results. Not legal advice. © 2026</span>
        </div>
      </div>
    </footer>
  );
}
