export type PropertyType = 'House' | 'Apartment' | 'Villa' | 'Penthouse' | 'Studio';

export type ListingType = 'sale' | 'rent';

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
