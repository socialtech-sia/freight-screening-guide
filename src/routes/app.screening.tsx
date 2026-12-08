import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Sheet, Sparkles } from "lucide-react";
import { PageBody, PageHeader } from "@/components/portal/portal-shell";
import { PageTabs, type TabItem } from "@/components/portal/page-tabs";
import { portalHead } from "@/components/portal/portal-head";
import { ScreeningWizard } from "@/components/portal/screening/screening-wizard";
import { BatchScreening } from "@/components/portal/screening/batch-screening";
import { SmartCheck } from "@/components/portal/smart-check";

type Tab = "code" | "batch" | "smart";
const TABS: TabItem<Tab>[] = [
  { id: "code", label: "By code", Icon: ShieldCheck },
  { id: "batch", label: "Batch screening", Icon: Sheet },
  { id: "smart", label: "Smart check", Icon: Sparkles },
];

export const Route = createFileRoute("/app/screening")({
  validateSearch: (search: Record<string, unknown>): { tab?: Tab } => {
    const t = search["tab"];
    return t === "batch" || t === "smart" ? { tab: t } : {};
  },
  head: () => portalHead("Screening", "Screen a commodity code against the whole route."),
  component: ScreeningPage,
});

function ScreeningPage(): React.JSX.Element {
  const { tab = "code" } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <>
      <PageHeader title="Screening" description="Tell us what you ship and where. You get a verdict per country, the rules behind it and what to do next." />
      <div className="mb-6 shrink-0"><PageTabs tabs={TABS} active={tab} onChange={(id) => void navigate({ search: id === "code" ? {} : { tab: id } })} /></div>
      <PageBody>
      {tab === "code" && <ScreeningWizard />}
      {tab === "batch" && <BatchScreening />}
      {tab === "smart" && <SmartCheck />}
      </PageBody>
    </>
  );
}
