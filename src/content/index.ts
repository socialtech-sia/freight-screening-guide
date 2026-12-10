// Page copy for all 8 locales, extracted verbatim from the live cargoscreen.eu build.
// Never edit the JSON by hand to "fix" wording: the live site is the source of truth.
import en from "./locales/en.json";
import ru from "./locales/ru.json";
import uk from "./locales/uk.json";
import lv from "./locales/lv.json";
import pl from "./locales/pl.json";
import de from "./locales/de.json";
import lt from "./locales/lt.json";
import et from "./locales/et.json";
import type { Locale } from "./site";

export type Dictionary = typeof en;

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  ru: ru as Dictionary,
  uk: uk as Dictionary,
  lv: lv as Dictionary,
  pl: pl as Dictionary,
  de: de as Dictionary,
  lt: lt as Dictionary,
  et: et as Dictionary,
};

export type Verdict = "green" | "amber" | "red";
export type DemoCase = Dictionary["home"]["demo"]["cases"][number];
export type SegmentKey = "customsBrokers" | "freightForwarders" | "complianceTeams";

export const SEGMENT_PATHS: Record<SegmentKey, string> = {
  customsBrokers: "/for/customs-brokers",
  freightForwarders: "/for/freight-forwarders",
  complianceTeams: "/for/compliance-teams",
};
