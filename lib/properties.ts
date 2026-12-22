import {
  DEFAULT_MAX_PRICE,
  PaginatedProperties,
  Property,
  PropertyFilters,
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
  created_at: string;
  updated_at: string;
}

export function mapRowToProperty(row: PropertyRow): Property {
  return {
    id: row.slug,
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

function applySharedFilters<
  T extends {
    eq: (column: string, value: string) => T;
    gte: (column: string, value: number) => T;
    lte: (column: string, value: number) => T;
    or: (filters: string) => T;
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
  if (filters.maxPrice < DEFAULT_MAX_PRICE) {
    next = next.lte('price', filters.maxPrice);
  }
  if (filters.q) {
    const pattern = `*${filters.q}*`;
    next = next.or(
      `title.ilike.${pattern},location.ilike.${pattern},city.ilike.${pattern}`
    );
  }

  return next;
}

export async function getFeaturedProperties(
  filters: PropertyFilters
): Promise<Property[]> {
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

  return ((data ?? []) as PropertyRow[]).map(mapRowToProperty);
}

export async function getMarketProperties(
  filters: PropertyFilters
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
