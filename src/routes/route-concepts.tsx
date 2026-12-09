import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/route-concepts")({
  beforeLoad: () => { throw redirect({ to: "/", hash: "global-routes", statusCode: 301 }); },
  head: () => ({ meta: [
    { title: "Global route screening — CargoScreen" },
    { name: "description", content: "CargoScreen global route screening with a full-width world map." },
    { property: "og:title", content: "Global route screening — CargoScreen" },
    { property: "og:description", content: "Understand every border on a shipment route." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
});
