import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SITE } from "@/content/site";
import { toLocale, unlocalize, useDict } from "@/lib/i18n";
import { organizationLd, websiteLd } from "@/lib/seo";
import { SiteChrome } from "@/components/site/site-chrome";
import { LLink } from "@/components/site/llink";

function NotFoundComponent() {
  const d = useDict().common.notFound;
  return (
    <SiteChrome>
      <section className="mx-auto max-w-xl px-6 py-32 text-center">
        <p className="text-7xl font-extrabold text-primary">{d.code}</p>
        <h1 className="mt-4 text-3xl font-extrabold text-foreground">{d.title}</h1>
        <p className="mt-3 text-muted-foreground">{d.subtitle}</p>
        <LLink to="/" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground hover:bg-primary/90">{d.home}</LLink>
      </section>
    </SiteChrome>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const d = useDict().common.errorBoundary;
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">{d.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{d.body}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={() => { router.invalidate(); reset(); }} className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-primary/90">{d.retry}</button>
          <a href="/" className="inline-flex items-center justify-center rounded-full border border-input bg-background px-4 py-2 text-sm font-bold text-foreground hover:bg-accent">{d.home}</a>
        </div>
      </div>
    </div>
  );
}

const UMAMI_SRC = import.meta.env["VITE_UMAMI_SRC"] as string | undefined;
const UMAMI_ID = import.meta.env["VITE_UMAMI_WEBSITE_ID"] as string | undefined;

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // Sitewide safe defaults only. Every content route sets its own title, description, canonical,
  // robots, hreflang, Open Graph and Twitter tags through pageHead() in src/lib/seo.ts.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#279936" },
      { name: "author", content: SITE.legalEntity },
      { name: "google-site-verification", content: "9QwMIx6esB-fwtMH0MhvDW6NFpynDa5n_VVp68SNQbQ" },
      { name: "format-detection", content: "telephone=no" },
    ],
    links: [
      { rel: "preload", href: "/fonts/montserrat-latin.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-16.png", type: "image/png", sizes: "16x16" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(organizationLd()) },
      { type: "application/ld+json", children: JSON.stringify(websiteLd()) },
      // Self-hosted Umami (cookieless, no consent needed): enabled when both build-time vars are set.
      ...(UMAMI_SRC && UMAMI_ID ? [{ src: UMAMI_SRC, defer: true, "data-website-id": UMAMI_ID }] : []),
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  // <html lang> follows the locale segment of the current URL.
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const seg = pathname.split("/")[1];
  const lang = unlocalize(pathname) !== pathname ? toLocale(seg) : "en";
  return (
    <html lang={lang}>
      <head>
        <HeadContent />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
