'use client';

import React from 'react';
import Link from 'next/link';
import { Icon } from '@/components/common/Icon';
import { useI18n } from '@/components/common/I18nProvider';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  buildHref: (page: number) => string;
  onPageNavigate?: () => void;
}

function getVisiblePages(
  currentPage: number,
  totalPages: number
): Array<number | 'ellipsis'> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: Array<number | 'ellipsis'> = [1];

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p += 1) {
    pages.push(p);
  }
  if (end < totalPages - 1) pages.push('ellipsis');

  pages.push(totalPages);
  return pages;
}

export function Pagination({
  currentPage,
  totalPages,
  totalCount,
  pageSize,
  buildHref,
  onPageNavigate,
}: PaginationProps) {
  const { dict } = useI18n();

  if (totalCount === 0) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalCount);
  const visiblePages = getVisiblePages(currentPage, totalPages);
  const hasPrevious = currentPage > 1;
  const hasNext = currentPage < totalPages;

  return (
    <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-nordic-dark/10">
      <p className="text-sm text-nordic-muted">
        {dict.pagination.showing}{' '}
        <span className="font-medium text-nordic-dark">
          {startItem}&ndash;{endItem}
        </span>{' '}
        {dict.pagination.of}{' '}
        <span className="font-medium text-nordic-dark">{totalCount}</span>{' '}
        {totalCount === 1
          ? dict.pagination.property
          : dict.pagination.properties}
      </p>

      {totalPages > 1 && (
        <nav
          aria-label={dict.pagination.ariaLabel}
          className="flex items-center gap-1.5"
        >
          {hasPrevious ? (
            <Link
              href={buildHref(currentPage - 1)}
              scroll={false}
              onClick={onPageNavigate}
              aria-label={dict.pagination.previous}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium bg-white border border-nordic-dark/10 text-nordic-dark hover:border-mosque hover:text-mosque transition-colors"
            >
              <Icon name="chevron_left" className="text-base" />
              <span className="hidden sm:inline">
                {dict.pagination.previous}
              </span>
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium bg-white/60 border border-nordic-dark/5 text-nordic-muted/50 cursor-not-allowed"
            >
              <Icon name="chevron_left" className="text-base" />
              <span className="hidden sm:inline">
                {dict.pagination.previous}
              </span>
            </span>
          )}

          {visiblePages.map((entry, idx) =>
            entry === 'ellipsis' ? (
              <span
                key={`ellipsis-${idx}`}
                className="px-2 py-2 text-sm text-nordic-muted select-none"
              >
                &hellip;
              </span>
            ) : entry === currentPage ? (
              <span
                key={entry}
                aria-current="page"
                className="min-w-9 h-9 px-3 inline-flex items-center justify-center rounded-lg text-sm font-semibold bg-mosque text-white shadow-sm"
              >
                {entry}
              </span>
            ) : (
              <Link
                key={entry}
                href={buildHref(entry)}
                scroll={false}
                onClick={onPageNavigate}
                aria-label={`${dict.pagination.goToPage} ${entry}`}
                className="min-w-9 h-9 px-3 inline-flex items-center justify-center rounded-lg text-sm font-medium bg-white border border-nordic-dark/10 text-nordic-dark hover:border-mosque hover:text-mosque transition-colors"
              >
                {entry}
              </Link>
            )
          )}

          {hasNext ? (
            <Link
              href={buildHref(currentPage + 1)}
              scroll={false}
              onClick={onPageNavigate}
              aria-label={dict.pagination.next}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium bg-white border border-nordic-dark/10 text-nordic-dark hover:border-mosque hover:text-mosque transition-colors"
            >
              <span className="hidden sm:inline">{dict.pagination.next}</span>
              <Icon name="chevron_right" className="text-base" />
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium bg-white/60 border border-nordic-dark/5 text-nordic-muted/50 cursor-not-allowed"
            >
              <span className="hidden sm:inline">{dict.pagination.next}</span>
              <Icon name="chevron_right" className="text-base" />
            </span>
          )}
        </nav>
      )}
    </div>
  );
}
