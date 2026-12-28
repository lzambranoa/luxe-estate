'use client';

import React, { useState } from 'react';
import { Icon } from '@/components/common/Icon';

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
  const [expanded, setExpanded] = useState(false);

  const fallbackText = `Experience modern luxury inside ${title}, thoughtfully located in ${location}. Designed around natural light, clean architectural proportions, and seamless indoor-outdoor living.`;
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
        About this home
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
          <span>{expanded ? 'Show less' : 'Read more'}</span>
          <Icon
            name={expanded ? 'arrow_back' : 'arrow_forward'}
            className="text-sm"
          />
        </button>
      )}
    </section>
  );
}
