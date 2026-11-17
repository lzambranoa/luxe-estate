'use client';

import React from 'react';
import { Property } from '@/types/property';
import { PropertyCard } from './PropertyCard';

interface MarketSectionProps {
  properties: Property[];
  favorites: Set<string>;
  onToggleFavorite: (id: string) => void;
  activeFilter: 'all' | 'sale' | 'rent';
  onFilterChange: (filter: 'all' | 'sale' | 'rent') => void;
  onLoadMore?: () => void;
  hasMore?: boolean;
  onSelectProperty?: (property: Property) => void;
}

export function MarketSection({
  properties,
  favorites,
  onToggleFavorite,
  activeFilter,
  onFilterChange,
  onLoadMore,
  hasMore = false,
  onSelectProperty,
}: MarketSectionProps) {
  const filterTabs: Array<{ id: 'all' | 'sale' | 'rent'; label: string }> = [
    { id: 'all', label: 'All' },
    { id: 'sale', label: 'Buy' },
    { id: 'rent', label: 'Rent' },
  ];

  return (
    <section>
      {/* Section Header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-2xl font-light text-nordic-dark">
            New in Market
          </h2>
          <p className="text-nordic-muted mt-1 text-sm">
            Fresh opportunities added this week.
          </p>
        </div>

        {/* Desktop Buy / Rent / All filter tabs */}
        <div className="hidden md:flex bg-white p-1 rounded-lg border border-nordic-dark/5">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange(tab.id)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-nordic-dark text-white shadow-sm'
                    : 'text-nordic-muted hover:text-nordic-dark'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile filter tabs */}
      <div className="flex md:hidden mb-6 bg-white p-1 rounded-lg border border-nordic-dark/5 w-fit">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onFilterChange(tab.id)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                isActive
                  ? 'bg-nordic-dark text-white shadow-sm'
                  : 'text-nordic-muted hover:text-nordic-dark'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Grid of properties */}
      {properties.length === 0 ? (
        <div className="text-center py-12 bg-white/40 rounded-2xl border border-dashed border-nordic-dark/10">
          <p className="text-nordic-muted text-base">
            No properties found matching your criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {properties.map((property, index) => {
            // Apply exact responsive hiding from code.html for the initial 6 cards if total is 6
            let responsiveClass = '';
            if (properties.length === 6) {
              if (index === 4) {
                responsiveClass = 'hidden xl:flex';
              } else if (index === 5) {
                responsiveClass = 'hidden lg:flex';
              }
            }

            return (
              <PropertyCard
                key={property.id}
                property={property}
                isFavorite={favorites.has(property.id)}
                onToggleFavorite={onToggleFavorite}
                onClick={onSelectProperty}
                className={responsiveClass}
              />
            );
          })}
        </div>
      )}

      {/* Load More Button */}
      {hasMore && (
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={onLoadMore}
            className="px-8 py-3 bg-white border border-nordic-dark/10 hover:border-mosque hover:text-mosque text-nordic-dark font-medium rounded-lg transition-all hover:shadow-md cursor-pointer"
          >
            Load more properties
          </button>
        </div>
      )}
    </section>
  );
}
