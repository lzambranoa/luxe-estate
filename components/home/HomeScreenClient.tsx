'use client';

import React, { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import {
  AMENITY_FILTERS,
  DEFAULT_MAX_PRICE,
  DEFAULT_MIN_PRICE,
  MarketFilter,
  PaginatedProperties,
  Property,
  PropertyFilters,
} from '@/types/property';
import {
  buildHomeHref,
  countActiveModalFilters,
  formatCompactPrice,
} from '@/lib/propertyParams';
import { Navbar } from '@/components/common/Navbar';
import { HeroSearch } from '@/components/home/HeroSearch';
import { SearchFiltersModal } from '@/components/home/SearchFiltersModal';
import { FeaturedCollections } from '@/components/home/FeaturedCollections';
import { MarketSection } from '@/components/home/MarketSection';
import { Icon } from '@/components/common/Icon';
import { useI18n } from '@/components/common/I18nProvider';

interface HomeScreenClientProps {
  featuredProperties: Property[];
  marketPage: PaginatedProperties;
  filters: PropertyFilters;
}

export function HomeScreenClient({
  featuredProperties,
  marketPage,
  filters,
}: HomeScreenClientProps) {
  const { dict } = useI18n();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [viewMode, setViewMode] = useState<'browse' | 'saved' | 'sell'>(
    'browse'
  );
  const [searchDraft, setSearchDraft] = useState<string | null>(null);
  const [showFiltersModal, setShowFiltersModal] = useState<boolean>(false);

  // Saved homes kept in client state until Auth + favorites table exist.
  const [savedMap, setSavedMap] = useState<Map<string, Property>>(new Map());
  const favorites = new Set(savedMap.keys());

  const navTab =
    viewMode === 'saved'
      ? 'Saved Homes'
      : viewMode === 'sell'
        ? 'Sell'
        : filters.type === 'rent'
          ? 'Rent'
          : 'Buy';

  const currentSearchValue = searchDraft ?? filters.q;
  const activeFiltersCount = countActiveModalFilters(filters);

  const navigateWithFilters = (
    next: Partial<PropertyFilters>,
    resetPage = true
  ) => {
    const merged: PropertyFilters = {
      ...filters,
      ...next,
      page: resetPage ? 1 : (next.page ?? filters.page),
    };
    const href = buildHomeHref(merged);
    startTransition(() => {
      router.push(href, { scroll: false });
    });
  };

  const handleToggleFavorite = (id: string, property?: Property) => {
    setSavedMap((prev) => {
      const next = new Map(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        const resolved =
          property ??
          featuredProperties.find((p) => p.id === id) ??
          marketPage.items.find((p) => p.id === id);
        if (resolved) {
          next.set(id, resolved);
        }
      }
      return next;
    });
  };

  const handleNavTabChange = (tab: string) => {
    if (tab === 'Saved Homes') {
      setViewMode('saved');
    } else if (tab === 'Sell') {
      setViewMode('sell');
    } else if (tab === 'Buy') {
      setViewMode('browse');
      navigateWithFilters({ type: 'sale' });
    } else if (tab === 'Rent') {
      setViewMode('browse');
      navigateWithFilters({ type: 'rent' });
    }
  };

  const handleMarketFilterChange = (type: MarketFilter) => {
    setViewMode('browse');
    navigateWithFilters({ type });
  };

  const handleCategoryChange = (category: string) => {
    navigateWithFilters({
      category: category as PropertyFilters['category'],
    });
  };

  const handleSearchSubmit = () => {
    const trimmed = currentSearchValue.trim();
    setSearchDraft(null);
    navigateWithFilters({ q: trimmed });
  };

  const handleApplyModalFilters = (next: PropertyFilters) => {
    setSearchDraft(null);
    setShowFiltersModal(false);
    setViewMode('browse');
    navigateWithFilters(next, true);
  };

  const handleResetFilters = () => {
    setSearchDraft(null);
    setShowFiltersModal(false);
    setViewMode('browse');
    startTransition(() => {
      router.push('/', { scroll: false });
    });
  };

  const scrollToMarket = () => {
    const el = document.getElementById('market-section');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const amenityLabels = dict.enums.amenities as Record<string, string>;
  const activeChips: Array<{ key: string; label: string; onRemove: () => void }> =
    [];

  if (filters.q) {
    activeChips.push({
      key: 'q',
      label: `"${filters.q}"`,
      onRemove: () => {
        setSearchDraft(null);
        navigateWithFilters({ q: '' });
      },
    });
  }
  if (
    filters.minPrice > DEFAULT_MIN_PRICE ||
    filters.maxPrice < DEFAULT_MAX_PRICE
  ) {
    activeChips.push({
      key: 'price',
      label: `${formatCompactPrice(filters.minPrice)} – ${
        filters.maxPrice >= DEFAULT_MAX_PRICE
          ? `${formatCompactPrice(DEFAULT_MAX_PRICE)}+`
          : formatCompactPrice(filters.maxPrice)
      }`,
      onRemove: () =>
        navigateWithFilters({
          minPrice: DEFAULT_MIN_PRICE,
          maxPrice: DEFAULT_MAX_PRICE,
        }),
    });
  }
  if (filters.minBeds > 0) {
    activeChips.push({
      key: 'beds',
      label: `${filters.minBeds}+ ${dict.featured.beds}`,
      onRemove: () => navigateWithFilters({ minBeds: 0 }),
    });
  }
  if (filters.minBaths > 0) {
    activeChips.push({
      key: 'baths',
      label: `${filters.minBaths}+ ${dict.featured.baths}`,
      onRemove: () => navigateWithFilters({ minBaths: 0 }),
    });
  }
  for (const amenityKey of filters.amenities) {
    const def = AMENITY_FILTERS.find((item) => item.key === amenityKey);
    if (!def) continue;
    activeChips.push({
      key: `amenity-${amenityKey}`,
      label: amenityLabels[amenityKey] ?? def.label,
      onRemove: () =>
        navigateWithFilters({
          amenities: filters.amenities.filter((item) => item !== amenityKey),
        }),
    });
  }

  const isSavedView = navTab === 'Saved Homes';
  const displayedMarket = isSavedView
    ? Array.from(savedMap.values())
    : marketPage.items;

  return (
    <div className="min-h-screen bg-background-light text-nordic-dark font-display selection:bg-mosque selection:text-white">
      {/* Sticky Navigation Bar */}
      <Navbar
        activeTab={navTab}
        onTabChange={handleNavTabChange}
        savedCount={savedMap.size}
      />

      {/* Main Discover Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Hero & Search Section */}
        <HeroSearch
          searchQuery={currentSearchValue}
          onSearchChange={setSearchDraft}
          onSearchSubmit={handleSearchSubmit}
          selectedCategory={filters.category}
          onSelectCategory={handleCategoryChange}
          onToggleFilters={() => setShowFiltersModal(true)}
          activeFiltersCount={activeFiltersCount}
        />

        {/* Active filter summary chips */}
        {!isSavedView && activeChips.length > 0 && (
          <div className="max-w-4xl mx-auto mb-10 flex flex-wrap items-center justify-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.onRemove}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-mosque/25 text-xs font-medium text-nordic-dark hover:border-mosque hover:text-mosque transition-colors cursor-pointer"
              >
                <span>{chip.label}</span>
                <Icon name="close" className="text-sm text-nordic-muted" />
              </button>
            ))}
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-2 py-1 text-xs font-medium text-mosque hover:underline cursor-pointer"
            >
              {dict.market.clearAllShort}
            </button>
          </div>
        )}

        {/* Saved Homes Header view indicator */}
        {isSavedView && (
          <div className="mb-8 p-4 bg-hint-of-green/40 border border-mosque/20 rounded-xl flex items-center justify-between">
            <div>
              <h2 className="text-lg font-medium text-nordic-dark">
                {dict.market.savedTitle} ({savedMap.size})
              </h2>
              <p className="text-xs text-nordic-muted">
                {dict.market.savedSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setViewMode('browse')}
              className="text-sm font-medium text-mosque hover:underline cursor-pointer"
            >
              {dict.market.backToAll}
            </button>
          </div>
        )}

        {/* Featured Collections Section */}
        {!isSavedView && (
          <FeaturedCollections
            properties={featuredProperties}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onViewAll={scrollToMarket}
          />
        )}

        {/* New in Market Section (Server-Paginated) */}
        <div id="market-section" className="scroll-mt-24">
          <MarketSection
            properties={displayedMarket}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            activeFilter={filters.type}
            onFilterChange={handleMarketFilterChange}
            isLoading={isPending}
            hideFilterTabs={isSavedView}
            pagination={
              isSavedView
                ? undefined
                : {
                    currentPage: marketPage.page,
                    totalPages: marketPage.totalPages,
                    totalCount: marketPage.totalCount,
                    pageSize: marketPage.pageSize,
                    buildHref: (page) => buildHomeHref({ ...filters, page }),
                    onPageNavigate: scrollToMarket,
                  }
            }
          />

          {!isSavedView &&
            displayedMarket.length === 0 &&
            activeFiltersCount > 0 && (
              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-mosque text-white text-sm font-medium hover:bg-[#005544] transition-colors cursor-pointer"
                >
                  {dict.market.clearAll}
                </button>
              </div>
            )}
        </div>
      </main>

      {/* Search Filters Modal */}
      {showFiltersModal && (
        <SearchFiltersModal
          initialFilters={filters}
          onClose={() => setShowFiltersModal(false)}
          onApply={handleApplyModalFilters}
          onClearAll={handleResetFilters}
        />
      )}
    </div>
  );
}
