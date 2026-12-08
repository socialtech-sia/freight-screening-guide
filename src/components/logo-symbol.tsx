import logoAsset from "@/assets/cargoscreen-logo-white.png.asset.json";
import { cn } from "@/lib/utils";

const SIZES = {
  xs: { box: "size-6 rounded-md", image: "size-4" },
  sm: { box: "size-8 rounded-lg", image: "size-5" },
  md: { box: "size-9 rounded-xl", image: "size-7" },
  lg: { box: "size-10 rounded-xl", image: "size-7" },
} as const;

interface LogoSymbolProps {
  size?: keyof typeof SIZES;
  className?: string;
}

export function LogoSymbol({ size = "md", className }: LogoSymbolProps): React.JSX.Element {
  const classes = SIZES[size];
  return (
    <span className={cn("grid shrink-0 place-items-center bg-primary text-primary-foreground shadow-lg shadow-primary/25", classes.box, className)}>
      <img src={logoAsset.url} alt="" width="640" height="640" className={classes.image} />
    </span>
  );
}
