import { Link } from "@tanstack/react-router";
import { ShieldCheck, LogIn, UserRound } from "lucide-react";

const NAV = [
  { href: "#demo", label: "Verdicts" },
  { href: "#product", label: "Product" },
  { href: "#how", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
];

export function SiteHeader(): React.JSX.Element {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2 text-xl font-black tracking-tight text-foreground sm:text-2xl">
          <ShieldCheck className="size-7 text-primary" />CARGOSCREEN
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-[15px] font-medium text-foreground/80 transition-colors hover:text-primary">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/login" className="hidden items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-bold text-foreground transition-colors hover:border-primary sm:inline-flex">
            <LogIn className="size-4" />Log in
          </Link>
          <Link to="/signup" className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 sm:px-5">
            <UserRound className="size-4" />Start free
          </Link>
        </div>
      </div>
    </header>
  );
}
