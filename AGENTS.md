<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Landing sections live in src/components/landing/, one file each; why: keep files under 200 lines.
- Landing feature miniatures reuse the portal VerdictBadge and screening-engine demo explanations; why: labels, icons and sample verdicts stay consistent with the system.
- The Inside CargoScreen introduction is composed in screening-showcase.tsx, followed by Batch and Smart check rows in product-showcase.tsx; why: keep the large screen/report composition separate from compact feature explanations.
- Portal (signed-in area) lives under src/routes/app.*.tsx with shared parts in src/components/portal/; why: frontend-only concept, separate from landing.
- Portal uses mock data from src/lib/portal-data.ts and no backend; sign-in just navigates to /app; why: user asked for UI concept only, no database.
- Screening verdict explanations (per-country check, rules, next actions) come from src/lib/screening-engine.ts; Screening tab parts live in src/components/portal/screening/; why: one demo rule source shared by all screening modes.
- The logo is the owner-supplied shield image (light/dark asset pair) in src/components/logo-symbol.tsx with tone="onLight"/"onDark"; why: one crisp mark that adapts to light and dark backgrounds.
- Portal pages wrap content below PageHeader/tabs in PageBody, the only desktop scroll area; the status island (PortalTopBar) shows on the dashboard only; why: titles and tabs stay in place.

- All screening verdict symbols come from src/components/verdict-icons.tsx; VerdictBadge owns equal-sized vivid list labels; why: one shield standard across landing and portal.

- Global route screening uses the chosen full-bleed background map in globe-section.tsx; /route-concepts redirects to the landing section; why: retire the comparison without breaking its old link.
- Route maps use public-domain Natural Earth land paths, thin brand-green arcs and the owner-supplied dark shield animated with SVG animateMotion; pause offscreen/hidden and for reduced motion, never add zoom, pan or a toolbar; why: decorative travel must not intercept page scrolling.

- Nomenclature design alternatives live in src/components/landing/nomenclature-concepts/ and /nomenclature-concepts; keep the landing unchanged until the owner chooses a variant, because this page is a comparison only.
