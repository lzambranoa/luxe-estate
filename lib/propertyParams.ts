import {
  DEFAULT_MAX_PRICE,
  DEFAULT_PAGE_SIZE,
  MarketFilter,
  PROPERTY_TYPES,
  PropertyFilters,
  PropertyType,
} from '@/types/property';

export type RawSearchParams = Record<string, string | string[] | undefined>;

const PROPERTY_TYPE_SET = new Set<string>(PROPERTY_TYPES);

function getSingleParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? '';
  return value ?? '';
}

function sanitizeSearchTerm(value: string): string {
  return value.replace(/[,()*%\\]/g, ' ').replace(/\s+/g, ' ').trim();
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

  const rawMaxPrice = Number.parseInt(getSingleParam(raw.maxPrice), 10);
  const maxPrice =
    Number.isFinite(rawMaxPrice) &&
    rawMaxPrice >= 50000 &&
    rawMaxPrice <= DEFAULT_MAX_PRICE
      ? rawMaxPrice
      : DEFAULT_MAX_PRICE;

  return {
    page,
    pageSize: DEFAULT_PAGE_SIZE,
    type,
    category,
    q,
    minBeds,
    maxPrice,
  };
}

export function buildHomeHref(
  filters: Partial<PropertyFilters> & Pick<PropertyFilters, 'page'>
): string {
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
  if (filters.maxPrice && filters.maxPrice < DEFAULT_MAX_PRICE) {
    params.set('maxPrice', String(filters.maxPrice));
  }
  if (filters.page > 1) {
    params.set('page', String(filters.page));
  }

  const query = params.toString();
  return query ? `/?${query}` : '/';
}
