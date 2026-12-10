import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SITE } from "@/content/site";
import { resolvedSignupUrl, track } from "@/lib/analytics";
import { useDict, useLocale } from "@/lib/i18n";

// Ported from the live OfferPopup (logic and copy unchanged, v2 styling): once per session on the
// first of 18 s dwell, 50 % scroll or desktop exit-intent; never on /contact or /legal/*. It signs
// nobody up here — it hands the email off to app.cargoscreen.eu/signup with attribution preserved.
const SEEN_KEY = "cs_offer_popup_seen";
const DELAY_MS = 18_000;
const SCROLL_RATIO = 0.5;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const seen = (): boolean => { try { return window.sessionStorage.getItem(SEEN_KEY) === "1"; } catch { return false; } };
const markSeen = (): void => { try { window.sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* private mode */ } };

function useOfferTrigger(): { open: boolean; dismiss: () => void } {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (seen() || /\/(contact|legal)(\/|$)/.test(window.location.pathname)) return;
    let done = false;
    const fire = (): void => { if (done) return; done = true; cleanup(); markSeen(); setOpen(true); };
    const onScroll = (): void => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= SCROLL_RATIO) fire();
    };
    const onMouseOut = (e: MouseEvent): void => { if (e.relatedTarget === null && e.clientY <= 0) fire(); };
    const timer = window.setTimeout(fire, DELAY_MS);
    const fine = window.matchMedia("(pointer: fine)").matches;
    function cleanup(): void {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onMouseOut);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    if (fine) document.addEventListener("mouseout", onMouseOut);
    return cleanup;
  }, []);
  return { open, dismiss: () => { markSeen(); setOpen(false); } };
}

export function OfferPopup(): React.JSX.Element {
  const t = useDict().common.offerPopup;
  const locale = useLocale();
  const { open, dismiss } = useOfferTrigger();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const onSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const v = email.trim();
    if (!EMAIL_RE.test(v) || v.length > 255) { setError(t.invalidEmail); return; }
    setError(null);
    setPending(true);
    track("Lead", { locale, source: "offer_popup" }); // never the email itself
    let target = resolvedSignupUrl(SITE.signupUrl, locale);
    try {
      const url = new URL(target);
      for (const k of ["email", "prefill_email", "user_email", "e"]) url.searchParams.set(k, v);
      target = url.toString();
    } catch { /* keep unmodified */ }
    window.location.href = target;
  };

  return (
    <Dialog open={open} onOpenChange={(next) => { if (!next) dismiss(); }}>
      <DialogContent className="max-w-[calc(100vw-2rem)] gap-0 overflow-hidden rounded-[2rem] border-border p-0 sm:max-w-3xl [&>button]:z-10 [&>button]:text-primary-foreground md:[&>button]:text-foreground">
        <div className="grid max-h-[85vh] overflow-y-auto md:grid-cols-2 md:overflow-visible">
          <div className="bg-primary p-6 text-primary-foreground md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground/75">{t.eyebrow}</p>
            <DialogTitle className="mt-2 text-2xl font-extrabold leading-tight md:text-[1.75rem]">{t.offerTitle}</DialogTitle>
            <ul className="mt-6 space-y-3">
              {t.bullets.map((b: string) => (
                <li key={b} className="flex gap-3 text-sm leading-relaxed text-primary-foreground/90">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary-foreground/20"><Check className="size-3" aria-hidden /></span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center bg-background p-6 md:p-8">
            <h3 className="pr-8 text-xl font-extrabold leading-snug text-foreground">{t.formTitle}</h3>
            <DialogDescription className="mt-2 text-sm text-muted-foreground">{t.formSub}</DialogDescription>
            <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
              <div className="space-y-2">
                <label htmlFor="offer-email" className="text-sm font-bold text-foreground">{t.emailLabel}</label>
                <input
                  id="offer-email" name="email" type="email" autoComplete="email" required maxLength={255}
                  placeholder={t.emailPlaceholder} value={email}
                  onChange={(e) => { setEmail(e.target.value); if (error) setError(null); }}
                  aria-invalid={!!error} aria-describedby={error ? "offer-email-error" : undefined}
                  className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
                />
                {error && <p id="offer-email-error" className="text-sm text-destructive">{error}</p>}
              </div>
              <button type="submit" disabled={pending} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-70">
                {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}{t.submit}
              </button>
              <p className="text-xs text-muted-foreground">{t.note}</p>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
