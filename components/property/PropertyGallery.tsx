'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { PropertyImage } from '@/types/property';
import { Icon } from '@/components/common/Icon';
import { useI18n } from '@/components/common/I18nProvider';
import { formatMessage } from '@/lib/i18n/dictionaries';

interface PropertyGalleryProps {
  title: string;
  images: PropertyImage[];
  primaryBadge?: string;
  secondaryBadge?: string;
}

export function PropertyGallery({
  title,
  images,
  primaryBadge,
  secondaryBadge,
}: PropertyGalleryProps) {
  const { dict } = useI18n();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeImages = images.length > 0 ? images : [];
  const total = safeImages.length;
  const activeImage = safeImages[Math.min(activeIndex, Math.max(0, total - 1))];

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight' && total > 1) {
        setActiveIndex((prev) => (prev + 1) % total);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, total]);

  if (!activeImage) {
    return (
      <div className="aspect-[16/10] w-full rounded-xl bg-nordic-dark/5 flex items-center justify-center text-nordic-muted text-sm">
        {dict.property.noImages}
      </div>
    );
  }

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <div className="space-y-4">
      {/* Main Hero Image */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-sm bg-white group">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`${dict.property.openGallery} ${title}`}
          className="block w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mosque"
        >
          <Image
            src={activeImage.url}
            alt={activeImage.alt || title}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 1024px) 100vw, 66vw"
            unoptimized={activeImage.url.includes('lh3.googleusercontent.com')}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </button>

        {/* Top-left badges */}
        {(primaryBadge || secondaryBadge) && (
          <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none">
            {primaryBadge && (
              <span className="bg-mosque text-white text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                {primaryBadge}
              </span>
            )}
            {secondaryBadge && (
              <span className="bg-white/90 backdrop-blur text-nordic-dark text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                {secondaryBadge}
              </span>
            )}
          </div>
        )}

        {/* Quick Prev/Next on hover when multiple photos */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={dict.property.prevPhoto}
              className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-nordic-dark items-center justify-center shadow-md opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
            >
              <Icon name="chevron_left" className="text-xl" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={dict.property.nextPhoto}
              className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-nordic-dark items-center justify-center shadow-md opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
            >
              <Icon name="chevron_right" className="text-xl" />
            </button>
          </>
        )}

        {/* View All Photos Button */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-nordic-dark px-4 py-2 rounded-lg text-sm font-medium shadow-lg backdrop-blur transition-all flex items-center gap-2 cursor-pointer"
        >
          <Icon name="grid_view" className="text-base" />
          <span>
            {total > 1
              ? formatMessage(dict.property.viewAllPhotos, { count: total })
              : dict.property.viewPhoto}
          </span>
        </button>
      </div>

      {/* Horizontal Thumbnail Strip (only shown when > 1 image) */}
      {total > 1 && (
        <div
          className="flex gap-4 overflow-x-auto hide-scroll pb-2 pt-1 px-1 snap-x"
          role="tablist"
          aria-label={title}
        >
          {safeImages.map((image, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={image.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={formatMessage(dict.property.viewPhotoOf, {
                  index: idx + 1,
                  total,
                })}
                onClick={() => setActiveIndex(idx)}
                className={`relative flex-none w-40 sm:w-48 aspect-[4/3] rounded-lg overflow-hidden cursor-pointer snap-start transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mosque ${
                  isActive
                    ? 'ring-2 ring-mosque ring-offset-2 ring-offset-clear-day opacity-100'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <Image
                  src={image.url}
                  alt={image.alt || `${title} ${idx + 1}`}
                  fill
                  sizes="192px"
                  unoptimized={image.url.includes('lh3.googleusercontent.com')}
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 bg-nordic-dark/95 backdrop-blur-sm flex flex-col"
        >
          <div className="flex items-center justify-between px-4 sm:px-6 h-16 text-white shrink-0">
            <div className="text-sm font-medium truncate pr-4">
              {title}
              <span className="ml-3 text-white/60">
                {activeIndex + 1} / {total}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label={dict.property.closeGallery}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Icon name="close" className="text-xl" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center px-4 sm:px-16 pb-6 min-h-0">
            {total > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label={dict.property.prevPhoto}
                className="absolute left-3 sm:left-6 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Icon name="chevron_left" className="text-2xl" />
              </button>
            )}

            <div className="relative w-full max-w-5xl h-full max-h-[75vh]">
              <Image
                src={activeImage.url}
                alt={activeImage.alt || title}
                fill
                sizes="100vw"
                unoptimized={activeImage.url.includes('lh3.googleusercontent.com')}
                className="object-contain"
              />
            </div>

            {total > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label={dict.property.nextPhoto}
                className="absolute right-3 sm:right-6 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Icon name="chevron_right" className="text-2xl" />
              </button>
            )}
          </div>

          {activeImage.alt && (
            <p className="text-center text-sm text-white/75 px-6 pb-6 shrink-0">
              {activeImage.alt}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
