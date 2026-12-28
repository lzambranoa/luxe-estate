'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/common/Icon';

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-clear-day text-nordic-dark font-display flex items-center justify-center px-4 py-20">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow-soft border border-nordic-dark/10 text-center space-y-4">
        <h1 className="text-2xl font-light text-nordic-dark">
          Something went wrong
        </h1>
        <p className="text-sm text-nordic-muted">
          An unexpected error occurred while loading this page. Please try
          again.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => retry()}
            className="px-5 py-2.5 bg-mosque hover:bg-[#005544] text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 border border-nordic-dark/15 hover:border-mosque text-nordic-dark rounded-lg text-sm font-medium transition-colors"
          >
            <Icon name="arrow_back" className="text-sm" />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
