import { createFileRoute } from "@tanstack/react-router";
import { Building2 } from "lucide-react";
import { dictionaries } from "@/content";
import { SITE, fmt } from "@/content/site";
import { lp, toLocale, useDict } from "@/lib/i18n";
import { ORG_ID, abs, breadcrumbLd, pageHead } from "@/lib/seo";
import { CompanyDetails } from "@/components/site/company-details";
import { ContactForm } from "@/components/site/contact-form";
import { PageHero } from "@/components/site/ui";

export const Route = createFileRoute("/{-$locale}/contact")({
  head: ({ params }) => {
    const locale = toLocale(params.locale);
    const d = dictionaries[locale];
    const contactPage = {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: d.contact.meta.title,
      url: abs(lp(locale, "/contact")),
      inLanguage: locale,
      about: { "@id": ORG_ID },
      mainEntity: { "@type": "ContactPoint", contactType: "sales", email: SITE.supportEmail },
    };
    return pageHead({
      locale, path: "/contact", title: d.contact.meta.title, description: d.contact.meta.description,
      jsonLd: [contactPage, breadcrumbLd(locale, [{ name: "CargoScreen", path: "/" }, { name: d.common.footer.columns.contact, path: "/contact" }])],
    });
  },
  component: ContactPage,
});

function ContactPage(): React.JSX.Element {
  const c = useDict().contact;
  return (
    <>
      <PageHero title={c.h1} sub={fmt(c.sub)} />
      <section aria-label={c.form.submit} className="mx-auto grid max-w-6xl gap-8 px-6 pb-24 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        <ContactForm />
        <div className="space-y-6">
          <p className="glass-panel flex gap-3 rounded-3xl p-6 text-sm leading-relaxed text-muted-foreground">
            <Building2 className="size-5 shrink-0 text-primary" aria-hidden />{fmt(c.enterprise)}
          </p>
          <CompanyDetails />
        </div>
      </section>
    </>
  );
}
