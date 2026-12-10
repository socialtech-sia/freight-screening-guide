import { forwardRef, type AnchorHTMLAttributes } from "react";
import { Link } from "@tanstack/react-router";
import { lp, useLocale } from "@/lib/i18n";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string; activeProps?: { className?: string } };

/** Locale-aware link: internal paths get the current locale prefix and client navigation;
 *  absolute URLs (app., EUR-Lex, mailto) render as plain anchors. Both are real <a href>. */
export const LLink = forwardRef<HTMLAnchorElement, Props>(function LLink({ to, activeProps, ...rest }, ref) {
  const locale = useLocale();
  if (/^(https?:|mailto:)/.test(to)) {
    const external = to.startsWith("http") && !to.includes("cargoscreen.eu");
    return <a ref={ref} href={to} {...(external ? { rel: "noopener noreferrer" } : {})} {...rest} />;
  }
  if (to.startsWith("#")) return <a ref={ref} href={to} {...rest} />;
  // Router Link typing is route-literal and exactOptional-strict; paths here are computed strings.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const linkProps: any = { ...rest, to: lp(locale, to), activeOptions: { exact: true }, ...(activeProps ? { activeProps } : {}) };
  return <Link ref={ref} {...linkProps} />;
});
