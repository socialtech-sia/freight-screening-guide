import { useRouterState } from "@tanstack/react-router";
import { Globe } from "lucide-react";
import { LOCALES, LOCALE_META } from "@/content/site";
import { lp, unlocalize, useDict, useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { HS_LOCALES } from "@/lib/hs";
import { storeLocaleChoice } from "@/lib/analytics";

/** Plain links to the same page in every locale — crawlable, works without JS. */
export function LanguageSwitcher({ className }: { className?: string }): React.JSX.Element {
  const locale = useLocale();
  const d = useDict();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const base = unlocalize(pathname);
  // HS pages exist only in en/de/pl/lt/et/lv and the directory only in en: other locales go to their home.
  const hsCode = base.match(/^\/hs\/(\d{10})/)?.[1];
  const target = (l: (typeof LOCALES)[number]): string => {
    if (base === "/hs") return lp(l, l === "en" ? "/hs" : "/");
    if (hsCode) return (HS_LOCALES as readonly string[]).includes(l) ? lp(l, `/hs/${hsCode}`) : lp(l, "/");
    return lp(l, base);
  };
  return (
    <details className={cn("group relative", className)}>
      <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-foreground/80 hover:text-primary focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden" aria-label={d.common.language.change}>
        <Globe className="size-4" aria-hidden />
        <span className="uppercase">{locale}</span>
      </summary>
      <ul className="glass-panel absolute right-0 z-50 mt-2 w-48 rounded-2xl p-2" aria-label={d.common.language.title}>
        {LOCALES.map((l) => (
          <li key={l}>
            <a
              href={target(l)}
              hrefLang={l}
              lang={l}
              onClick={() => storeLocaleChoice(l)}
              aria-current={l === locale ? "true" : undefined}
              className={cn("flex justify-between rounded-xl px-3 py-2 text-sm hover:bg-accent", l === locale ? "font-bold text-primary" : "text-foreground")}
            >
              {LOCALE_META[l].native}<span className="text-xs uppercase text-muted-foreground">{l}</span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
