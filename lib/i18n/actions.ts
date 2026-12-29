'use server';

import { cookies } from 'next/headers';
import {
  DEFAULT_LOCALE,
  hasLocale,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_COOKIE_NAME,
  Locale,
} from './config';

export async function setLocaleAction(locale: string): Promise<Locale> {
  const nextLocale: Locale = hasLocale(locale) ? locale : DEFAULT_LOCALE;
  const cookieStore = await cookies();

  cookieStore.set(LOCALE_COOKIE_NAME, nextLocale, {
    path: '/',
    maxAge: LOCALE_COOKIE_MAX_AGE,
    sameSite: 'lax',
    httpOnly: false,
  });

  return nextLocale;
}
