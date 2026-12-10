import { createFileRoute, Outlet } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal/portal-shell";

export const Route = createFileRoute("/app")({
  head: () => ({ meta: [{ name: "robots", content: "noindex,nofollow" }] }),
  component: AppLayout,
});

function AppLayout(): React.JSX.Element {
  return <PortalShell><Outlet /></PortalShell>;
}
