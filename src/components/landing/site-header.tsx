import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { LogIn, UserRound } from "lucide-react";
import { LogoSymbol } from "@/components/logo-symbol";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "#product", label: "Product" },
  { href: "#how", label: "How it works" },
  { href: "#global-routes", label: "Global routes" },
  { href: "#demo", label: "Verdicts" },
  { href: "#pricing", label: "Pricing" },
];

export function SiteHeader(): React.JSX.Element {
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const onScroll = (): void => setIsCompact(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("sticky top-0 z-40 transition-all duration-500 ease-out motion-reduce:transition-none", isCompact ? "px-3 pt-2 sm:px-6" : "px-0 pt-0")}>
      <div className={cn(
        "mx-auto flex items-center justify-between gap-4 transition-all duration-500 ease-out motion-reduce:transition-none",
        isCompact
          ? "h-14 max-w-6xl rounded-full border border-border/70 bg-background/80 px-3 shadow-[0_16px_45px_-24px_color-mix(in_oklab,var(--foreground)_45%,transparent)] backdrop-blur-xl sm:px-4"
          : "h-20 max-w-7xl border-b border-border/60 bg-background/90 px-4 backdrop-blur sm:px-6",
      )}>
        <a href="#top" aria-label="CargoScreen — back to top" className={cn("flex items-center gap-2 font-black tracking-tight text-foreground transition-all duration-500", isCompact ? "text-lg sm:text-xl" : "text-xl sm:text-2xl")}>
          <LogoSymbol size={isCompact ? "sm" : "lg"} className="transition-all duration-500 ease-out motion-reduce:transition-none" />CARGOSCREEN
        </a>
        <nav className={cn("hidden items-center transition-all duration-500 lg:flex", isCompact ? "gap-6" : "gap-8")}>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-[15px] font-medium text-foreground/80 transition-colors hover:text-primary">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/login" className={cn("hidden items-center gap-2 rounded-full border border-border text-sm font-bold text-foreground transition-all duration-500 hover:border-primary sm:inline-flex", isCompact ? "px-4 py-2" : "px-5 py-2.5")}>
            <LogIn className="size-4" />Log in
          </Link>
          <Link to="/signup" className={cn("inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary text-sm font-bold text-primary-foreground transition-all duration-500 hover:bg-primary/90", isCompact ? "px-4 py-2" : "px-4 py-2.5 sm:px-5")}>
            <UserRound className="size-4" />Start free
          </Link>
        </div>
      </div>
    </header>
  );
}
