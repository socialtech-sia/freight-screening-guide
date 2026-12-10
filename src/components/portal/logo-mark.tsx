import { Link } from "@tanstack/react-router";
import { LogoSymbol } from "@/components/logo-symbol";
import { cn } from "@/lib/utils";

interface LogoMarkProps {
  isLight?: boolean;
}

export function LogoMark({ isLight = false }: LogoMarkProps): React.JSX.Element {
  return (
    <Link to="/{-$locale}" params={{}} aria-label="CargoScreen home" className={cn("flex items-center gap-2 text-lg font-black tracking-tight", isLight ? "text-background" : "text-foreground")}>
      <LogoSymbol tone={isLight ? "onDark" : "onLight"} />
      CARGOSCREEN
    </Link>
  );
}
