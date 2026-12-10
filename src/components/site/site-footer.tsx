import { Mail } from "lucide-react";
import { LogoSymbol } from "@/components/logo-symbol";
import { SITE, fmt } from "@/content/site";
import { useDict } from "@/lib/i18n";
import { useCookieSettings } from "./cookie-consent";
import { LLink } from "./llink";

export function SiteFooter(): React.JSX.Element {
  const d = useDict();
  const f = d.common.footer;
  const { openSettings } = useCookieSettings();
  const product = [
    { to: "/product", label: f.links.features },
    { to: "/pricing", label: f.links.pricing },
    { to: "/data", label: f.links.data },
    { to: "/hs", label: f.links.hsDirectory },
    { to: "/about", label: f.links.about },
  ];
  const legal = [
    { to: "/legal/terms", label: f.links.terms },
    { to: "/legal/privacy", label: f.links.privacy },
    { to: "/legal/cookies", label: f.links.cookies },
    { to: "/legal/refund", label: f.links.refund },
    { to: "/legal/disclaimer", label: f.links.disclaimer },
  ];
  const linkCls = "text-sm text-muted-foreground hover:text-primary";
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <LLink to="/" className="flex items-center gap-2 text-lg font-black text-foreground"><LogoSymbol size="xs" />CARGOSCREEN</LLink>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{f.tagline}</p>
        </div>
        <nav aria-labelledby="footer-product">
          <h2 id="footer-product" className="text-sm font-bold uppercase tracking-wider text-foreground">{f.columns.product}</h2>
          <ul className="mt-4 space-y-2.5">{product.map((l) => <li key={l.to}><LLink to={l.to} className={linkCls}>{l.label}</LLink></li>)}</ul>
        </nav>
        <nav aria-labelledby="footer-legal">
          <h2 id="footer-legal" className="text-sm font-bold uppercase tracking-wider text-foreground">{f.columns.legal}</h2>
          <ul className="mt-4 space-y-2.5">
            {legal.map((l) => <li key={l.to}><LLink to={l.to} className={linkCls}>{l.label}</LLink></li>)}
            <li><button type="button" onClick={openSettings} className={linkCls}>{f.links.cookieSettings}</button></li>
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">{f.columns.contact}</h2>
          <ul className="mt-4 space-y-2.5">
            <li><a href={`mailto:${SITE.supportEmail}`} className={`${linkCls} inline-flex items-center gap-2`}><Mail className="size-4" aria-hidden />{SITE.supportEmail}</a></li>
            <li><LLink to="/contact" className={linkCls}>{f.links.contactForm}</LLink></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl space-y-3 px-6 py-8 text-xs leading-relaxed text-muted-foreground">
          <p role="note">{d.disclaimers.D1}</p>
          <p>{fmt(f.productOf, { year: 2026 })}</p>
        </div>
      </div>
    </footer>
  );
}
