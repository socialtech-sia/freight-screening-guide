import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MailCheck } from "lucide-react";
import { AuthLayout } from "@/components/portal/auth-layout";
import { Field, PrimaryButton, TextInput } from "@/components/portal/form-controls";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset password — CargoScreen" },
      { name: "robots", content: "noindex,nofollow" },
      { name: "description", content: "Get a link to reset your CargoScreen password." },
      { property: "og:title", content: "Reset password — CargoScreen" },
      { property: "og:description", content: "Reset your CargoScreen password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ForgotPage,
});

function ForgotPage(): React.JSX.Element {
  const [isSent, setIsSent] = useState(false);
  return (
    <AuthLayout title="Reset password" subtitle="We'll email you a link to set a new one.">
      {isSent ? (
        <div className="rounded-2xl bg-success/10 p-5 text-sm text-foreground"><MailCheck className="mb-2 size-6 text-success" />Check your inbox — a reset link is on its way.</div>
      ) : (
        <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setIsSent(true); }}>
          <Field label="Email"><TextInput type="email" placeholder="you@company.eu" required /></Field>
          <PrimaryButton className="w-full">Send reset link</PrimaryButton>
        </form>
      )}
      <p className="mt-8 text-center text-sm text-muted-foreground"><Link to="/login" className="font-bold text-primary">Back to sign in</Link></p>
    </AuthLayout>
  );
}
