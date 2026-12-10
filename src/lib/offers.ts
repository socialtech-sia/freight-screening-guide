import { dictionaries } from "@/content";
import { PLANS } from "@/content/plans";
import type { Locale } from "@/content/site";
import { offersLd, softwareAppLd, type JsonLd } from "./seo";

/** schema.org Offer[] for every priced plan, in the page's language. */
export function planOffers(locale: Locale): JsonLd[] {
  const p = dictionaries[locale].common.plans;
  return offersLd(PLANS.map((x) => ({ name: `CargoScreen ${p.names[x.code]}`, price: x.priceMonthlyEur, annual: x.priceAnnualEur, description: p.taglines[x.code] })));
}

export function appLd(locale: Locale, description: string): JsonLd {
  return softwareAppLd(locale, description, planOffers(locale));
}
