'use client';

import React from 'react';
import Image from 'next/image';
import { Property } from '@/types/property';
import { Icon } from '@/components/common/Icon';
import { formatPrice } from '@/data/mockProperties';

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
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(property.id);
    }
  };

  const isRent = property.listingType === 'rent';

  return (
    <article
      onClick={() => onClick && onClick(property)}
      className={`bg-white rounded-xl overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 group cursor-pointer h-full flex flex-col ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          alt={property.imageAlt || property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          src={property.imageUrl}
          width={600}
          height={450}
          unoptimized
        />

        <button
          type="button"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          onClick={handleFavoriteClick}
          className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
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
          {property.badge || (isRent ? 'FOR RENT' : 'FOR SALE')}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-baseline mb-2">
          <h3 className="font-bold text-lg text-nordic-dark">
            {formatPrice(property.price)}
            {isRent && (
              <span className="text-sm font-normal text-nordic-muted">/mo</span>
            )}
          </h3>
        </div>

        <h4 className="text-nordic-dark font-medium truncate mb-1">
          {property.title}
        </h4>

        <p className="text-nordic-muted text-xs mb-4">{property.location}</p>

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
    </article>
  );
}
