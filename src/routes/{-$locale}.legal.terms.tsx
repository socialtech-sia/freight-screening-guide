import { createFileRoute } from "@tanstack/react-router";
import { toLocale } from "@/lib/i18n";
import { LegalMarkdown, legalHead } from "@/components/site/legal-page";

export const Route = createFileRoute("/{-$locale}/legal/terms")({
  head: ({ params }) => legalHead("terms", toLocale(params.locale)),
  component: () => <LegalMarkdown doc="terms" />,
});
