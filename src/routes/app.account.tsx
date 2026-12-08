import { createFileRoute } from "@tanstack/react-router";
import { UserRound, CreditCard, Users } from "lucide-react";
import { GlassCard } from "@/components/portal/glass-card";
import { PageBody, PageHeader } from "@/components/portal/portal-shell";
import { PageTabs, type TabItem } from "@/components/portal/page-tabs";
import { portalHead } from "@/components/portal/portal-head";
import { CountrySelect, Field, PrimaryButton, TextInput } from "@/components/portal/form-controls";
import { BillingPanel } from "@/components/portal/billing-panel";
import { TeamPanel } from "@/components/portal/team-panel";

type Tab = "profile" | "billing" | "team";
const TABS: TabItem<Tab>[] = [
  { id: "profile", label: "Profile", Icon: UserRound },
  { id: "billing", label: "Plan & billing", Icon: CreditCard },
  { id: "team", label: "Team", Icon: Users },
];

export const Route = createFileRoute("/app/account")({
  validateSearch: (search: Record<string, unknown>): { tab?: Tab } => {
    const t = search["tab"];
    return t === "billing" || t === "team" ? { tab: t } : {};
  },
  head: () => portalHead("Account", "Your profile, plan, invoices and team."),
  component: AccountPage,
});

function AccountPage(): React.JSX.Element {
  const { tab = "profile" } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <>
      <PageHeader title="Account" description="Profile, plan and billing, and who on your team has access." />
      <div className="mb-6 shrink-0"><PageTabs tabs={TABS} active={tab} onChange={(id) => void navigate({ search: id === "profile" ? {} : { tab: id } })} /></div>
      <PageBody>
      {tab === "profile" && <ProfilePanel />}
      {tab === "billing" && <BillingPanel />}
      {tab === "team" && <TeamPanel />}
      </PageBody>
    </>
  );
}

function ProfilePanel(): React.JSX.Element {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <GlassCard title="Personal details">
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <Field label="Full name"><TextInput defaultValue="Arturs Taranda" /></Field>
          <Field label="Email"><TextInput type="email" defaultValue="admin@socialtech.lv" /></Field>
          <Field label="Phone"><TextInput defaultValue="+371 20042830" /></Field>
          <Field label="Language"><select className="h-12 w-full rounded-2xl border border-border bg-background/70 px-4 text-sm"><option>English</option><option>Latviešu</option><option>Русский</option></select></Field>
          <Field label="Company"><TextInput defaultValue="social.tech SIA" /></Field>
          <Field label="Country"><CountrySelect defaultValue="LV" /></Field>
          <div className="sm:col-span-2"><PrimaryButton>Save changes</PrimaryButton></div>
        </form>
      </GlassCard>
      <GlassCard title="Security">
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <Field label="Current password"><TextInput type="password" /></Field>
          <Field label="New password"><TextInput type="password" /></Field>
          <PrimaryButton className="w-full">Update password</PrimaryButton>
        </form>
      </GlassCard>
    </div>
  );
}
