'use client';

import React from 'react';
import { Icon } from '@/components/common/Icon';
import { useI18n } from '@/components/common/I18nProvider';
import { translatePropertyType } from '@/lib/i18n/dictionaries';

interface HeroSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit?: () => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onToggleFilters?: () => void;
  activeFiltersCount?: number;
}

const CATEGORIES = ['All', 'House', 'Apartment', 'Villa', 'Penthouse'];

export function HeroSearch({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  selectedCategory,
  onSelectCategory,
  onToggleFilters,
  activeFiltersCount = 0,
}: HeroSearchProps) {
  const { dict } = useI18n();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit();
    }
  };

  return (
    <section className="py-12 md:py-16">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        {/* Main Hero Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-nordic-dark leading-tight">
          {dict.hero.titlePrefix}{' '}
          <span className="relative inline-block">
            <span className="relative z-10 font-medium">
              {dict.hero.titleHighlight}
            </span>
            <span className="absolute bottom-2 left-0 w-full h-3 bg-mosque/20 -rotate-1 z-0" />
          </span>
          .
        </h1>

        {/* Search Bar */}
        <form onSubmit={handleSubmit} className="relative group max-w-2xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-nordic-muted group-focus-within:text-mosque transition-colors">
            <Icon name="search" className="text-2xl" />
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={dict.hero.searchPlaceholder}
            className="block w-full pl-12 pr-28 sm:pr-32 py-4 rounded-xl border-none bg-white text-nordic-dark shadow-soft placeholder-nordic-muted/60 focus:ring-2 focus:ring-mosque focus:bg-white transition-all text-lg outline-none"
          />

          <button
            type="submit"
            className="absolute inset-y-2 right-2 px-6 bg-mosque hover:bg-mosque/90 text-white font-medium rounded-lg transition-colors flex items-center justify-center shadow-lg shadow-mosque/20 cursor-pointer"
          >
            {dict.hero.searchButton}
          </button>
        </form>

        {/* Categories / Type Pills */}
        <div className="flex items-center justify-center gap-3 overflow-x-auto hide-scroll py-2 px-4 -mx-4">
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            const label =
              category === 'All'
                ? dict.hero.allCategory
                : translatePropertyType(dict, category);
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-nordic-dark text-white shadow-lg shadow-nordic-dark/10 -translate-y-0.5'
                    : 'bg-white border border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 hover:bg-mosque/5'
                }`}
              >
                {label}
              </button>
            );
          })}

          <div className="w-px h-6 bg-nordic-dark/10 mx-2 shrink-0" />

          <button
            type="button"
            onClick={onToggleFilters}
            className={`whitespace-nowrap flex items-center gap-1.5 px-4 py-2 rounded-full font-medium text-sm transition-colors cursor-pointer ${
              activeFiltersCount > 0
                ? 'bg-mosque/10 text-mosque border border-mosque/30 hover:bg-mosque/15'
                : 'text-nordic-dark hover:bg-black/5'
            }`}
          >
            <Icon name="tune" className="text-base" />
            <span>{dict.hero.filtersButton}</span>
            {activeFiltersCount > 0 && (
              <span className="ml-0.5 min-w-5 h-5 px-1.5 inline-flex items-center justify-center rounded-full bg-mosque text-white text-[11px] font-semibold">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
