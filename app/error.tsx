'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/common/Icon';
import { useI18n } from '@/components/common/I18nProvider';

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const { dict } = useI18n();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-clear-day text-nordic-dark font-display flex items-center justify-center px-4 py-20">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow-soft border border-nordic-dark/10 text-center space-y-4">
        <h1 className="text-2xl font-light text-nordic-dark">
          {dict.errors.somethingWentWrong}
        </h1>
        <p className="text-sm text-nordic-muted">
          {dict.errors.unexpectedError}
        </p>
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => retry()}
            className="px-5 py-2.5 bg-mosque hover:bg-[#005544] text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
          >
            {dict.errors.tryAgain}
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 border border-nordic-dark/15 hover:border-mosque text-nordic-dark rounded-lg text-sm font-medium transition-colors"
          >
            <Icon name="arrow_back" className="text-sm" />
            <span>{dict.errors.home}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
