import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import {
  getFeaturedCollection,
  getMarketProperties,
} from '@/lib/properties';
import {
  parseHomeSearchParams,
  RawSearchParams,
} from '@/lib/propertyParams';
import { getServerI18n } from '@/lib/i18n/server';
import { I18nProvider } from '@/components/common/I18nProvider';
import { HomeScreenClient } from '@/components/home/HomeScreenClient';
import { HomeSkeleton } from '@/components/home/HomeSkeleton';

interface HomePageProps {
  searchParams: Promise<RawSearchParams>;
}

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getServerI18n();
  return {
    title: dict.metadata.homeTitle,
    description: dict.metadata.homeDescription,
  };
}

async function HomeContent({ searchParams }: HomePageProps) {
  const [resolvedSearchParams, { locale }] = await Promise.all([
    searchParams,
    getServerI18n(),
  ]);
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
    <I18nProvider initialLocale={locale}>
      <HomeScreenClient
        featuredProperties={featuredCollection.items}
        marketPage={marketPage}
        filters={{ ...filters, page: marketPage.page }}
      />
    </I18nProvider>
  );
}

export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <HomeContent searchParams={searchParams} />
    </Suspense>
  );
}
