'use client';

import React from 'react';
import { Property } from '@/types/property';
import { FeaturedCard } from './FeaturedCard';
import { Icon } from '@/components/common/Icon';
import { useI18n } from '@/components/common/I18nProvider';

interface FeaturedCollectionsProps {
  properties: Property[];
  favorites: Set<string>;
  onToggleFavorite: (id: string, property?: Property) => void;
  onViewAll?: () => void;
  onSelectProperty?: (property: Property) => void;
}

export function FeaturedCollections({
  properties,
  favorites,
  onToggleFavorite,
  onViewAll,
  onSelectProperty,
}: FeaturedCollectionsProps) {
  const { dict } = useI18n();

  if (properties.length === 0) return null;

  return (
    <section className="mb-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-2xl font-light text-nordic-dark">
            {dict.featured.title}
          </h2>
          <p className="text-nordic-muted mt-1 text-sm">
            {dict.featured.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={onViewAll}
          className="hidden sm:flex items-center gap-1 text-sm font-medium text-mosque hover:opacity-70 transition-opacity cursor-pointer"
        >
          {dict.featured.viewAll} <Icon name="arrow_forward" className="text-sm" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {properties.map((property) => (
          <FeaturedCard
            key={property.id}
            property={property}
            isFavorite={favorites.has(property.id)}
            onToggleFavorite={(id) => onToggleFavorite(id, property)}
            onClick={onSelectProperty}
          />
        ))}
      </div>
    </section>
  );
}
