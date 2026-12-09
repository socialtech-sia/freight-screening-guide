import type { SVGProps } from "react";

interface VerdictIconProps extends SVGProps<SVGSVGElement> {
  className?: string;
}

const SHIELD = "M24 4 40 10v12c0 10.5-6.8 18.6-16 22-9.2-3.4-16-11.5-16-22V10L24 4Z";

/** Clear to ship: shield with a route that ends in a check mark. */
export function ClearIcon(props: VerdictIconProps): React.JSX.Element {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <path d={SHIELD} fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M16 24.5 21.5 30 32.5 18" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="13" cy="13" r="1.6" fill="currentColor" />
    </svg>
  );
}

/** Review required: shield with a scan bracket and an exclamation mark. */
export function ReviewIcon(props: VerdictIconProps): React.JSX.Element {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <path d={SHIELD} fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeDasharray="5 3.5" />
      <path d="M24 15v11" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="24" cy="32.5" r="2.3" fill="currentColor" />
    </svg>
  );
}

/** Do not ship: shield crossed by a barrier bar. */
export function BlockIcon(props: VerdictIconProps): React.JSX.Element {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <path d={SHIELD} fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M17.5 17.5 30.5 30.5M30.5 17.5 17.5 30.5" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
