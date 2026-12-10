export function portalHead(title: string, description: string): { meta: Array<Record<string, string>> } {
  const full = `${title} — CargoScreen`;
  return {
    meta: [
      { title: full },
      { name: "robots", content: "noindex,nofollow" },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
