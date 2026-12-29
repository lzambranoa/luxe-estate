'use client';

import React, { useEffect, useState } from 'react';
import {
  AMENITY_FILTERS,
  AmenityFilterKey,
  DEFAULT_MAX_PRICE,
  DEFAULT_MIN_PRICE,
  PRICE_STEP,
  PROPERTY_TYPES,
  PropertyFilters,
} from '@/types/property';
import {
  buildHomeQueryParams,
  formatCompactPrice,
} from '@/lib/propertyParams';
import { Icon } from '@/components/common/Icon';
import { useI18n } from '@/components/common/I18nProvider';
import {
  formatMessage,
  translatePropertyType,
} from '@/lib/i18n/dictionaries';

interface SearchFiltersModalProps {
  initialFilters: PropertyFilters;
  onClose: () => void;
  onApply: (next: PropertyFilters) => void;
  onClearAll: () => void;
}

function parseNumericInput(value: string, fallback: number): number {
  const digits = value.replace(/[^\d]/g, '');
  if (!digits) return fallback;
  const parsed = Number.parseInt(digits, 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(DEFAULT_MIN_PRICE, Math.min(DEFAULT_MAX_PRICE, parsed));
}

export function SearchFiltersModal({
  initialFilters,
  onClose,
  onApply,
  onClearAll,
}: SearchFiltersModalProps) {
  const { dict, intlLocale } = useI18n();
  const [draft, setDraft] = useState<PropertyFilters>(initialFilters);
  const [minPriceText, setMinPriceText] = useState<string>(
    initialFilters.minPrice.toLocaleString(intlLocale)
  );
  const [maxPriceText, setMaxPriceText] = useState<string>(
    initialFilters.maxPrice.toLocaleString(intlLocale)
  );
  const [matchCount, setMatchCount] = useState<number | null>(null);
  const [isCounting, setIsCounting] = useState(false);

  // Escape key & body scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  // Debounced live matching count
  useEffect(() => {
    const controller = new AbortController();

    const timer = window.setTimeout(async () => {
      setIsCounting(true);
      try {
        const params = buildHomeQueryParams({ ...draft, page: 1 });
        const query = params.toString();
        const url = query
          ? `/api/properties/count?${query}`
          : '/api/properties/count';

        const response = await fetch(url, {
          signal: controller.signal,
          cache: 'no-store',
        });

        if (!response.ok) {
          throw new Error('Count request failed');
        }

        const data = (await response.json()) as { count?: number };
        if (typeof data.count === 'number') {
          setMatchCount(data.count);
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setMatchCount(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsCounting(false);
        }
      }
    }, 180);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [draft]);

  const minPercent = (draft.minPrice / DEFAULT_MAX_PRICE) * 100;
  const maxPercent = (draft.maxPrice / DEFAULT_MAX_PRICE) * 100;

  const rangeSummary =
    draft.minPrice === DEFAULT_MIN_PRICE &&
    draft.maxPrice === DEFAULT_MAX_PRICE
      ? dict.filters.anyPrice
      : `${formatCompactPrice(draft.minPrice)} – ${
          draft.maxPrice >= DEFAULT_MAX_PRICE
            ? `${formatCompactPrice(DEFAULT_MAX_PRICE)}+`
            : formatCompactPrice(draft.maxPrice)
        }`;

  const updateMinPrice = (rawValue: number) => {
    const clamped = Math.min(rawValue, draft.maxPrice);
    setDraft((prev) => ({ ...prev, minPrice: clamped }));
    setMinPriceText(clamped.toLocaleString(intlLocale));
  };

  const updateMaxPrice = (rawValue: number) => {
    const clamped = Math.max(rawValue, draft.minPrice);
    setDraft((prev) => ({ ...prev, maxPrice: clamped }));
    setMaxPriceText(clamped.toLocaleString(intlLocale));
  };

  const toggleAmenity = (key: AmenityFilterKey) => {
    setDraft((prev) => {
      const exists = prev.amenities.includes(key);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((item) => item !== key)
          : [...prev.amenities, key],
      };
    });
  };

  const handleClear = () => {
    const reset: PropertyFilters = {
      ...draft,
      page: 1,
      q: '',
      category: 'All',
      minBeds: 0,
      minBaths: 0,
      minPrice: DEFAULT_MIN_PRICE,
      maxPrice: DEFAULT_MAX_PRICE,
      amenities: [],
    };
    setDraft(reset);
    setMinPriceText(DEFAULT_MIN_PRICE.toLocaleString(intlLocale));
    setMaxPriceText(DEFAULT_MAX_PRICE.toLocaleString(intlLocale));
    onClearAll();
  };

  const handleApply = () => {
    onApply({
      ...draft,
      q: draft.q.trim(),
      page: 1,
    });
  };

  const countLabel = isCounting
    ? dict.filters.showHomesFallback
    : matchCount === 1
      ? dict.filters.showOneHome
      : matchCount !== null
        ? formatMessage(dict.filters.showHomes, { count: matchCount })
        : dict.filters.showHomesFallback;

  const amenityLabels = dict.enums.amenities as Record<string, string>;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="filters-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-nordic-dark/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <header className="px-6 sm:px-8 py-5 sm:py-6 border-b border-gray-100 flex justify-between items-center bg-white shrink-0">
          <h2
            id="filters-modal-title"
            className="text-2xl font-semibold tracking-tight text-nordic-dark"
          >
            {dict.filters.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.filters.closeAria}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors text-nordic-muted hover:text-nordic-dark cursor-pointer"
          >
            <Icon name="close" className="text-2xl" />
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto hide-scroll p-6 sm:p-8 space-y-9">
          {/* Section 1: Location */}
          <section>
            <label
              htmlFor="filter-location-input"
              className="block text-xs font-semibold text-nordic-muted uppercase tracking-wider mb-3"
            >
              {dict.filters.location}
            </label>
            <div className="relative group">
              <Icon
                name="place"
                className="absolute left-4 top-3.5 text-xl text-gray-400 group-focus-within:text-mosque transition-colors pointer-events-none"
              />
              <input
                id="filter-location-input"
                type="text"
                value={draft.q}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, q: e.target.value }))
                }
                placeholder={dict.filters.locationPlaceholder}
                className="w-full pl-12 pr-4 py-3 bg-clear-day/70 border border-transparent rounded-lg text-nordic-dark placeholder:text-nordic-muted/60 focus:outline-none focus:ring-2 focus:ring-mosque focus:bg-white transition-all shadow-sm"
              />
            </div>
          </section>

          {/* Section 2: Price Range */}
          <section>
            <div className="flex justify-between items-end mb-4">
              <label className="block text-xs font-semibold text-nordic-muted uppercase tracking-wider">
                {dict.filters.priceRange}
              </label>
              <span className="text-sm font-medium text-mosque">
                {rangeSummary}
              </span>
            </div>

            {/* Dual-Handle Slider */}
            <div className="relative h-10 flex items-center mb-5 px-1">
              <div className="relative w-full h-1 bg-gray-200 rounded-full">
                <div
                  className="absolute h-full bg-mosque rounded-full"
                  style={{
                    left: `${minPercent}%`,
                    width: `${Math.max(0, maxPercent - minPercent)}%`,
                  }}
                />
              </div>

              <input
                type="range"
                aria-label={dict.filters.minPriceAria}
                min={DEFAULT_MIN_PRICE}
                max={DEFAULT_MAX_PRICE}
                step={PRICE_STEP}
                value={draft.minPrice}
                onChange={(e) => updateMinPrice(Number(e.target.value))}
                className="luxe-dual-range absolute inset-x-0 w-full h-6 m-0 z-20"
              />
              <input
                type="range"
                aria-label={dict.filters.maxPriceAria}
                min={DEFAULT_MIN_PRICE}
                max={DEFAULT_MAX_PRICE}
                step={PRICE_STEP}
                value={draft.maxPrice}
                onChange={(e) => updateMaxPrice(Number(e.target.value))}
                className="luxe-dual-range absolute inset-x-0 w-full h-6 m-0 z-30"
              />
            </div>

            {/* Min / Max Numeric Inputs */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-clear-day/70 p-3 rounded-lg border border-transparent focus-within:border-mosque/40 focus-within:bg-white transition-colors">
                <label
                  htmlFor="filter-min-price"
                  className="block text-[10px] text-nordic-muted uppercase font-medium mb-1"
                >
                  {dict.filters.minPrice}
                </label>
                <div className="flex items-center">
                  <span className="text-nordic-muted/70 mr-1 text-sm">$</span>
                  <input
                    id="filter-min-price"
                    type="text"
                    inputMode="numeric"
                    value={minPriceText}
                    onChange={(e) => {
                      setMinPriceText(e.target.value);
                      const next = parseNumericInput(
                        e.target.value,
                        DEFAULT_MIN_PRICE
                      );
                      setDraft((prev) => ({
                        ...prev,
                        minPrice: Math.min(next, prev.maxPrice),
                      }));
                    }}
                    onBlur={() =>
                      setMinPriceText(draft.minPrice.toLocaleString(intlLocale))
                    }
                    className="w-full bg-transparent border-0 p-0 text-nordic-dark font-medium focus:outline-none text-sm"
                  />
                </div>
              </div>

              <div className="bg-clear-day/70 p-3 rounded-lg border border-transparent focus-within:border-mosque/40 focus-within:bg-white transition-colors">
                <label
                  htmlFor="filter-max-price"
                  className="block text-[10px] text-nordic-muted uppercase font-medium mb-1"
                >
                  {dict.filters.maxPrice}
                </label>
                <div className="flex items-center">
                  <span className="text-nordic-muted/70 mr-1 text-sm">$</span>
                  <input
                    id="filter-max-price"
                    type="text"
                    inputMode="numeric"
                    value={maxPriceText}
                    onChange={(e) => {
                      setMaxPriceText(e.target.value);
                      const next = parseNumericInput(
                        e.target.value,
                        DEFAULT_MAX_PRICE
                      );
                      setDraft((prev) => ({
                        ...prev,
                        maxPrice: Math.max(next, prev.minPrice),
                      }));
                    }}
                    onBlur={() =>
                      setMaxPriceText(draft.maxPrice.toLocaleString(intlLocale))
                    }
                    className="w-full bg-transparent border-0 p-0 text-nordic-dark font-medium focus:outline-none text-sm"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Property Type & Rooms */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label
                htmlFor="filter-property-type"
                className="block text-xs font-semibold text-nordic-muted uppercase tracking-wider"
              >
                {dict.filters.propertyType}
              </label>
              <div className="relative">
                <select
                  id="filter-property-type"
                  value={draft.category}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      category: e.target.value as PropertyFilters['category'],
                    }))
                  }
                  className="w-full bg-clear-day/70 border border-transparent rounded-lg py-3 pl-4 pr-10 text-nordic-dark appearance-none focus:outline-none focus:ring-2 focus:ring-mosque cursor-pointer text-sm font-medium"
                >
                  <option value="All">{dict.filters.anyType}</option>
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {translatePropertyType(dict, type)}
                    </option>
                  ))}
                </select>
                <Icon
                  name="expand_more"
                  className="absolute right-3 top-3 text-xl text-nordic-muted pointer-events-none"
                />
              </div>
            </div>

            <div className="space-y-4">
              {/* Bedrooms stepper */}
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-nordic-dark">
                  {dict.filters.bedrooms}
                </span>
                <div className="flex items-center space-x-3 bg-clear-day/70 rounded-full p-1">
                  <button
                    type="button"
                    aria-label={dict.filters.decreaseBedsAria}
                    disabled={draft.minBeds === 0}
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        minBeds: Math.max(0, prev.minBeds - 1),
                      }))
                    }
                    className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-nordic-muted hover:text-mosque disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <Icon name="remove" className="text-base" />
                  </button>
                  <span className="text-sm font-semibold min-w-10 text-center text-nordic-dark">
                    {draft.minBeds === 0 ? dict.filters.any : `${draft.minBeds}+`}
                  </span>
                  <button
                    type="button"
                    aria-label={dict.filters.increaseBedsAria}
                    disabled={draft.minBeds >= 10}
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        minBeds: Math.min(10, prev.minBeds + 1),
                      }))
                    }
                    className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-mosque hover:bg-mosque hover:text-white disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <Icon name="add" className="text-base" />
                  </button>
                </div>
              </div>

              {/* Bathrooms stepper */}
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-nordic-dark">
                  {dict.filters.bathrooms}
                </span>
                <div className="flex items-center space-x-3 bg-clear-day/70 rounded-full p-1">
                  <button
                    type="button"
                    aria-label={dict.filters.decreaseBathsAria}
                    disabled={draft.minBaths === 0}
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        minBaths: Math.max(0, prev.minBaths - 1),
                      }))
                    }
                    className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-nordic-muted hover:text-mosque disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <Icon name="remove" className="text-base" />
                  </button>
                  <span className="text-sm font-semibold min-w-10 text-center text-nordic-dark">
                    {draft.minBaths === 0
                      ? dict.filters.any
                      : `${draft.minBaths}+`}
                  </span>
                  <button
                    type="button"
                    aria-label={dict.filters.increaseBathsAria}
                    disabled={draft.minBaths >= 10}
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        minBaths: Math.min(10, prev.minBaths + 1),
                      }))
                    }
                    className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-mosque hover:bg-mosque hover:text-white disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <Icon name="add" className="text-base" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Amenities & Features */}
          <section>
            <label className="block text-xs font-semibold text-nordic-muted uppercase tracking-wider mb-4">
              {dict.filters.amenities}
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {AMENITY_FILTERS.map((amenity) => {
                const isSelected = draft.amenities.includes(amenity.key);
                const label = amenityLabels[amenity.key] ?? amenity.label;
                return (
                  <button
                    key={amenity.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleAmenity(amenity.key)}
                    className={`relative h-full px-4 py-3 rounded-lg border text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-mosque bg-mosque/10 text-mosque font-medium'
                        : 'border-gray-200 bg-white text-nordic-dark/75 hover:border-gray-300'
                    }`}
                  >
                    <Icon
                      name={amenity.icon}
                      className={`text-lg shrink-0 ${
                        isSelected ? 'text-mosque' : 'text-gray-400'
                      }`}
                    />
                    <span className="truncate">{label}</span>
                    {isSelected && (
                      <span
                        className="absolute top-2 right-2 w-2 h-2 bg-mosque rounded-full"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-100 px-6 sm:px-8 py-5 sm:py-6 shrink-0 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleClear}
            className="text-sm font-medium text-nordic-muted hover:text-nordic-dark transition-colors underline decoration-gray-300 underline-offset-4 cursor-pointer"
          >
            {dict.filters.clearAll}
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="bg-mosque hover:bg-[#005544] text-white px-6 sm:px-8 py-3 rounded-lg font-medium shadow-lg shadow-mosque/25 transition-all flex items-center gap-2 active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            <span>{countLabel}</span>
            <Icon name="arrow_forward" className="text-sm" />
          </button>
        </footer>
      </div>
    </div>
  );
}
