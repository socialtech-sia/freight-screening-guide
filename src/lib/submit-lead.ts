// Same endpoint and contract as the live site's contact form (src/lib/submit-lead.ts there).
// Note: the API's CORS allow-list currently admits only https://cargoscreen.eu, so from the
// v2 A/B host the browser blocks the request and the form shows its real error state.
export const CONTACT_ENDPOINT = "https://api.cargoscreen.eu/v1/public/contact";

export interface LeadPayload { name: string; company: string; email: string; role?: string; message: string; source_page?: string; website: string }
export type LeadErrorKind = "validation" | "rate_limited" | "server" | "network";

export class LeadSubmitError extends Error {
  constructor(readonly kind: LeadErrorKind, readonly status: number, readonly fields: string[] = []) {
    super(`Lead submit failed: ${kind} (${status})`);
  }
}

export async function submitLead(payload: LeadPayload): Promise<void> {
  let res: Response;
  try {
    res = await fetch(CONTACT_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  } catch {
    throw new LeadSubmitError("network", 0);
  }
  if (res.status === 200) return;
  if (res.status === 429) throw new LeadSubmitError("rate_limited", 429);
  if (res.status === 422) {
    let fields: string[] = [];
    try {
      const body = (await res.json()) as { details?: { fields?: unknown[] } };
      fields = (body.details?.fields ?? []).map((f) => (typeof f === "string" ? f : (f as { field?: string })?.field ?? "")).filter(Boolean);
    } catch { /* keep empty */ }
    throw new LeadSubmitError("validation", 422, fields);
  }
  throw new LeadSubmitError("server", res.status);
}
