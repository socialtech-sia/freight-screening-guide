// Generates public/robots.txt, sitemap-index.xml, sitemap-marketing.xml, llms.txt, site.webmanifest.
// Run before `vite build` (wired into the "build" script). Canonical host is always cargoscreen.eu.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUB = path.join(ROOT, "public");
const SITE = "https://cargoscreen.eu";
const LOCALES = ["en", "ru", "uk", "lv", "pl", "de", "lt", "et"];
const MARKETING = [
  ["/", "1.0", "weekly"], ["/product", "0.9", "monthly"], ["/pricing", "0.9", "monthly"], ["/data", "0.8", "weekly"],
  ["/for/customs-brokers", "0.8", "monthly"], ["/for/freight-forwarders", "0.8", "monthly"], ["/for/compliance-teams", "0.8", "monthly"],
  ["/about", "0.6", "yearly"], ["/contact", "0.6", "yearly"],
  ["/legal/terms", "0.3", "yearly"], ["/legal/privacy", "0.3", "yearly"], ["/legal/cookies", "0.3", "yearly"],
  ["/legal/refund", "0.3", "yearly"], ["/legal/disclaimer", "0.3", "yearly"],
];
const lastmod = process.env.SEO_LASTMOD || new Date().toISOString().slice(0, 10);
const lp = (l, p) => (l === "en" ? p : p === "/" ? `/${l}` : `/${l}${p}`);
const url = (l, p) => SITE + lp(l, p);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// --- sitemap-marketing.xml: every page × every locale, each with full hreflang set + x-default
let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;
for (const [p, prio, freq] of MARKETING) {
  const alts = LOCALES.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${url(a, p)}"/>`).join("\n") +
    `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${url("en", p)}"/>`;
  for (const l of LOCALES) xml += `  <url>\n    <loc>${url(l, p)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${prio}</priority>\n${alts}\n  </url>\n`;
}
xml += `  <url>\n    <loc>${SITE}/hs</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>\n</urlset>\n`;
fs.writeFileSync(path.join(PUB, "sitemap-marketing.xml"), xml);

// HS code sitemaps are intentionally not listed yet (generation is a separate, owner-approved slice).
fs.writeFileSync(path.join(PUB, "sitemap-index.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap>\n    <loc>${SITE}/sitemap-marketing.xml</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>\n</sitemapindex>\n`);
// /sitemap.xml mirrors the index so either well-known path works.
fs.copyFileSync(path.join(PUB, "sitemap-index.xml"), path.join(PUB, "sitemap.xml"));

// --- robots.txt: search + AI crawlers allowed; app/auth/api disallowed
const disallow = ["/app", "/login", "/signup", "/forgot-password", "/api"].map((d) => `Disallow: ${d}`).join("\n");
const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];
fs.writeFileSync(path.join(PUB, "robots.txt"),
  `# CargoScreen — https://cargoscreen.eu\nUser-agent: *\nAllow: /\n${disallow}\n\n# AI search and answer engines are welcome (see /llms.txt)\n` +
  aiBots.map((b) => `User-agent: ${b}`).join("\n") + `\nAllow: /\n${disallow}\n\nSitemap: ${SITE}/sitemap-index.xml\n`);

// --- llms.txt (https://llmstxt.org) from the English dictionary
const en = JSON.parse(fs.readFileSync(path.join(ROOT, "src/content/locales/en.json"), "utf8"));
const strip = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const faq = (en.home?.faq?.items ?? []).map((i) => `### ${strip(i.q)}\n${strip(i.a)}`).join("\n\n");
const seg = en.segments ?? {};
const llms = `# CargoScreen

> ${strip(en.home.meta.description)} CargoScreen is an informational tool by social.tech SIA (Rīga, Latvia; Reģ. nr. 40203514705) and does not constitute legal advice.

${strip(en.home.hero.sub)}

Primary sources: EU TARIC (daily distribution), EUR-Lex consolidated sanctions texts (Regulations 833/2014 and 765/2006), the EU Common High Priority List; party screening against EU, OFAC, UN and UK OFSI lists. Interface languages: English, Russian, Ukrainian, Latvian, Polish, German, Lithuanian, Estonian.

## Product
- [Product overview](${SITE}/product): screening, smart check, HS classification, batch, counterparty checks, dated PDF snapshots, wind-down windows, code profiles
- [Pricing](${SITE}/pricing): ${strip(en.pricing.meta.description)}
- [Data sources & methodology](${SITE}/data): ${strip(en.data.meta.description)}
- [HS code directory](${SITE}/hs): EU sanctions, export-control and tariff measures per HS / TARIC code

## Who it's for
- [Customs brokers](${SITE}/for/customs-brokers): ${strip(seg.customsBrokers?.meta?.description)}
- [Freight forwarders](${SITE}/for/freight-forwarders): ${strip(seg.freightForwarders?.meta?.description)}
- [Compliance teams](${SITE}/for/compliance-teams): ${strip(seg.complianceTeams?.meta?.description)}

## FAQ
${faq}

## Company & legal
- [About](${SITE}/about): ${strip(en.about.meta.description)}
- [Contact](${SITE}/contact): info@cargoscreen.eu
- [Disclaimer](${SITE}/legal/disclaimer)
- [Terms of use](${SITE}/legal/terms)
- [Privacy policy](${SITE}/legal/privacy)

## Optional
- Localized versions: ${LOCALES.filter((l) => l !== "en").map((l) => `${SITE}/${l}`).join(", ")}
`;
fs.writeFileSync(path.join(PUB, "llms.txt"), llms);

// --- web app manifest
fs.writeFileSync(path.join(PUB, "site.webmanifest"), JSON.stringify({
  name: "CargoScreen", short_name: "CargoScreen", description: strip(en.home.meta.description),
  start_url: "/", scope: "/", display: "browser", background_color: "#ffffff", theme_color: "#279936", lang: "en",
  icons: [
    { src: "/favicon-192.png", sizes: "192x192", type: "image/png" },
    { src: "/favicon-512.png", sizes: "512x512", type: "image/png" },
  ],
}, null, 2) + "\n");
console.log(`seo files: ${MARKETING.length * LOCALES.length + 1} sitemap urls, lastmod ${lastmod}`);
