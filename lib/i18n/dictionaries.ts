import en from '@/locales/en.json';
import es from '@/locales/es.json';
import fr from '@/locales/fr.json';
import { Locale } from './config';

export type Dictionary = typeof en;

// To add a new language:
// 1. Copy locales/en.json -> locales/<code>.json and translate values.
// 2. Add an entry to SUPPORTED_LOCALES in lib/i18n/config.ts.
// 3. Register it below — TypeScript validates all keys automatically.
const DICTIONARIES: Record<Locale, Dictionary> = {
  en,
  es,
  fr,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

export function formatMessage(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );
}

export function translateBadge(
  dict: Dictionary,
  badge: string
): string {
  const badges = dict.enums.badges as Record<string, string>;
  return badges[badge] ?? badge;
}

export function translatePropertyType(
  dict: Dictionary,
  propertyType: string
): string {
  const types = dict.enums.propertyTypes as Record<string, string>;
  return types[propertyType] ?? propertyType;
}

export function translateAmenity(
  dict: Dictionary,
  amenity: string
): string {
  const labels = dict.enums.amenityLabels as Record<string, string>;
  return labels[amenity] ?? amenity;
}

export function translateAgentTitle(
  dict: Dictionary,
  title: string
): string {
  const titles = dict.enums.agentTitles as Record<string, string>;
  return titles[title] ?? title;
}
