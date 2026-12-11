import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/landing/site-header";
import { Hero } from "@/components/landing/hero";
import { SourcesStrip } from "@/components/landing/sources-strip";
import { DemoSection } from "@/components/landing/demo-section";
import { HowSection } from "@/components/landing/how-section";
import { ProductShowcase } from "@/components/landing/product-showcase";
import { GlobeSection } from "@/components/landing/globe-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { NomenclatureSection } from "@/components/landing/nomenclature-section";
import { AudienceSection } from "@/components/landing/audience-section";
import { ComparisonSection } from "@/components/landing/comparison-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { FaqSection } from "@/components/landing/faq-section";
import { SiteFooter } from "@/components/landing/site-footer";

const TITLE = "CargoScreen — Cargo sanctions & TARIC screening";
const DESC = "Per-leg sanctions screening on primary EU sources for customs brokers and freight forwarders.";
const SHARE_IMAGE = "https://freight-screening-guide.lovable.app/og-share.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: SHARE_IMAGE },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
  }),
  component: Index,
});

function Index(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-background font-sans">
      <SiteHeader />
      <main>
        <Hero />
        <SourcesStrip />
        <ProductShowcase />
        <HowSection />
        <GlobeSection />
        <FeaturesSection />
        <NomenclatureSection />
        <AudienceSection />
        <ComparisonSection />
        <DemoSection />
        <PricingSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
