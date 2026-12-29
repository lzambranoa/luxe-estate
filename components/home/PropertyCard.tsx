'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Property } from '@/types/property';
import { Icon } from '@/components/common/Icon';
import { formatPrice } from '@/lib/format';
import { useI18n } from '@/components/common/I18nProvider';
import { translateBadge } from '@/lib/i18n/dictionaries';

interface PropertyCardProps {
  property: Property;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
  onClick?: (property: Property) => void;
  className?: string;
}

export function PropertyCard({
  property,
  isFavorite = false,
  onToggleFavorite,
  onClick,
  className = '',
}: PropertyCardProps) {
  const { dict, intlLocale } = useI18n();

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(property.id);
    }
  };

  const isRent = property.listingType === 'rent';
  const rawBadge = property.badge || (isRent ? 'FOR RENT' : 'FOR SALE');
  const displayBadge = translateBadge(dict, rawBadge);

  return (
    <Link
      href={`/properties/${property.slug}`}
      onClick={() => onClick && onClick(property)}
      className={`bg-white rounded-xl overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 group h-full flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mosque ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          alt={property.imageAlt || property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          src={property.imageUrl}
          width={600}
          height={450}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          unoptimized
        />

        <button
          type="button"
          aria-label={
            isFavorite
              ? dict.featured.removeFavorite
              : dict.featured.addFavorite
          }
          onClick={handleFavoriteClick}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-colors ${
            isFavorite
              ? 'bg-white text-red-500 shadow-md'
              : 'bg-white/90 text-nordic-dark hover:bg-mosque hover:text-white'
          }`}
        >
          <Icon
            name={isFavorite ? 'favorite' : 'favorite_border'}
            className="text-lg"
          />
        </button>

        <div
          className={`absolute bottom-3 left-3 text-white text-xs font-bold px-2 py-1 rounded ${
            isRent ? 'bg-mosque/90' : 'bg-nordic-dark/90'
          }`}
        >
          {displayBadge}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-baseline mb-2">
          <h3 className="font-bold text-lg text-nordic-dark">
            {formatPrice(property.price, property.currency, intlLocale)}
            {isRent && (
              <span className="text-sm font-normal text-nordic-muted">
                {dict.market.perMonth}
              </span>
            )}
          </h3>
        </div>

        <h4 className="text-nordic-dark font-medium truncate mb-1 group-hover:text-mosque transition-colors">
          {property.title}
        </h4>

        <p className="text-nordic-muted text-xs mb-4 truncate">
          {property.location}
        </p>

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1 text-nordic-muted text-xs">
            <Icon name="king_bed" className="text-sm text-mosque/80" />
            <span>{property.specs.beds}</span>
          </div>

          <div className="flex items-center gap-1 text-nordic-muted text-xs">
            <Icon name="bathtub" className="text-sm text-mosque/80" />
            <span>{property.specs.baths}</span>
          </div>

          <div className="flex items-center gap-1 text-nordic-muted text-xs">
            <Icon name="square_foot" className="text-sm text-mosque/80" />
            <span>{property.specs.sqm}m²</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
