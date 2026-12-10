import { createFileRoute } from "@tanstack/react-router";
import { toLocale } from "@/lib/i18n";
import { LegalMarkdown, legalHead } from "@/components/site/legal-page";

export const Route = createFileRoute("/{-$locale}/legal/privacy")({
  head: ({ params }) => legalHead("privacy", toLocale(params.locale)),
  component: () => <LegalMarkdown doc="privacy" />,
});
