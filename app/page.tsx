import React, { Suspense } from 'react';
import {
  getFeaturedCollection,
  getMarketProperties,
} from '@/lib/properties';
import {
  parseHomeSearchParams,
  RawSearchParams,
} from '@/lib/propertyParams';
import { HomeScreenClient } from '@/components/home/HomeScreenClient';
import { HomeSkeleton } from '@/components/home/HomeSkeleton';

interface HomePageProps {
  searchParams: Promise<RawSearchParams>;
}

async function HomeContent({ searchParams }: HomePageProps) {
  const resolvedSearchParams = await searchParams;
  const filters = parseHomeSearchParams(resolvedSearchParams);

  const [featuredCollection, initialMarketPage] = await Promise.all([
    getFeaturedCollection(filters),
    getMarketProperties(filters),
  ]);

  const marketPage =
    featuredCollection.fallbackSlugs.length > 0
      ? await getMarketProperties(filters, featuredCollection.fallbackSlugs)
      : initialMarketPage;

  return (
    <HomeScreenClient
      featuredProperties={featuredCollection.items}
      marketPage={marketPage}
      filters={{ ...filters, page: marketPage.page }}
    />
  );
}

export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <HomeContent searchParams={searchParams} />
    </Suspense>
  );
}
