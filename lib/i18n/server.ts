import 'server-only';

import { cookies, headers } from 'next/headers';
import {
  getLocaleMeta,
  hasLocale,
  LOCALE_COOKIE_NAME,
  Locale,
  matchAcceptLanguage,
} from './config';
import { Dictionary, getDictionary } from './dictionaries';

export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const cookieValue = cookieStore.get(LOCALE_COOKIE_NAME)?.value;

  if (hasLocale(cookieValue)) {
    return cookieValue;
  }

  const headerStore = await headers();
  return matchAcceptLanguage(headerStore.get('accept-language'));
}

export async function getServerI18n(): Promise<{
  locale: Locale;
  dict: Dictionary;
  intlLocale: string;
}> {
  const locale = await getServerLocale();
  return {
    locale,
    dict: getDictionary(locale),
    intlLocale: getLocaleMeta(locale).intlLocale,
  };
}
