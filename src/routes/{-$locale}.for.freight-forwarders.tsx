import { createFileRoute } from "@tanstack/react-router";
import { toLocale } from "@/lib/i18n";
import { SegmentPage, segmentHead } from "@/components/site/segment-page";

export const Route = createFileRoute("/{-$locale}/for/freight-forwarders")({
  head: ({ params }) => segmentHead("freightForwarders", toLocale(params.locale)),
  component: () => <SegmentPage seg="freightForwarders" />,
});
