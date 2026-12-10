import { useState, type FormEvent } from "react";
import { CircleAlert, CircleCheck, Send } from "lucide-react";
import { useDict } from "@/lib/i18n";
import { LeadSubmitError, submitLead } from "@/lib/submit-lead";
import { cn } from "@/lib/utils";

const MAX = 2000;
const MIN = 10;
type Field = "name" | "company" | "email" | "message";
type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; title: string; body: string };

export function ContactForm(): React.JSX.Element {
  const f = useDict().contact.form;
  const [v, setV] = useState({ name: "", company: "", email: "", role: "", message: "", website: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function validate(): Partial<Record<Field, string>> {
    const e: Partial<Record<Field, string>> = {};
    if (!v.name.trim()) e.name = f.required;
    if (!v.company.trim()) e.company = f.required;
    if (!v.email.trim()) e.email = f.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = f.invalidEmail;
    if (!v.message.trim()) e.message = f.required;
    else if (v.message.trim().length < MIN) e.message = f.tooShort;
    else if (v.message.length > MAX) e.message = f.tooLong.replace("{max}", String(MAX));
    return e;
  }

  async function onSubmit(ev: FormEvent): Promise<void> {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) { setStatus({ kind: "error", title: f.errorTitle, body: f.fixErrors }); return; }
    setStatus({ kind: "sending" });
    try {
      await submitLead({ ...v, role: v.role || undefined, source_page: window.location.pathname } as never);
      setStatus({ kind: "sent" });
    } catch (err) {
      const rl = err instanceof LeadSubmitError && err.kind === "rate_limited";
      setStatus({ kind: "error", title: rl ? f.rateLimitedTitle : f.errorTitle, body: rl ? f.rateLimited : f.error });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="glass-panel rounded-3xl p-8 text-center">
        <CircleCheck className="mx-auto size-10 text-primary" aria-hidden />
        <h2 className="mt-4 text-2xl font-extrabold">{f.successTitle}</h2>
        <p className="mt-2 text-muted-foreground">{f.success}</p>
        <button type="button" className="mt-6 rounded-full border border-border px-5 py-2.5 text-sm font-bold hover:border-primary" onClick={() => { setV({ name: "", company: "", email: "", role: "", message: "", website: "" }); setStatus({ kind: "idle" }); }}>{f.sendAnother}</button>
      </div>
    );
  }

  const input = "mt-1.5 w-full rounded-2xl border border-input bg-background px-4 py-3 text-base outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30";
  const fieldErr = (k: Field) => errors[k] && <p id={`${k}-err`} className="mt-1 text-sm text-destructive">{errors[k]}</p>;
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  return (
    <form noValidate onSubmit={onSubmit} className="glass-panel space-y-5 rounded-3xl p-7 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {(["name", "company"] as const).map((k) => (
          <div key={k}>
            <label htmlFor={k} className="text-sm font-bold">{f[k]}</label>
            <input id={k} name={k} autoComplete={k === "name" ? "name" : "organization"} required value={v[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} className={input} />
            {fieldErr(k)}
          </div>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="text-sm font-bold">{f.email}</label>
          <input id="email" name="email" type="email" autoComplete="email" required value={v.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} className={input} />
          {fieldErr("email")}
        </div>
        <div>
          <label htmlFor="role" className="text-sm font-bold">{f.role}</label>
          <select id="role" name="role" value={v.role} onChange={set("role")} className={input}>
            <option value="">—</option>
            {f.roles.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-bold">{f.message}</label>
        <textarea id="message" name="message" rows={6} maxLength={MAX} required value={v.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={`message-count${errors.message ? " message-err" : ""}`} className={input} />
        <p id="message-count" className="mt-1 text-right text-xs text-muted-foreground">{f.charCount.replace("{count}", String(v.message.length)).replace("{max}", String(MAX))}</p>
        {fieldErr("message")}
      </div>
      {/* Honeypot: humans never see or fill this. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
      </div>
      {status.kind === "error" && (
        <div role="alert" className="flex gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm">
          <CircleAlert className="size-5 shrink-0 text-destructive" aria-hidden />
          <div><p className="font-bold">{status.title}</p><p className="text-muted-foreground">{status.body}</p></div>
        </div>
      )}
      <button type="submit" disabled={status.kind === "sending"} className={cn("inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-bold text-primary-foreground hover:bg-primary/90", status.kind === "sending" && "opacity-70")}>
        <Send className="size-4" aria-hidden />{status.kind === "sending" ? f.submitting : f.submit}
      </button>
    </form>
  );
}
