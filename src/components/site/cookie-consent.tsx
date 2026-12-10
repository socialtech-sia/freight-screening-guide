import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { Cookie } from "lucide-react";
import { useDict } from "@/lib/i18n";
import { LLink } from "./llink";

// Consent is stored in a strictly-necessary first-party cookie, as the live Cookie Policy describes.
// The marketing category gates the Meta Pixel (see tracking.tsx), exactly as on the live site.
type Category = "functional" | "analytics" | "marketing";
type Consent = Record<Category, boolean>;
const COOKIE = "cs_consent";
const CATS: Category[] = ["functional", "analytics", "marketing"];

function read(): Consent | null {
  const m = typeof document === "undefined" ? null : document.cookie.match(/(?:^|; )cs_consent=([^;]*)/);
  if (!m) return null;
  try { return JSON.parse(decodeURIComponent(m[1] ?? "")) as Consent; } catch { return null; }
}
function write(c: Consent): void {
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(c))}; Max-Age=${60 * 60 * 24 * 180}; Path=/; SameSite=Lax; Secure`;
}

type Ctx = { openSettings: () => void; ready: boolean; choices: Consent };
const Ctx = createContext<Ctx>({ openSettings: () => {}, ready: false, choices: { functional: false, analytics: false, marketing: false } });
export const useCookieConsent = () => useContext(Ctx);
export const useCookieSettings = () => useContext(Ctx);

export function CookieConsentProvider({ children }: { children: ReactNode }): React.JSX.Element {
  const d = useDict().common.cookies;
  const [banner, setBanner] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [draft, setDraft] = useState<Consent>({ functional: false, analytics: false, marketing: false });
  const [saved, setSaved] = useState<Consent>({ functional: false, analytics: false, marketing: false });
  const [ready, setReady] = useState(false);

  useEffect(() => { const c = read(); if (c) { setDraft(c); setSaved(c); } else setBanner(true); setReady(true); }, []);
  const save = useCallback((c: Consent) => { write(c); setDraft(c); setSaved(c); setBanner(false); setDialog(false); }, []);
  const all = (v: boolean): Consent => ({ functional: v, analytics: v, marketing: v });
  const [before, after] = d.body.split("{policy}");

  return (
    <Ctx.Provider value={{ openSettings: () => setDialog(true), ready, choices: saved }}>
      {children}
      {banner && !dialog && (
        <section role="region" aria-label={d.ariaConsent} className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl">
          <div className="glass-panel rounded-3xl p-5 sm:p-6">
            <div className="flex gap-4">
              <Cookie className="mt-1 size-6 shrink-0 text-primary" aria-hidden />
              <div>
                <h2 className="text-base font-bold text-foreground">{d.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {before}<LLink to="/legal/cookies" className="font-semibold text-primary underline underline-offset-2">{d.policyLink}</LLink>{after}
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap justify-end gap-2">
              <button type="button" onClick={() => save(all(false))} className="rounded-full border border-border px-4 py-2 text-sm font-bold hover:border-primary">{d.rejectAll}</button>
              <button type="button" onClick={() => setDialog(true)} className="rounded-full border border-border px-4 py-2 text-sm font-bold hover:border-primary">{d.settings}</button>
              <button type="button" onClick={() => save(all(true))} className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-primary/90">{d.acceptAll}</button>
            </div>
          </div>
        </section>
      )}
      {dialog && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/30 p-3 sm:items-center" onKeyDown={(e) => e.key === "Escape" && setDialog(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="cookie-dialog-title" className="w-full max-w-lg rounded-3xl bg-background p-6 shadow-2xl">
            <h2 id="cookie-dialog-title" className="text-lg font-extrabold">{d.dialogTitle}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{d.dialogDescription}</p>
            <ul className="mt-5 space-y-3">
              <li className="rounded-2xl border border-border p-4">
                <div className="flex items-center justify-between gap-3"><span className="font-bold">{d.categories.necessary.title}</span><span className="text-xs font-semibold text-primary">{d.alwaysOn}</span></div>
                <p className="mt-1 text-sm text-muted-foreground">{d.categories.necessary.description}</p>
              </li>
              {CATS.map((c) => (
                <li key={c} className="rounded-2xl border border-border p-4">
                  <label className="flex cursor-pointer items-center justify-between gap-3">
                    <span className="font-bold">{d.categories[c].title}</span>
                    <input type="checkbox" className="size-5 accent-[var(--primary)]" checked={draft[c]} onChange={(e) => setDraft({ ...draft, [c]: e.target.checked })} />
                  </label>
                  <p className="mt-1 text-sm text-muted-foreground">{d.categories[c].description}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button type="button" onClick={() => save(all(false))} className="rounded-full border border-border px-4 py-2 text-sm font-bold">{d.rejectAll}</button>
              <button type="button" onClick={() => save(draft)} className="rounded-full border border-border px-4 py-2 text-sm font-bold">{d.savePreferences}</button>
              <button type="button" onClick={() => save(all(true))} className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">{d.acceptAll}</button>
            </div>
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
