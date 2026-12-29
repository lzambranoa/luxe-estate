'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Property } from '@/types/property';
import { Icon } from '@/components/common/Icon';
import { formatPrice } from '@/lib/format';
import { useI18n } from '@/components/common/I18nProvider';
import { translateBadge } from '@/lib/i18n/dictionaries';

interface FeaturedCardProps {
  property: Property;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
  onClick?: (property: Property) => void;
}

export function FeaturedCard({
  property,
  isFavorite = false,
  onToggleFavorite,
  onClick,
}: FeaturedCardProps) {
  const { dict, intlLocale } = useI18n();

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(property.id);
    }
  };

  const isRent = property.listingType === 'rent';
  const rawBadge =
    property.badge ||
    (property.isExclusive
      ? 'Exclusive'
      : property.isNewArrival
        ? 'New Arrival'
        : 'Featured');
  const displayBadge = translateBadge(dict, rawBadge);

  return (
    <Link
      href={`/properties/${property.slug}`}
      onClick={() => onClick && onClick(property)}
      className="group relative block rounded-xl overflow-hidden shadow-soft bg-white transition-all duration-300 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mosque"
    >
      <div className="aspect-[4/3] w-full overflow-hidden relative">
        <Image
          alt={property.imageAlt || property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          src={property.imageUrl}
          width={800}
          height={600}
          sizes="(max-width: 1024px) 100vw, 50vw"
          unoptimized
        />

        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-nordic-dark">
          {displayBadge}
        </div>

        <button
          type="button"
          aria-label={
            isFavorite
              ? dict.featured.removeFavorite
              : dict.featured.addFavorite
          }
          onClick={handleFavoriteClick}
          className={`absolute top-4 right-4 z-10 w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-all ${
            isFavorite
              ? 'bg-white text-red-500 shadow-md'
              : 'bg-white/90 text-nordic-dark hover:bg-mosque hover:text-white'
          }`}
        >
          <Icon
            name={isFavorite ? 'favorite' : 'favorite_border'}
            className="text-xl"
          />
        </button>

        <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent opacity-60 pointer-events-none" />
      </div>

      <div className="p-6 relative">
        <div className="flex justify-between items-start gap-4 mb-2">
          <div className="min-w-0">
            <h3 className="text-xl font-medium text-nordic-dark group-hover:text-mosque transition-colors truncate">
              {property.title}
            </h3>
            <p className="text-nordic-muted text-sm flex items-center gap-1 mt-1">
              <Icon name="place" className="text-sm shrink-0" />
              <span className="truncate">{property.location}</span>
            </p>
          </div>
          <span className="text-xl font-semibold text-mosque whitespace-nowrap">
            {formatPrice(property.price, property.currency, intlLocale)}
            {isRent && (
              <span className="text-sm font-normal text-nordic-muted">
                {dict.market.perMonth}
              </span>
            )}
          </span>
        </div>

        <div className="flex items-center gap-6 mt-6 pt-6 border-t border-nordic-dark/5">
          <div className="flex items-center gap-2 text-nordic-muted text-sm">
            <Icon name="king_bed" className="text-lg text-mosque/80" />
            <span>
              {property.specs.beds} {dict.featured.beds}
            </span>
          </div>
          <div className="flex items-center gap-2 text-nordic-muted text-sm">
            <Icon name="bathtub" className="text-lg text-mosque/80" />
            <span>
              {property.specs.baths} {dict.featured.baths}
            </span>
          </div>
          <div className="flex items-center gap-2 text-nordic-muted text-sm">
            <Icon name="square_foot" className="text-lg text-mosque/80" />
            <span suppressHydrationWarning>
              {property.specs.sqm.toLocaleString(intlLocale)} m²
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
