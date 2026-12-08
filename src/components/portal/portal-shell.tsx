import { useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { LayoutGrid, ShieldCheck, Barcode, Bell, History, UserRound, Shield, LogOut, Menu, X, CircleCheck, Users, Languages } from "lucide-react";
import { LogoMark } from "./logo-mark";

const NAV = [
  { to: "/app", label: "Dashboard", Icon: LayoutGrid, exact: true },
  { to: "/app/screening", label: "Screening", Icon: ShieldCheck, exact: false },
  { to: "/app/codes", label: "Codes", Icon: Barcode, exact: false },
  { to: "/app/watchlist", label: "Watchlist", Icon: Bell, exact: false },
  { to: "/app/history", label: "History", Icon: History, exact: false },
  { to: "/app/account", label: "Account", Icon: UserRound, exact: false },
  { to: "/app/admin", label: "Admin", Icon: Shield, exact: false },
] as const;

function Sidebar({ onNavigate }: { onNavigate: () => void }): React.JSX.Element {
  const navigate = useNavigate();
  return (
    <div className="glass-dark relative flex h-full flex-col overflow-hidden bg-foreground p-4 text-background">
      <div className="pointer-events-none absolute -left-20 top-40 size-64 rounded-full bg-primary/25 blur-3xl" />
      <div className="relative px-2 py-3"><LogoMark isLight /></div>
      <nav className="relative mt-8 space-y-1">
        {NAV.map((n) => (
          <Link key={n.to} to={n.to} onClick={onNavigate} activeOptions={{ exact: n.exact }}
            className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-background/65 transition hover:bg-background/8 hover:text-background data-[status=active]:bg-primary data-[status=active]:text-primary-foreground data-[status=active]:shadow-lg data-[status=active]:shadow-primary/30">
            <n.Icon className="size-[18px]" />{n.label}
          </Link>
        ))}
      </nav>
      <div className="glass-panel relative mt-auto rounded-3xl p-4">
        <p className="text-xs text-background/55">Signed in as</p>
        <p className="truncate text-sm font-bold">admin@socialtech.lv</p>
        <p className="mt-2 inline-flex rounded-full bg-primary/20 px-2.5 py-1 text-xs font-bold text-primary">CargoScreen Team</p>
        <button type="button" onClick={() => navigate({ to: "/login" })} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-background/15 py-2.5 text-sm font-semibold transition hover:bg-background/10">
          <LogOut className="size-4" />Sign out
        </button>
      </div>
    </div>
  );
}

interface PortalShellProps {
  children: ReactNode;
}

export function PortalShell({ children }: PortalShellProps): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-surface">
      <div className="pointer-events-none fixed right-[-10%] top-[-10%] size-[520px] rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none fixed bottom-[-15%] left-[30%] size-[420px] rounded-full bg-warning/12 blur-3xl" />
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 p-3 lg:block">
        <div className="h-full overflow-hidden rounded-[2rem]"><Sidebar onNavigate={() => undefined} /></div>
      </aside>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85%]"><Sidebar onNavigate={() => setIsOpen(false)} /></div>
          <button type="button" aria-label="Close" onClick={() => setIsOpen(false)} className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-background text-foreground"><X className="size-5" /></button>
        </div>
      )}
      <div className="relative lg:pl-72">
        <div className="flex items-center gap-3 px-3 pt-3 sm:px-6 lg:hidden">
          <button type="button" aria-label="Open menu" onClick={() => setIsOpen(true)} className="grid size-10 place-items-center rounded-full bg-foreground text-background"><Menu className="size-5" /></button>
          <LogoMark />
        </div>
        <main className="mx-auto max-w-7xl px-3 pb-16 pt-5 sm:px-6 lg:flex lg:h-screen lg:flex-col lg:pb-0">{children}</main>
      </div>
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function PageHeader({ title, description, action }: PageHeaderProps): React.JSX.Element {
  return (
    <div className="mb-4 grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
      <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
        <h1 className="shrink-0 text-2xl font-black tracking-tight text-foreground">{title}</h1>
        <p className="truncate text-sm text-muted-foreground" title={description}>{description}</p>
      </div>
      {action}
    </div>
  );
}

interface PageBodyProps {
  children: ReactNode;
}

/** The only part of a portal page that scrolls on desktop; title and tabs stay in place. */
export function PageBody({ children }: PageBodyProps): React.JSX.Element {
  return <div className="lg:-mx-3 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:px-3 lg:pb-16">{children}</div>;
}

/** Status island shown on the dashboard only. */
export function PortalTopBar(): React.JSX.Element {
  return (
    <div className="glass-panel mb-6 flex h-16 shrink-0 items-center justify-between gap-3 rounded-full px-3 sm:px-5">
      <div className="flex items-center gap-2 text-xs font-semibold sm:gap-4 sm:text-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-success/12 px-3 py-1.5 text-success"><CircleCheck className="size-4" />Data fresh</span>
        <span className="hidden items-center gap-1.5 text-muted-foreground sm:inline-flex"><Users className="size-4" />4 / 5 seats</span>
        <span className="hidden items-center gap-1.5 text-muted-foreground sm:inline-flex"><Languages className="size-4" />EN</span>
      </div>
      <Link to="/app/account" className="flex items-center gap-2 rounded-full py-1 pl-1 pr-1 sm:pr-4">
        <span className="grid size-9 place-items-center rounded-full bg-primary text-sm font-black text-primary-foreground">AT</span>
        <span className="hidden text-sm font-semibold text-foreground md:block">admin@socialtech.lv</span>
      </Link>
    </div>
  );
}
