import { useEffect, useState } from "react";
import { ChevronDown, LogIn, Menu, UserRound } from "lucide-react";
import { LogoSymbol } from "@/components/logo-symbol";
import { SEGMENT_PATHS } from "@/content";
import { SITE } from "@/content/site";
import { useDict } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";
import { LLink } from "./llink";

export function SiteHeader(): React.JSX.Element {
  const d = useDict();
  const n = d.common.nav;
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const onScroll = (): void => setCompact(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const main = [
    { to: "/product", label: n.product },
    { to: "/pricing", label: n.pricing },
    { to: "/data", label: n.data },
  ];
  const segs = [
    { to: SEGMENT_PATHS.customsBrokers, ...n.segments.brokers },
    { to: SEGMENT_PATHS.freightForwarders, ...n.segments.forwarders },
    { to: SEGMENT_PATHS.complianceTeams, ...n.segments.compliance },
  ];

  return (
    <header className={cn("sticky top-0 z-40 transition-all duration-500 motion-reduce:transition-none", compact ? "px-3 pt-2 sm:px-6" : "")}>
      <div className={cn(
        "mx-auto flex items-center justify-between gap-4 transition-all duration-500 motion-reduce:transition-none",
        compact ? "h-14 max-w-6xl rounded-full border border-border/70 bg-background/85 px-3 shadow-[0_16px_45px_-24px_color-mix(in_oklab,var(--foreground)_45%,transparent)] backdrop-blur-xl sm:px-4"
          : "h-20 max-w-7xl border-b border-border/60 bg-background/90 px-4 backdrop-blur sm:px-6",
      )}>
        <LLink to="/" aria-label={`${SITE.brand} — home`} className="flex items-center gap-2 text-lg font-black tracking-tight text-foreground sm:text-xl">
          <LogoSymbol size={compact ? "sm" : "lg"} />CARGOSCREEN
        </LLink>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {main.map((m) => (
            <LLink key={m.to} to={m.to} className="text-[15px] font-medium text-foreground/80 hover:text-primary" activeProps={{ className: "text-primary" }}>{m.label}</LLink>
          ))}
          <div className="group relative">
            <button type="button" aria-haspopup="true" className="flex items-center gap-1 text-[15px] font-medium text-foreground/80 hover:text-primary focus-visible:outline-2 focus-visible:outline-ring">
              {n.whoFor}<ChevronDown className="size-4" aria-hidden />
            </button>
            <div className="invisible absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="glass-panel rounded-3xl p-2">
                {segs.map((s) => (
                  <li key={s.to}>
                    <LLink to={s.to} className="block rounded-2xl px-4 py-3 hover:bg-accent">
                      <span className="block text-sm font-bold text-foreground">{s.title}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">{s.desc}</span>
                    </LLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher className="hidden sm:block" />
          <a href={SITE.loginUrl} className="hidden items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-bold text-foreground hover:border-primary sm:inline-flex">
            <LogIn className="size-4" aria-hidden />{n.login}
          </a>
          <a href={SITE.signupUrl} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-primary/90">
            <UserRound className="size-4" aria-hidden />{n.signup}
          </a>
          <details className="relative lg:hidden">
            <summary className="flex cursor-pointer list-none items-center rounded-full p-2 text-foreground [&::-webkit-details-marker]:hidden" aria-label="Menu">
              <Menu className="size-5" aria-hidden />
            </summary>
            <nav aria-label="Mobile" className="glass-panel absolute right-0 z-50 mt-2 w-72 rounded-3xl p-3">
              <ul className="space-y-1">
                {[...main, ...segs.map((s) => ({ to: s.to, label: s.title }))].map((m) => (
                  <li key={m.to}><LLink to={m.to} className="block rounded-2xl px-4 py-2.5 text-sm font-semibold hover:bg-accent">{m.label}</LLink></li>
                ))}
                <li><a href={SITE.loginUrl} className="block rounded-2xl px-4 py-2.5 text-sm font-semibold hover:bg-accent">{n.login}</a></li>
              </ul>
              <LanguageSwitcher className="mt-2 sm:hidden" />
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
