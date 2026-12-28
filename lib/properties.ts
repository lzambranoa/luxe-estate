import 'server-only';

import {
  AMENITY_FILTERS,
  DEFAULT_MAX_PRICE,
  DEFAULT_MIN_PRICE,
  MIN_FEATURED_PROPERTIES,
  PaginatedProperties,
  Property,
  PropertyDetail,
  PropertyFilters,
  PropertyImage,
  PropertyType,
} from '@/types/property';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export { parseHomeSearchParams, buildHomeHref } from '@/lib/propertyParams';

export interface PropertyRow {
  id: number;
  slug: string;
  title: string;
  location: string;
  city: string;
  price: number | string;
  currency: string;
  listing_type: 'sale' | 'rent';
  property_type: PropertyType;
  beds: number;
  baths: number | string;
  sqm: number;
  image_url: string;
  image_alt: string | null;
  badge: string | null;
  is_exclusive: boolean;
  is_new_arrival: boolean;
  is_featured: boolean;
  featured_order: number | null;
  description?: string | null;
  garage?: number | null;
  amenities?: string[] | null;
  latitude?: number | null;
  longitude?: number | null;
  agent_name?: string | null;
  agent_title?: string | null;
  agent_avatar_url?: string | null;
  agent_phone?: string | null;
  agent_email?: string | null;
  created_at: string;
  updated_at: string;
}

interface PropertyImageRow {
  id: number;
  property_id: number;
  url: string;
  alt: string | null;
  sort_order: number;
  is_cover: boolean;
}

export function mapRowToProperty(row: PropertyRow): Property {
  return {
    id: row.slug,
    slug: row.slug,
    title: row.title,
    location: row.location,
    city: row.city,
    price: Number(row.price),
    currency: row.currency,
    listingType: row.listing_type,
    propertyType: row.property_type,
    specs: {
      beds: Number(row.beds),
      baths: Number(row.baths),
      sqm: Number(row.sqm),
    },
    imageUrl: row.image_url,
    imageAlt: row.image_alt ?? undefined,
    badge: row.badge ?? undefined,
    isExclusive: row.is_exclusive,
    isNewArrival: row.is_new_arrival,
    isFeatured: row.is_featured,
    featuredOrder: row.featured_order ?? undefined,
  };
}

const PROPERTY_SELECT_COLUMNS =
  'id, slug, title, location, city, price, currency, listing_type, property_type, beds, baths, sqm, image_url, image_alt, badge, is_exclusive, is_new_arrival, is_featured, featured_order, created_at, updated_at';

const PROPERTY_DETAIL_SELECT_COLUMNS =
  `${PROPERTY_SELECT_COLUMNS}, description, garage, amenities, latitude, longitude, agent_name, agent_title, agent_avatar_url, agent_phone, agent_email`;

function applySharedFilters<
  T extends {
    eq: (column: string, value: string) => T;
    gte: (column: string, value: number) => T;
    lte: (column: string, value: number) => T;
    or: (filters: string) => T;
    overlaps: (column: string, value: readonly string[]) => T;
  },
>(query: T, filters: PropertyFilters, includeListingType: boolean): T {
  let next = query;

  if (includeListingType && filters.type !== 'all') {
    next = next.eq('listing_type', filters.type);
  }
  if (filters.category !== 'All') {
    next = next.eq('property_type', filters.category);
  }
  if (filters.minBeds > 0) {
    next = next.gte('beds', filters.minBeds);
  }
  if (filters.minBaths > 0) {
    next = next.gte('baths', filters.minBaths);
  }
  if (filters.minPrice > DEFAULT_MIN_PRICE) {
    next = next.gte('price', filters.minPrice);
  }
  if (filters.maxPrice < DEFAULT_MAX_PRICE) {
    next = next.lte('price', filters.maxPrice);
  }
  if (filters.q) {
    const pattern = `*${filters.q}*`;
    next = next.or(
      `title.ilike.${pattern},location.ilike.${pattern},city.ilike.${pattern}`
    );
  }
  for (const amenityKey of filters.amenities) {
    const definition = AMENITY_FILTERS.find((item) => item.key === amenityKey);
    if (!definition) continue;

    if (amenityKey === 'parking') {
      const arrayLiteral = definition.matches
        .map((label) => `"${label.replace(/"/g, '\\"')}"`)
        .join(',');
      next = next.or(`garage.gt.0,amenities.ov.{${arrayLiteral}}`);
    } else {
      next = next.overlaps('amenities', definition.matches);
    }
  }

  return next;
}

export interface FeaturedCollectionResult {
  items: Property[];
  fallbackSlugs: string[];
}

export function hasRestrictiveFilters(filters: PropertyFilters): boolean {
  return (
    filters.category !== 'All' ||
    filters.q.length > 0 ||
    filters.minBeds > 0 ||
    filters.minBaths > 0 ||
    filters.minPrice > DEFAULT_MIN_PRICE ||
    filters.maxPrice < DEFAULT_MAX_PRICE ||
    filters.amenities.length > 0
  );
}

export async function countMatchingProperties(
  filters: PropertyFilters
): Promise<number> {
  const supabase = createSupabaseServerClient();

  let featuredQuery = supabase
    .from('properties')
    .select('id', { count: 'exact', head: true })
    .eq('is_featured', true);
  featuredQuery = applySharedFilters(featuredQuery, filters, false);

  let marketQuery = supabase
    .from('properties')
    .select('id', { count: 'exact', head: true })
    .eq('is_featured', false);
  marketQuery = applySharedFilters(marketQuery, filters, true);

  const [featuredRes, marketRes] = await Promise.all([
    featuredQuery,
    marketQuery,
  ]);

  if (featuredRes.error) {
    throw new Error(
      `Failed to count featured properties: ${featuredRes.error.message}`
    );
  }
  if (marketRes.error) {
    throw new Error(
      `Failed to count market properties: ${marketRes.error.message}`
    );
  }

  return (featuredRes.count ?? 0) + (marketRes.count ?? 0);
}

function applyExcludeSlugs<
  T extends {
    not: (column: string, operator: string, value: string) => T;
  },
>(query: T, excludeSlugs: string[]): T {
  if (excludeSlugs.length === 0) return query;
  const serialized = excludeSlugs
    .map((slug) => `"${slug.replace(/"/g, '\\"')}"`)
    .join(',');
  return query.not('slug', 'in', `(${serialized})`);
}

export async function getFeaturedCollection(
  filters: PropertyFilters
): Promise<FeaturedCollectionResult> {
  const supabase = createSupabaseServerClient();

  let query = supabase
    .from('properties')
    .select(PROPERTY_SELECT_COLUMNS)
    .eq('is_featured', true);

  query = applySharedFilters(query, filters, false);

  const { data, error } = await query
    .order('featured_order', { ascending: true, nullsFirst: false })
    .order('id', { ascending: true });

  if (error) {
    throw new Error(`Failed to load featured properties: ${error.message}`);
  }

  const featuredItems = ((data ?? []) as PropertyRow[]).map(mapRowToProperty);

  if (
    hasRestrictiveFilters(filters) ||
    featuredItems.length >= MIN_FEATURED_PROPERTIES
  ) {
    return {
      items: featuredItems,
      fallbackSlugs: [],
    };
  }

  const needed = MIN_FEATURED_PROPERTIES - featuredItems.length;

  const { data: fallbackData, error: fallbackError } = await supabase
    .from('properties')
    .select(PROPERTY_SELECT_COLUMNS)
    .eq('is_featured', false)
    .order('price', { ascending: false })
    .order('id', { ascending: true })
    .limit(needed);

  if (fallbackError) {
    throw new Error(
      `Failed to load fallback featured properties: ${fallbackError.message}`
    );
  }

  const fallbackItems = ((fallbackData ?? []) as PropertyRow[]).map(
    mapRowToProperty
  );

  return {
    items: [...featuredItems, ...fallbackItems],
    fallbackSlugs: fallbackItems.map((item) => item.id),
  };
}

export async function getFeaturedProperties(
  filters: PropertyFilters
): Promise<Property[]> {
  const { items } = await getFeaturedCollection(filters);
  return items;
}

export async function getMarketProperties(
  filters: PropertyFilters,
  excludeSlugs: string[] = []
): Promise<PaginatedProperties> {
  const supabase = createSupabaseServerClient();
  const pageSize = Math.max(1, filters.pageSize);
  const requestedPage = Math.max(1, filters.page);
  const from = (requestedPage - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from('properties')
    .select(PROPERTY_SELECT_COLUMNS, { count: 'exact' })
    .eq('is_featured', false);

  query = applyExcludeSlugs(query, excludeSlugs);
  query = applySharedFilters(query, filters, true);

  const { data, error, count } = await query
    .order('id', { ascending: true })
    .range(from, to);

  // PostgREST returns PGRST103 (HTTP 416) when `from` is past the end of the result set.
  if (error && error.code !== 'PGRST103') {
    throw new Error(`Failed to load market properties: ${error.message}`);
  }

  let totalCount = count ?? 0;

  if (error?.code === 'PGRST103') {
    let countQuery = supabase
      .from('properties')
      .select('id', { count: 'exact', head: true })
      .eq('is_featured', false);

    countQuery = applyExcludeSlugs(countQuery, excludeSlugs);
    countQuery = applySharedFilters(countQuery, filters, true);

    const { count: exactCount, error: countError } = await countQuery;
    if (countError) {
      throw new Error(`Failed to count market properties: ${countError.message}`);
    }
    totalCount = exactCount ?? 0;
  }

  const totalPages = totalCount > 0 ? Math.ceil(totalCount / pageSize) : 0;

  // If the requested page exceeds totalPages (e.g. ?page=99), re-fetch the last valid page.
  if (totalPages > 0 && requestedPage > totalPages) {
    const safeFrom = (totalPages - 1) * pageSize;
    const safeTo = safeFrom + pageSize - 1;

    let fallbackQuery = supabase
      .from('properties')
      .select(PROPERTY_SELECT_COLUMNS)
      .eq('is_featured', false);

    fallbackQuery = applyExcludeSlugs(fallbackQuery, excludeSlugs);
    fallbackQuery = applySharedFilters(fallbackQuery, filters, true);

    const { data: fallbackData, error: fallbackError } = await fallbackQuery
      .order('id', { ascending: true })
      .range(safeFrom, safeTo);

    if (fallbackError) {
      throw new Error(
        `Failed to load market properties: ${fallbackError.message}`
      );
    }

    return {
      items: ((fallbackData ?? []) as PropertyRow[]).map(mapRowToProperty),
      totalCount,
      page: totalPages,
      pageSize,
      totalPages,
    };
  }

  return {
    items: ((data ?? []) as PropertyRow[]).map(mapRowToProperty),
    totalCount,
    page: totalPages === 0 ? 1 : requestedPage,
    pageSize,
    totalPages,
  };
}

export async function getPropertyBySlug(
  slug: string
): Promise<PropertyDetail | null> {
  const normalizedSlug = slug.trim().toLowerCase();
  if (!normalizedSlug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(normalizedSlug)) {
    return null;
  }

  const supabase = createSupabaseServerClient();

  const { data: propertyData, error: propertyError } = await supabase
    .from('properties')
    .select(PROPERTY_DETAIL_SELECT_COLUMNS)
    .eq('slug', normalizedSlug)
    .maybeSingle();

  if (propertyError) {
    throw new Error(`Failed to load property detail: ${propertyError.message}`);
  }

  if (!propertyData) {
    return null;
  }

  const row = propertyData as PropertyRow;

  const { data: imageData, error: imageError } = await supabase
    .from('property_images')
    .select('id, property_id, url, alt, sort_order, is_cover')
    .eq('property_id', row.id)
    .order('is_cover', { ascending: false })
    .order('sort_order', { ascending: true })
    .order('id', { ascending: true });

  if (imageError) {
    throw new Error(`Failed to load property images: ${imageError.message}`);
  }

  const galleryImages: PropertyImage[] = (
    (imageData ?? []) as PropertyImageRow[]
  ).map((img) => ({
    id: String(img.id),
    url: img.url,
    alt: img.alt ?? undefined,
    sortOrder: img.sort_order,
    isCover: img.is_cover,
  }));

  const images: PropertyImage[] =
    galleryImages.length > 0
      ? galleryImages
      : [
          {
            id: `cover-${row.id}`,
            url: row.image_url,
            alt: row.image_alt ?? row.title,
            sortOrder: 0,
            isCover: true,
          },
        ];

  const base = mapRowToProperty(row);
  const hasCoords =
    typeof row.latitude === 'number' && typeof row.longitude === 'number';

  return {
    ...base,
    images,
    description: row.description ?? undefined,
    garage: Number(row.garage ?? 0),
    amenities: Array.isArray(row.amenities) ? row.amenities : [],
    coordinates: hasCoords
      ? { lat: row.latitude as number, lng: row.longitude as number }
      : undefined,
    agent: row.agent_name
      ? {
          name: row.agent_name,
          title: row.agent_title ?? 'Luxury Property Advisor',
          avatarUrl: row.agent_avatar_url ?? undefined,
          phone: row.agent_phone ?? undefined,
          email: row.agent_email ?? undefined,
        }
      : undefined,
    updatedAt: row.updated_at,
  };
}

export async function getAllPropertySlugs(): Promise<
  Array<{ slug: string; updatedAt: string }>
> {
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from('properties')
    .select('slug, updated_at')
    .order('id', { ascending: true });

  if (error) {
    throw new Error(`Failed to load property slugs: ${error.message}`);
  }

  return ((data ?? []) as Array<{ slug: string; updated_at: string }>).map(
    (row) => ({
      slug: row.slug,
      updatedAt: row.updated_at,
    })
  );
}
