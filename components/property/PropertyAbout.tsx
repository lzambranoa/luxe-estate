'use client';

import React, { useState } from 'react';
import { Icon } from '@/components/common/Icon';
import { useI18n } from '@/components/common/I18nProvider';
import { formatMessage } from '@/lib/i18n/dictionaries';

interface PropertyAboutProps {
  description?: string;
  title: string;
  location: string;
}

export function PropertyAbout({
  description,
  title,
  location,
}: PropertyAboutProps) {
  const { dict } = useI18n();
  const [expanded, setExpanded] = useState(false);

  const fallbackText = formatMessage(dict.property.aboutFallback, {
    title,
    location,
  });
  const paragraphs = (description || fallbackText)
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const canExpand = paragraphs.length > 1 || (description?.length ?? 0) > 280;
  const visibleParagraphs =
    expanded || !canExpand ? paragraphs : paragraphs.slice(0, 1);

  return (
    <section className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-mosque/5">
      <h2 className="text-lg font-semibold mb-4 text-nordic-dark">
        {dict.property.aboutTitle}
      </h2>
      <div className="space-y-4 text-nordic-dark/75 leading-relaxed text-sm sm:text-base">
        {visibleParagraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      {canExpand && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-4 text-mosque font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all cursor-pointer"
        >
          <span>
            {expanded ? dict.property.showLess : dict.property.readMore}
          </span>
          <Icon
            name={expanded ? 'arrow_back' : 'arrow_forward'}
            className="text-sm"
          />
        </button>
      )}
    </section>
  );
}
