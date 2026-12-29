export const SUPPORTED_LOCALES = [
  { code: 'en', label: 'English', shortLabel: 'EN', intlLocale: 'en-US', flag: '🇺🇸' },
  { code: 'es', label: 'Español', shortLabel: 'ES', intlLocale: 'es-ES', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', shortLabel: 'FR', intlLocale: 'fr-FR', flag: '🇫🇷' },
] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number]['code'];

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_COOKIE_NAME = 'luxe_locale';
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

const LOCALE_SET = new Set<string>(SUPPORTED_LOCALES.map((item) => item.code));

export function hasLocale(value: string | undefined | null): value is Locale {
  return typeof value === 'string' && LOCALE_SET.has(value);
}

export function getLocaleMeta(locale: Locale) {
  return (
    SUPPORTED_LOCALES.find((item) => item.code === locale) ??
    SUPPORTED_LOCALES[0]
  );
}

export function matchAcceptLanguage(headerValue: string | null): Locale {
  if (!headerValue) return DEFAULT_LOCALE;

  const candidates = headerValue
    .split(',')
    .map((part) => {
      const [tagPart, ...params] = part.trim().split(';');
      const qParam = params.find((p) => p.trim().startsWith('q='));
      const quality = qParam
        ? Number.parseFloat(qParam.trim().slice(2))
        : 1;
      return {
        tag: tagPart.trim().toLowerCase(),
        q: Number.isFinite(quality) ? quality : 0,
      };
    })
    .filter((item) => item.tag && item.q > 0)
    .sort((a, b) => b.q - a.q);

  for (const candidate of candidates) {
    if (hasLocale(candidate.tag)) return candidate.tag;
    const base = candidate.tag.split('-')[0];
    if (hasLocale(base)) return base;
  }

  return DEFAULT_LOCALE;
}
