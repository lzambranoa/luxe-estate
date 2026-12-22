import React, { Suspense } from 'react';
import {
  getFeaturedProperties,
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

  const [featuredProperties, marketPage] = await Promise.all([
    getFeaturedProperties(filters),
    getMarketProperties(filters),
  ]);

  return (
    <HomeScreenClient
      featuredProperties={featuredProperties}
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
