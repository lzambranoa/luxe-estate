import React from 'react';
import { Locale } from '@/lib/i18n/config';

interface LocaleFlagProps {
  code: Locale;
  emoji?: string;
  className?: string;
}

/**
 * Crisp inline SVG flags so country flags always render cleanly
 * across Windows (where regional emoji flags show as text letters),
 * macOS, Linux, and mobile browsers. Falls back to emoji for future locales.
 */
export function LocaleFlag({
  code,
  emoji,
  className = 'w-5 h-3.5 rounded-[2px] shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]',
}: LocaleFlagProps) {
  switch (code) {
    case 'es':
      return (
        <svg
          className={className}
          viewBox="0 0 24 16"
          aria-hidden="true"
        >
          <rect width="24" height="16" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
        </svg>
      );
    case 'fr':
      return (
        <svg
          className={className}
          viewBox="0 0 24 16"
          aria-hidden="true"
        >
          <rect width="8" height="16" fill="#002395" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#ED2939" />
        </svg>
      );
    case 'en':
      return (
        <svg
          className={className}
          viewBox="0 0 24 16"
          aria-hidden="true"
        >
          <rect width="24" height="16" fill="#B22234" />
          <rect y="1.8" width="24" height="1.8" fill="#FFFFFF" />
          <rect y="5.4" width="24" height="1.8" fill="#FFFFFF" />
          <rect y="9" width="24" height="1.8" fill="#FFFFFF" />
          <rect y="12.6" width="24" height="1.8" fill="#FFFFFF" />
          <rect width="10.5" height="8.6" fill="#3C3B6E" />
          <circle cx="2.5" cy="2.2" r="0.65" fill="#FFFFFF" />
          <circle cx="5.2" cy="2.2" r="0.65" fill="#FFFFFF" />
          <circle cx="8" cy="2.2" r="0.65" fill="#FFFFFF" />
          <circle cx="3.8" cy="4.3" r="0.65" fill="#FFFFFF" />
          <circle cx="6.6" cy="4.3" r="0.65" fill="#FFFFFF" />
          <circle cx="2.5" cy="6.4" r="0.65" fill="#FFFFFF" />
          <circle cx="5.2" cy="6.4" r="0.65" fill="#FFFFFF" />
          <circle cx="8" cy="6.4" r="0.65" fill="#FFFFFF" />
        </svg>
      );
    default:
      return (
        <span className="text-sm leading-none" aria-hidden="true">
          {emoji ?? '🌐'}
        </span>
      );
  }
}
