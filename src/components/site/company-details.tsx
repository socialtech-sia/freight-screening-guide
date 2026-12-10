import { SITE } from "@/content/site";
import { useDict } from "@/lib/i18n";

/** Identical NAP block on About and Contact (entity consistency with the Organization JSON-LD). */
export function CompanyDetails(): React.JSX.Element {
  const d = useDict();
  return (
    <section aria-labelledby="company-details" className="glass-panel rounded-3xl p-7">
      <h2 id="company-details" className="text-lg font-extrabold">{d.common.misc.detailsTitle}</h2>
      <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-muted-foreground">
        <p className="font-bold text-foreground">{SITE.legalEntity}</p>
        <p>Reģ.nr. {SITE.regNr}</p>
        <p>{SITE.address}</p>
        <p><a href={`mailto:${SITE.supportEmail}`} className="font-semibold text-primary hover:underline">{SITE.supportEmail}</a></p>
      </address>
    </section>
  );
}
