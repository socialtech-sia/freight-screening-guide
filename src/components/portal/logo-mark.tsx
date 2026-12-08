import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoMarkProps {
  isLight?: boolean;
}

export function LogoMark({ isLight = false }: LogoMarkProps): React.JSX.Element {
  return (
    <Link to="/" className={cn("flex items-center gap-2 text-lg font-black tracking-tight", isLight ? "text-background" : "text-foreground")}>
      <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
        <ShieldCheck className="size-5" />
      </span>
      CARGOSCREEN
    </Link>
  );
}
