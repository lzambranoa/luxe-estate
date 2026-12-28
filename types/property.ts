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
export const DEFAULT_MIN_PRICE = 0;
export const DEFAULT_MAX_PRICE = 10000000;
export const PRICE_STEP = 50000;
export const MIN_FEATURED_PROPERTIES = 2;

export const AMENITY_FILTERS = [
  {
    key: 'pool',
    label: 'Swimming Pool',
    icon: 'pool',
    matches: [
      'Swimming Pool',
      'Infinity Pool',
      'Lap Pool',
      'Lagoon Pool',
      'Rooftop Pool',
    ],
  },
  {
    key: 'gym',
    label: 'Gym',
    icon: 'fitness_center',
    matches: [
      'Gym',
      'Private Gym',
      'Building Fitness Center',
      'Fitness Deck',
    ],
  },
  {
    key: 'parking',
    label: 'Parking',
    icon: 'local_parking',
    matches: [
      'Parking',
      'Valet Parking',
      'Covered Parking',
      'Electric Vehicle Charging',
    ],
  },
  {
    key: 'ac',
    label: 'Air Conditioning',
    icon: 'ac_unit',
    matches: ['Air Conditioning', 'Central Heating & Cooling'],
  },
  {
    key: 'wifi',
    label: 'High-speed Wifi',
    icon: 'wifi',
    matches: ['High-speed Wifi', 'Smart Home System'],
  },
  {
    key: 'terrace',
    label: 'Patio / Terrace',
    icon: 'deck',
    matches: [
      'Patio / Terrace',
      'Panoramic Terrace',
      'Expansive Terrace',
      'Oceanfront Balcony',
      'Wrap-Around Deck',
      'Private Roof Deck',
      'Private Courtyard',
      'Ocean Breezes Terrace',
      'Oceanfront Lanai',
      'Rooftop Terrace',
    ],
  },
] as const;

export type AmenityFilterKey = (typeof AMENITY_FILTERS)[number]['key'];

export interface PropertySpecs {
  beds: number;
  baths: number;
  sqm: number;
}

export interface PropertyImage {
  id: string;
  url: string;
  alt?: string;
  sortOrder: number;
  isCover: boolean;
}

export interface PropertyAgent {
  name: string;
  title: string;
  avatarUrl?: string;
  phone?: string;
  email?: string;
}

export interface PropertyCoordinates {
  lat: number;
  lng: number;
}

export interface Property {
  id: string;
  slug: string;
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

export interface PropertyDetail extends Property {
  images: PropertyImage[];
  description?: string;
  garage: number;
  amenities: string[];
  coordinates?: PropertyCoordinates;
  agent?: PropertyAgent;
  updatedAt?: string;
}

export interface PropertyFilters {
  page: number;
  pageSize: number;
  type: MarketFilter;
  category: 'All' | PropertyType;
  q: string;
  minBeds: number;
  minBaths: number;
  minPrice: number;
  maxPrice: number;
  amenities: AmenityFilterKey[];
}

export interface PaginatedProperties {
  items: Property[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
