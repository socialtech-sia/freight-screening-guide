import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { X } from "lucide-react";
import { LOCALES, type Locale } from "@/content/site";
import { storeLocaleChoice } from "@/lib/analytics";
import { lp, toLocale, unlocalize } from "@/lib/i18n";

// Ported from the live LanguageSuggestionBanner: suggest, never redirect; client-only after
// hydration; navigator.languages by subtag; same page in the target locale; dismissal and
// acceptance persist (localStorage). HS pages only exist in some locales → suggest home there.
const STORAGE_KEY = "cargoscreen.langSuggest.v1";
const COPY: Record<Locale, { prompt: string; dismiss: string }> = {
  en: { prompt: "View in English?", dismiss: "Dismiss" },
  lv: { prompt: "Skatīt latviski?", dismiss: "Aizvērt" },
  lt: { prompt: "Peržiūrėti lietuviškai?", dismiss: "Uždaryti" },
  et: { prompt: "Vaata eesti keeles?", dismiss: "Sulge" },
  pl: { prompt: "Zobacz po polsku?", dismiss: "Zamknij" },
  de: { prompt: "Auf Deutsch ansehen?", dismiss: "Schließen" },
  ru: { prompt: "Смотреть на русском?", dismiss: "Закрыть" },
  uk: { prompt: "Дивитися українською?", dismiss: "Закрити" },
};

function preferred(current: Locale): Locale | null {
  const langs = navigator.languages?.length ? navigator.languages : navigator.language ? [navigator.language] : [];
  for (const raw of langs) {
    const sub = raw.toLowerCase().split("-")[0] ?? "";
    if (sub === current) return null; // top preference already satisfied
    if ((LOCALES as readonly string[]).includes(sub)) return sub as Locale;
  }
  return null;
}
function readDismissed(): Set<string> {
  try { const v = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]"); return new Set(Array.isArray(v) ? v.filter((x) => typeof x === "string") : []); } catch { return new Set(); }
}
function recordDismissed(key: string): void {
  try { const s = readDismissed(); s.add(key); window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...s])); } catch { /* ignore */ }
}

export function LanguageSuggestionBanner(): React.JSX.Element | null {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [target, setTarget] = useState<Locale | null>(null);
  const current = toLocale(pathname.split("/")[1]);
  const base = unlocalize(pathname);

  useEffect(() => {
    const s = preferred(current);
    const d = readDismissed();
    setTarget(s && !d.has(`from:${current}`) && !d.has(`${current}->${s}:${base}`) ? s : null);
  }, [current, base]);

  if (!target) return null;
  const href = base.startsWith("/hs") ? lp(target, "/") : lp(target, base);
  const copy = COPY[target];
  return (
    <div role="region" aria-label={copy.prompt} className="glass-panel fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full px-4 py-2 text-sm text-foreground shadow-lg">
      <a href={href} hrefLang={target} className="font-bold text-primary underline underline-offset-2"
        onClick={() => { recordDismissed(`from:${current}`); recordDismissed(`from:${target}`); storeLocaleChoice(target); }}>
        {copy.prompt}
      </a>
      <button type="button" aria-label={copy.dismiss} onClick={() => { recordDismissed(`from:${current}`); setTarget(null); }} className="rounded-full p-1 text-muted-foreground hover:text-foreground">
        <X className="size-4" aria-hidden />
      </button>
    </div>
  );
}

/**
 * Live FirstVisitLocaleRedirect: only on the exact root "/", only when the visitor has an
 * explicitly stored non-English choice. Never navigator.language / geo / IP.
 */
export function FirstVisitLocaleRedirect(): null {
  useEffect(() => {
    if (window.location.pathname !== "/") return;
    let stored: string | null = null;
    try { stored = window.localStorage.getItem("cargoscreen.locale"); } catch { /* ignore */ }
    if (!stored || stored === "en" || !(LOCALES as readonly string[]).includes(stored)) return;
    window.location.replace(`/${stored}` + window.location.search + window.location.hash);
  }, []);
  return null;
}
