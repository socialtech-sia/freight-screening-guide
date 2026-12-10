import { createFileRoute } from "@tanstack/react-router";
import { toLocale } from "@/lib/i18n";
import { LegalMarkdown, legalHead } from "@/components/site/legal-page";

export const Route = createFileRoute("/{-$locale}/legal/refund")({
  head: ({ params }) => legalHead("refund", toLocale(params.locale)),
  component: () => <LegalMarkdown doc="refund" />,
});
