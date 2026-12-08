import lightAsset from "@/assets/cargoscreen-logo-shield-light.png.asset.json";
import darkAsset from "@/assets/cargoscreen-logo-shield-dark.png.asset.json";
import { cn } from "@/lib/utils";

const SIZES = { xs: "size-6", sm: "size-8", md: "size-9", lg: "size-10" } as const;

interface LogoSymbolProps {
  size?: keyof typeof SIZES;
  /** "onLight" for light backgrounds (charcoal half), "onDark" for dark backgrounds (light half). */
  tone?: "onLight" | "onDark";
  className?: string;
}

/** CargoScreen shield logo chosen by the owner. */
export function LogoSymbol({ size = "md", tone = "onLight", className }: LogoSymbolProps): React.JSX.Element {
  const src = tone === "onDark" ? darkAsset.url : lightAsset.url;
  return <img src={src} alt="" width="512" height="512" className={cn("shrink-0 object-contain", SIZES[size], className)} />;
}
