'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from 'react';
import { useRouter } from 'next/navigation';
import {
  DEFAULT_LOCALE,
  getLocaleMeta,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_COOKIE_NAME,
  Locale,
} from '@/lib/i18n/config';
import { Dictionary, getDictionary } from '@/lib/i18n/dictionaries';
import { setLocaleAction } from '@/lib/i18n/actions';

interface I18nContextValue {
  locale: Locale;
  intlLocale: string;
  dict: Dictionary;
  isPending: boolean;
  setLocale: (next: Locale) => void;
}

const DEFAULT_CONTEXT: I18nContextValue = {
  locale: DEFAULT_LOCALE,
  intlLocale: getLocaleMeta(DEFAULT_LOCALE).intlLocale,
  dict: getDictionary(DEFAULT_LOCALE),
  isPending: false,
  setLocale: () => {},
};

const I18nContext = createContext<I18nContextValue>(DEFAULT_CONTEXT);

interface I18nProviderProps {
  initialLocale: Locale;
  children: React.ReactNode;
}

export function I18nProvider({ initialLocale, children }: I18nProviderProps) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;

      setLocaleState(next);
      document.cookie = `${LOCALE_COOKIE_NAME}=${next}; Path=/; Max-Age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax`;

      startTransition(async () => {
        await setLocaleAction(next);
        router.refresh();
      });
    },
    [locale, router]
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      intlLocale: getLocaleMeta(locale).intlLocale,
      dict: getDictionary(locale),
      isPending,
      setLocale,
    }),
    [locale, isPending, setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
