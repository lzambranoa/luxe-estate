'use client';

import React, { useState, useMemo } from 'react';
import { Navbar } from '@/components/common/Navbar';
import { HeroSearch } from '@/components/home/HeroSearch';
import { FeaturedCollections } from '@/components/home/FeaturedCollections';
import { MarketSection } from '@/components/home/MarketSection';
import {
  featuredProperties,
  marketProperties,
  mockProperties,
} from '@/data/mockProperties';

export default function HomeScreen() {
  // Navigation & Filtering States
  const [navTab, setNavTab] = useState<string>('Buy');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [marketFilter, setMarketFilter] = useState<'all' | 'sale' | 'rent'>('all');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [showFiltersPanel, setShowFiltersPanel] = useState<boolean>(false);
  const [minBedrooms, setMinBedrooms] = useState<number>(0);
  const [priceRange, setPriceRange] = useState<number>(10000000);
  const [loadedCount, setLoadedCount] = useState<number>(6);

  // Toggle favorite for any property
  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Handle Tab navigation changes
  const handleNavTabChange = (tab: string) => {
    setNavTab(tab);
    if (tab === 'Buy') {
      setMarketFilter('sale');
    } else if (tab === 'Rent') {
      setMarketFilter('rent');
    } else if (tab === 'Sell') {
      // Keep state or notify user
    }
  };

  // Filter Featured Properties
  const filteredFeatured = useMemo(() => {
    if (navTab === 'Saved Homes') {
      return featuredProperties.filter((p) => favorites.has(p.id));
    }

    return featuredProperties.filter((property) => {
      // Category filter
      if (selectedCategory !== 'All' && property.propertyType !== selectedCategory) {
        return false;
      }
      // Text search
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchTitle = property.title.toLowerCase().includes(query);
        const matchLocation = property.location.toLowerCase().includes(query);
        const matchCity = property.city.toLowerCase().includes(query);
        if (!matchTitle && !matchLocation && !matchCity) return false;
      }
      // Bedroom filter
      if (minBedrooms > 0 && property.specs.beds < minBedrooms) {
        return false;
      }
      // Price filter
      if (property.price > priceRange) {
        return false;
      }
      return true;
    });
  }, [favorites, navTab, selectedCategory, searchQuery, minBedrooms, priceRange]);

  // Filter Market Properties
  const filteredMarket = useMemo(() => {
    const list = marketProperties;

    // If user clicked "Saved Homes" nav tab
    if (navTab === 'Saved Homes') {
      return mockProperties.filter((p) => favorites.has(p.id));
    }

    return list.filter((property) => {
      // Listing type (All, Buy, Rent)
      if (marketFilter === 'sale' && property.listingType !== 'sale') return false;
      if (marketFilter === 'rent' && property.listingType !== 'rent') return false;

      // Category filter
      if (selectedCategory !== 'All' && property.propertyType !== selectedCategory) {
        return false;
      }

      // Text search
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchTitle = property.title.toLowerCase().includes(query);
        const matchLocation = property.location.toLowerCase().includes(query);
        const matchCity = property.city.toLowerCase().includes(query);
        if (!matchTitle && !matchLocation && !matchCity) return false;
      }

      // Bedroom filter
      if (minBedrooms > 0 && property.specs.beds < minBedrooms) {
        return false;
      }

      // Price filter
      if (property.price > priceRange) {
        return false;
      }

      return true;
    });
  }, [
    favorites,
    navTab,
    marketFilter,
    selectedCategory,
    searchQuery,
    minBedrooms,
    priceRange,
  ]);

  // Paginated visible market properties
  const displayedMarket = useMemo(() => {
    // If not searching and on default "All", show up to loadedCount (starts at 6)
    if (!searchQuery && selectedCategory === 'All' && minBedrooms === 0) {
      return filteredMarket.slice(0, loadedCount);
    }
    return filteredMarket;
  }, [filteredMarket, loadedCount, searchQuery, selectedCategory, minBedrooms]);

  const hasMoreMarket =
    !searchQuery &&
    selectedCategory === 'All' &&
    minBedrooms === 0 &&
    loadedCount < filteredMarket.length;

  const handleLoadMore = () => {
    setLoadedCount((prev) => Math.min(prev + 4, filteredMarket.length));
  };

  return (
    <div className="min-h-screen bg-background-light text-nordic-dark font-display selection:bg-mosque selection:text-white">
      {/* Sticky Navigation Bar */}
      <Navbar
        activeTab={navTab}
        onTabChange={handleNavTabChange}
        savedCount={favorites.size}
      />

      {/* Main Discover Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Hero & Search Section */}
        <HeroSearch
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={() => {}}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onToggleFilters={() => setShowFiltersPanel(!showFiltersPanel)}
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
                onClick={() => {
                  setMinBedrooms(0);
                  setPriceRange(10000000);
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="text-xs text-mosque hover:underline font-medium"
              >
                Reset All
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-nordic-muted uppercase tracking-wider mb-2">
                  Min Bedrooms: {minBedrooms === 0 ? 'Any' : `${minBedrooms}+ Beds`}
                </label>
                <div className="flex gap-2">
                  {[0, 1, 2, 3, 4].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setMinBedrooms(num)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        minBedrooms === num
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
                  Max Price: {priceRange >= 10000000 ? 'No limit' : `$${(priceRange / 1000).toLocaleString('en-US')}k`}
                </label>
                <input
                  type="range"
                  min="50000"
                  max="10000000"
                  step="50000"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-mosque"
                />
              </div>
            </div>
          </div>
        )}

        {/* Saved Homes Header view indicator */}
        {navTab === 'Saved Homes' && (
          <div className="mb-8 p-4 bg-hint-of-green/40 border border-mosque/20 rounded-xl flex items-center justify-between">
            <div>
              <h2 className="text-lg font-medium text-nordic-dark">
                Saved Homes ({favorites.size})
              </h2>
              <p className="text-xs text-nordic-muted">
                Properties you have bookmarked for quick access.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setNavTab('Buy')}
              className="text-sm font-medium text-mosque hover:underline"
            >
              Back to all properties
            </button>
          </div>
        )}

        {/* Featured Collections Section */}
        {navTab !== 'Saved Homes' && (
          <FeaturedCollections
            properties={filteredFeatured}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onViewAll={() => {
              // Smooth scroll to market or expand view
              const el = document.getElementById('market-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        )}

        {/* New in Market Section */}
        <div id="market-section">
          <MarketSection
            properties={displayedMarket}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            activeFilter={marketFilter}
            onFilterChange={setMarketFilter}
            onLoadMore={handleLoadMore}
            hasMore={hasMoreMarket}
          />
        </div>
      </main>
    </div>
  );
}
