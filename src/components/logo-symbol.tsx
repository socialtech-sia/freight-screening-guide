import { cn } from "@/lib/utils";

const SIZES = { xs: "size-6", sm: "size-8", md: "size-9", lg: "size-10" } as const;

interface LogoSymbolProps {
  size?: keyof typeof SIZES;
  /** "onLight" for light backgrounds (dark shield), "onDark" for dark backgrounds (light shield). */
  tone?: "onLight" | "onDark";
  className?: string;
}

/** CargoScreen shield: a route arc crossing the shield, cleared by a check mark. */
export function LogoSymbol({ size = "md", tone = "onLight", className }: LogoSymbolProps): React.JSX.Element {
  const isDark = tone === "onDark";
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("shrink-0", SIZES[size], className)}>
      <path d="M16 2.2 27.4 6.3v8.6c0 7.1-4.7 12.6-11.4 14.9C9.3 27.5 4.6 22 4.6 14.9V6.3Z" className={isDark ? "fill-background" : "fill-foreground"} />
      <path d="M16 4.6 25 7.9v7c0 5.8-3.7 10.3-9 12.4V4.6Z" className={isDark ? "fill-foreground/8" : "fill-background/10"} />
      <path d="M7.6 19.6C11 12.4 17.4 9.2 24.6 9.6" fill="none" strokeWidth="1.3" strokeLinecap="round" strokeDasharray="0.1 2.6" className={isDark ? "stroke-foreground/35" : "stroke-background/45"} />
      <circle cx="24.6" cy="9.6" r="1.6" className="fill-primary" />
      <path d="m10.4 16.2 3.9 3.9 7.4-7.6" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="stroke-primary" />
    </svg>
  );
}
