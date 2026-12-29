'use client';

import React, { useEffect, useRef, useState } from 'react';
import { SUPPORTED_LOCALES, Locale } from '@/lib/i18n/config';
import { useI18n } from './I18nProvider';
import { Icon } from './Icon';
import { LocaleFlag } from './LocaleFlag';

export function LanguageSwitcher() {
  const { locale, dict, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const currentMeta =
    SUPPORTED_LOCALES.find((item) => item.code === locale) ??
    SUPPORTED_LOCALES[0];

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (code: Locale) => {
    setLocale(code);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={dict.nav.languageAria}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-nordic-dark/10 bg-white/80 hover:bg-white hover:border-mosque/40 text-nordic-dark text-xs font-semibold transition-colors cursor-pointer"
      >
        <LocaleFlag code={currentMeta.code} emoji={currentMeta.flag} />
        <span>{currentMeta.shortLabel}</span>
        <Icon
          name="expand_more"
          className={`text-sm text-nordic-muted transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={dict.nav.languageAria}
          className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-nordic-dark/10 py-1.5 z-50"
        >
          {SUPPORTED_LOCALES.map((item) => {
            const isSelected = item.code === locale;
            return (
              <button
                key={item.code}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => handleSelect(item.code)}
                className={`w-full px-3.5 py-2 text-left text-sm flex items-center justify-between transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-mosque/10 text-mosque font-medium'
                    : 'text-nordic-dark hover:bg-clear-day'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <LocaleFlag code={item.code} emoji={item.flag} />
                  <span>{item.label}</span>
                </span>
                {isSelected && (
                  <Icon name="check" className="text-base text-mosque" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
