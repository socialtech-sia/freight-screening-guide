// Legal documents: verbatim markdown extracted from the live site (src/content/legal/<locale>/*.md).
import { Marked, type Tokens } from "marked";
import { dictionaries } from "@/content";
import type { Locale } from "@/content/site";

export type LegalDoc = "terms" | "privacy" | "cookies" | "refund";
const FILE: Record<LegalDoc, string> = {
  terms: "LEGAL_01_terms_of_use.md",
  privacy: "LEGAL_02_privacy_policy.md",
  cookies: "LEGAL_03_cookie_policy.md",
  refund: "LEGAL_04_refund_policy.md",
};

const files = import.meta.glob("/src/content/legal/*/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export function legalMarkdown(doc: LegalDoc, locale: Locale): string {
  return files[`/src/content/legal/${locale}/${FILE[doc]}`] ?? files[`/src/content/legal/en/${FILE[doc]}`] ?? "";
}

const slug = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

export interface RenderedLegal { title: string; html: string; toc: { id: string; text: string }[]; excerpt: string }

export function renderLegal(md: string): RenderedLegal {
  const toc: { id: string; text: string }[] = [];
  let title = "";
  const m = new Marked({ gfm: true });
  m.use({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Heading["tokens"]) => string } }, { tokens, depth, text }: Tokens.Heading) {
        const inner = this.parser.parseInline(tokens);
        if (depth === 1) { title = text; return `<h1 class="legal-title">${inner}</h1>\n`; }
        const id = slug(text);
        if (depth === 2) toc.push({ id, text });
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
      },
    },
  });
  const html = (m.parse(md) as string)
    .replace(/<table>/g, '<div class="legal-table"><table>')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" rel="noopener noreferrer"');
  // First prose paragraph after the header block, for the meta description fallback.
  const para = md.split(/\n\s*\n/).map((p) => p.trim()).find((p) => p.length > 80 && !/^(#|\*\*|\||-|>)/.test(p)) ?? "";
  const plain = para.replace(/[*_`[\]]|\([^)]*\)/g, "").replace(/\s+/g, " ");
  const excerpt = plain.length > 155 ? plain.slice(0, plain.lastIndexOf(" ", 152)) + "…" : plain;
  return { title, html, toc, excerpt };
}

/** Title/description per doc: the live dictionary meta where it exists, else the document itself. */
export function legalMeta(doc: LegalDoc, locale: Locale): { title: string; description: string } {
  const l = dictionaries[locale].legal;
  if (doc !== "refund") return l[doc].meta;
  const r = renderLegal(legalMarkdown("refund", locale));
  return { title: r.title, description: r.excerpt };
}
