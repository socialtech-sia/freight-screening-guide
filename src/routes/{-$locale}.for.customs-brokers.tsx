import { createFileRoute } from "@tanstack/react-router";
import { toLocale } from "@/lib/i18n";
import { SegmentPage, segmentHead } from "@/components/site/segment-page";

export const Route = createFileRoute("/{-$locale}/for/customs-brokers")({
  head: ({ params }) => segmentHead("customsBrokers", toLocale(params.locale)),
  component: () => <SegmentPage seg="customsBrokers" />,
});
