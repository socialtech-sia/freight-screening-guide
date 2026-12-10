import type { ReactNode } from "react";
import { CookieConsentProvider } from "./cookie-consent";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { SignupClickTracker, TrackingScripts } from "./tracking";
import { OfferPopup } from "./offer-popup";
import { LanguageSuggestionBanner } from "./language-suggestion";

/** Header + <main> + footer + cookie consent for every marketing page. */
export function SiteChrome({ children }: { children: ReactNode }): React.JSX.Element {
  return (
    <CookieConsentProvider>
      <a href="#main" className="sr-only z-50 rounded-full bg-primary px-4 py-2 font-bold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </div>
      <TrackingScripts />
      <SignupClickTracker />
      <OfferPopup />
      <LanguageSuggestionBanner />
    </CookieConsentProvider>
  );
}
