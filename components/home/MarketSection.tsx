'use client';

import React from 'react';
import { MarketFilter, Property } from '@/types/property';
import { PropertyCard } from './PropertyCard';
import { Pagination } from './Pagination';
import { useI18n } from '@/components/common/I18nProvider';

interface MarketSectionProps {
  properties: Property[];
  favorites: Set<string>;
  onToggleFavorite: (id: string, property?: Property) => void;
  activeFilter: MarketFilter;
  onFilterChange: (filter: MarketFilter) => void;
  onSelectProperty?: (property: Property) => void;
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalCount: number;
    pageSize: number;
    buildHref: (page: number) => string;
    onPageNavigate?: () => void;
  };
  isLoading?: boolean;
  hideFilterTabs?: boolean;
}

export function MarketSection({
  properties,
  favorites,
  onToggleFavorite,
  activeFilter,
  onFilterChange,
  onSelectProperty,
  pagination,
  isLoading = false,
  hideFilterTabs = false,
}: MarketSectionProps) {
  const { dict } = useI18n();

  const filterTabs: Array<{ id: MarketFilter; label: string }> = [
    { id: 'all', label: dict.market.all },
    { id: 'sale', label: dict.market.buy },
    { id: 'rent', label: dict.market.rent },
  ];

  return (
    <section
      className={
        isLoading ? 'opacity-65 transition-opacity' : 'transition-opacity'
      }
    >
      {/* Section Header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-2xl font-light text-nordic-dark">
            {dict.market.title}
          </h2>
          <p className="text-nordic-muted mt-1 text-sm">
            {dict.market.subtitle}
          </p>
        </div>

        {/* Desktop Buy / Rent / All filter tabs */}
        {!hideFilterTabs && (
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
        )}
      </div>

      {/* Mobile filter tabs */}
      {!hideFilterTabs && (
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
      )}

      {/* Grid of properties */}
      {properties.length === 0 ? (
        <div className="text-center py-12 bg-white/40 rounded-2xl border border-dashed border-nordic-dark/10">
          <p className="text-nordic-muted text-base">{dict.market.empty}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              isFavorite={favorites.has(property.id)}
              onToggleFavorite={(id) => onToggleFavorite(id, property)}
              onClick={onSelectProperty}
            />
          ))}
        </div>
      )}

      {/* Server-side Pagination */}
      {pagination && (
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          totalCount={pagination.totalCount}
          pageSize={pagination.pageSize}
          buildHref={pagination.buildHref}
          onPageNavigate={pagination.onPageNavigate}
        />
      )}
    </section>
  );
}
