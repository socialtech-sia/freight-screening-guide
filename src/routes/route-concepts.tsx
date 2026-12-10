import { createFileRoute, redirect } from "@tanstack/react-router";

// Retired comparison page: 301 to the route-map section on the home page.
export const Route = createFileRoute("/route-concepts")({
  beforeLoad: () => { throw redirect({ href: "/#global-routes", statusCode: 301 }); },
});
