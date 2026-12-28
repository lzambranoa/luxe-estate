import {
  AMENITY_FILTERS,
  AmenityFilterKey,
  DEFAULT_MAX_PRICE,
  DEFAULT_MIN_PRICE,
  DEFAULT_PAGE_SIZE,
  MarketFilter,
  PROPERTY_TYPES,
  PropertyFilters,
  PropertyType,
} from '@/types/property';

export type RawSearchParams = Record<string, string | string[] | undefined>;

const PROPERTY_TYPE_SET = new Set<string>(PROPERTY_TYPES);
const AMENITY_KEY_SET = new Set<string>(AMENITY_FILTERS.map((a) => a.key));

function getSingleParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? '';
  return value ?? '';
}

function sanitizeSearchTerm(value: string): string {
  return value.replace(/[,()*%\\]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function parseAmenitiesParam(value: string): AmenityFilterKey[] {
  if (!value) return [];
  const seen = new Set<AmenityFilterKey>();
  for (const part of value.split(',')) {
    const key = part.trim().toLowerCase();
    if (AMENITY_KEY_SET.has(key)) {
      seen.add(key as AmenityFilterKey);
    }
  }
  return Array.from(seen);
}

export function parseHomeSearchParams(raw: RawSearchParams): PropertyFilters {
  const rawPage = Number.parseInt(getSingleParam(raw.page), 10);
  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

  const rawType = getSingleParam(raw.type);
  const type: MarketFilter =
    rawType === 'sale' || rawType === 'rent' ? rawType : 'all';

  const rawCategory = getSingleParam(raw.category);
  const category: 'All' | PropertyType = PROPERTY_TYPE_SET.has(rawCategory)
    ? (rawCategory as PropertyType)
    : 'All';

  const q = sanitizeSearchTerm(getSingleParam(raw.q));

  const rawBeds = Number.parseInt(getSingleParam(raw.beds), 10);
  const minBeds =
    Number.isFinite(rawBeds) && rawBeds >= 0 && rawBeds <= 10 ? rawBeds : 0;

  const rawBaths = Number.parseInt(getSingleParam(raw.baths), 10);
  const minBaths =
    Number.isFinite(rawBaths) && rawBaths >= 0 && rawBaths <= 10 ? rawBaths : 0;

  const rawMinPrice = Number.parseInt(getSingleParam(raw.minPrice), 10);
  const parsedMinPrice =
    Number.isFinite(rawMinPrice) &&
    rawMinPrice >= DEFAULT_MIN_PRICE &&
    rawMinPrice <= DEFAULT_MAX_PRICE
      ? rawMinPrice
      : DEFAULT_MIN_PRICE;

  const rawMaxPrice = Number.parseInt(getSingleParam(raw.maxPrice), 10);
  const parsedMaxPrice =
    Number.isFinite(rawMaxPrice) &&
    rawMaxPrice >= DEFAULT_MIN_PRICE &&
    rawMaxPrice <= DEFAULT_MAX_PRICE
      ? rawMaxPrice
      : DEFAULT_MAX_PRICE;

  const minPrice = Math.min(parsedMinPrice, parsedMaxPrice);
  const maxPrice = Math.max(parsedMinPrice, parsedMaxPrice);

  const amenities = parseAmenitiesParam(getSingleParam(raw.amenities));

  return {
    page,
    pageSize: DEFAULT_PAGE_SIZE,
    type,
    category,
    q,
    minBeds,
    minBaths,
    minPrice,
    maxPrice,
    amenities,
  };
}

export function buildHomeQueryParams(
  filters: Partial<PropertyFilters> & Pick<PropertyFilters, 'page'>
): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.type && filters.type !== 'all') {
    params.set('type', filters.type);
  }
  if (filters.category && filters.category !== 'All') {
    params.set('category', filters.category);
  }
  if (filters.q) {
    params.set('q', filters.q);
  }
  if (filters.minBeds && filters.minBeds > 0) {
    params.set('beds', String(filters.minBeds));
  }
  if (filters.minBaths && filters.minBaths > 0) {
    params.set('baths', String(filters.minBaths));
  }
  if (filters.minPrice && filters.minPrice > DEFAULT_MIN_PRICE) {
    params.set('minPrice', String(filters.minPrice));
  }
  if (filters.maxPrice !== undefined && filters.maxPrice < DEFAULT_MAX_PRICE) {
    params.set('maxPrice', String(filters.maxPrice));
  }
  if (filters.amenities && filters.amenities.length > 0) {
    params.set('amenities', filters.amenities.join(','));
  }
  if (filters.page > 1) {
    params.set('page', String(filters.page));
  }

  return params;
}

export function buildHomeHref(
  filters: Partial<PropertyFilters> & Pick<PropertyFilters, 'page'>
): string {
  const query = buildHomeQueryParams(filters).toString();
  return query ? `/?${query}` : '/';
}

export function countActiveModalFilters(filters: PropertyFilters): number {
  let count = 0;
  if (filters.q.length > 0) count += 1;
  if (filters.category !== 'All') count += 1;
  if (filters.minBeds > 0) count += 1;
  if (filters.minBaths > 0) count += 1;
  if (filters.minPrice > DEFAULT_MIN_PRICE || filters.maxPrice < DEFAULT_MAX_PRICE) {
    count += 1;
  }
  count += filters.amenities.length;
  return count;
}

export function formatCompactPrice(price: number): string {
  if (price >= 1_000_000) {
    const millions = price / 1_000_000;
    return `$${Number.isInteger(millions) ? millions : millions.toFixed(1)}M`;
  }
  if (price >= 1_000) {
    return `$${Math.round(price / 1_000)}k`;
  }
  return `$${price}`;
}
