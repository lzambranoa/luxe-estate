export const PROPERTY_TYPES = [
  'House',
  'Apartment',
  'Villa',
  'Penthouse',
  'Studio',
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number];

export type ListingType = 'sale' | 'rent';

export type MarketFilter = 'all' | ListingType;

export const DEFAULT_PAGE_SIZE = 6;
export const DEFAULT_MAX_PRICE = 10000000;
export const MIN_FEATURED_PROPERTIES = 2;

export interface PropertySpecs {
  beds: number;
  baths: number;
  sqm: number;
}

export interface Property {
  id: string;
  title: string;
  location: string;
  city: string;
  price: number;
  currency?: string;
  listingType: ListingType;
  propertyType: PropertyType;
  specs: PropertySpecs;
  imageUrl: string;
  imageAlt?: string;
  badge?: string;
  isExclusive?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  featuredOrder?: number;
}

export interface PropertyFilters {
  page: number;
  pageSize: number;
  type: MarketFilter;
  category: 'All' | PropertyType;
  q: string;
  minBeds: number;
  maxPrice: number;
}

export interface PaginatedProperties {
  items: Property[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
