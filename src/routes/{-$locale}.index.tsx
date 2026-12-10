import { createFileRoute } from "@tanstack/react-router";
import { dictionaries } from "@/content";
import { toLocale, useDict } from "@/lib/i18n";
import { appLd } from "@/lib/offers";
import { faqLd, pageHead } from "@/lib/seo";
import { HomeHero } from "@/components/site/home/home-hero";
import { CapabilitiesSection, CodeSystemsSection, DemoSection, HowSection, RouteMapSection, WhySection } from "@/components/site/home/home-sections-a";
import { FaqSection, PricingTeaser, SnapshotSection, SourcesSection, TrustSection, WhoSection } from "@/components/site/home/home-sections-b";
import { CtaBand } from "@/components/site/ui";
import { Hero } from "@/components/landing/hero";
import { SourcesStrip } from "@/components/landing/sources-strip";
import { ProductShowcase } from "@/components/landing/product-showcase";
import { HowSection as LandingHow } from "@/components/landing/how-section";
import { GlobeSection } from "@/components/landing/globe-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { AudienceSection } from "@/components/landing/audience-section";
import { DemoSection as LandingDemo } from "@/components/landing/demo-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { LandingCta } from "@/components/landing/site-footer";
import { useLocale } from "@/lib/i18n";
import { FirstVisitLocaleRedirect } from "@/components/site/language-suggestion";

export const Route = createFileRoute("/{-$locale}/")({
  head: ({ params }) => {
    const locale = toLocale(params.locale);
    const h = dictionaries[locale].home;
    return pageHead({
      locale,
      path: "/",
      title: h.meta.title,
      description: h.meta.description,
      // FAQPage only where the FAQ is actually rendered (localized home); the EN landing has none.
      jsonLd: locale === "en" ? [appLd(locale, h.meta.description)] : [appLd(locale, h.meta.description), faqLd(h.faq.items)],
    });
  },
  component: Home,
});

function Home(): React.JSX.Element {
  return useLocale() === "en" ? <Landing /> : <LocalizedHome />;
}

// "/" = the original v2 one-page landing (English copy, as designed in freight-screening-guide).
function Landing(): React.JSX.Element {
  return (
    <>
      <FirstVisitLocaleRedirect />
      <Hero />
      <SourcesStrip />
      <ProductShowcase />
      <LandingHow />
      <GlobeSection />
      <FeaturesSection />
      <AudienceSection />
      <LandingDemo />
      <PricingSection />
      <LandingCta />
    </>
  );
}

// /ru /de … keep the localized home (live structure) until the landing copy is translated.
function LocalizedHome(): React.JSX.Element {
  const f = useDict().home.finalCta;
  return (
    <>
      <HomeHero />
      <RouteMapSection />
      <DemoSection />
      <HowSection />
      <CodeSystemsSection />
      <CapabilitiesSection />
      <WhySection />
      <TrustSection />
      <SnapshotSection />
      <WhoSection />
      <PricingTeaser />
      <FaqSection />
      <SourcesSection />
      <CtaBand title={f.slogan} primary={f.primary} secondary={f.secondary} />
    </>
  );
}
