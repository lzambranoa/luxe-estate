'use client';

import React, { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import {
  DEFAULT_MAX_PRICE,
  MarketFilter,
  PaginatedProperties,
  Property,
  PropertyFilters,
} from '@/types/property';
import { buildHomeHref } from '@/lib/propertyParams';
import { Navbar } from '@/components/common/Navbar';
import { HeroSearch } from '@/components/home/HeroSearch';
import { FeaturedCollections } from '@/components/home/FeaturedCollections';
import { MarketSection } from '@/components/home/MarketSection';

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
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [viewMode, setViewMode] = useState<'browse' | 'saved' | 'sell'>('browse');
  const [searchDraft, setSearchDraft] = useState<string | null>(null);
  const [showFiltersPanel, setShowFiltersPanel] = useState<boolean>(false);
  const [priceDraft, setPriceDraft] = useState<number | null>(null);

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
  const currentPriceValue = priceDraft ?? filters.maxPrice;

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

  const handleResetFilters = () => {
    setSearchDraft(null);
    setPriceDraft(null);
    setViewMode('browse');
    startTransition(() => {
      router.push('/', { scroll: false });
    });
  };

  const scrollToMarket = () => {
    const el = document.getElementById('market-section');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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
          onToggleFilters={() => setShowFiltersPanel((prev) => !prev)}
        />

        {/* Collapsible Advanced Filters Drawer */}
        {showFiltersPanel && (
          <div className="max-w-2xl mx-auto mb-10 p-6 bg-white rounded-2xl shadow-soft border border-nordic-dark/10 transition-all">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-nordic-dark/5">
              <h3 className="font-medium text-nordic-dark text-base">
                Refine Search
              </h3>
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs text-mosque hover:underline font-medium cursor-pointer"
              >
                Reset All
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-nordic-muted uppercase tracking-wider mb-2">
                  Min Bedrooms:{' '}
                  {filters.minBeds === 0 ? 'Any' : `${filters.minBeds}+ Beds`}
                </label>
                <div className="flex gap-2">
                  {[0, 1, 2, 3, 4].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => navigateWithFilters({ minBeds: num })}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        filters.minBeds === num
                          ? 'bg-mosque text-white border-mosque'
                          : 'bg-clear-day text-nordic-dark border-nordic-dark/10 hover:border-mosque'
                      }`}
                    >
                      {num === 0 ? 'Any' : `${num}+`}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-nordic-muted uppercase tracking-wider mb-2">
                  Max Price:{' '}
                  {currentPriceValue >= DEFAULT_MAX_PRICE
                    ? 'No limit'
                    : `$${(currentPriceValue / 1000).toLocaleString('en-US')}k`}
                </label>
                <input
                  type="range"
                  min="50000"
                  max={DEFAULT_MAX_PRICE}
                  step="50000"
                  value={currentPriceValue}
                  onChange={(e) => setPriceDraft(Number(e.target.value))}
                  onMouseUp={() => {
                    const nextMax = currentPriceValue;
                    setPriceDraft(null);
                    navigateWithFilters({ maxPrice: nextMax });
                  }}
                  onTouchEnd={() => {
                    const nextMax = currentPriceValue;
                    setPriceDraft(null);
                    navigateWithFilters({ maxPrice: nextMax });
                  }}
                  onKeyUp={() => {
                    const nextMax = currentPriceValue;
                    setPriceDraft(null);
                    navigateWithFilters({ maxPrice: nextMax });
                  }}
                  className="w-full accent-mosque"
                />
              </div>
            </div>
          </div>
        )}

        {/* Saved Homes Header view indicator */}
        {isSavedView && (
          <div className="mb-8 p-4 bg-hint-of-green/40 border border-mosque/20 rounded-xl flex items-center justify-between">
            <div>
              <h2 className="text-lg font-medium text-nordic-dark">
                Saved Homes ({savedMap.size})
              </h2>
              <p className="text-xs text-nordic-muted">
                Properties you have bookmarked during this session.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setViewMode('browse')}
              className="text-sm font-medium text-mosque hover:underline cursor-pointer"
            >
              Back to all properties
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
        </div>
      </main>
    </div>
  );
}
