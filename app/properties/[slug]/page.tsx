import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPropertyBySlug } from '@/lib/properties';
import { formatPrice } from '@/lib/format';
import { getServerI18n } from '@/lib/i18n/server';
import {
  translateAmenity,
  translateBadge,
  translatePropertyType,
} from '@/lib/i18n/dictionaries';
import { I18nProvider } from '@/components/common/I18nProvider';
import { Navbar } from '@/components/common/Navbar';
import { Footer } from '@/components/common/Footer';
import { Icon } from '@/components/common/Icon';
import { PropertyGallery } from '@/components/property/PropertyGallery';
import { PropertySidebar } from '@/components/property/PropertySidebar';
import { PropertyAbout } from '@/components/property/PropertyAbout';
import { MortgageCard } from '@/components/property/MortgageCard';
import { PropertyDetailsSkeleton } from '@/components/property/PropertyDetailsSkeleton';

interface PropertyPageProps {
  params: Promise<{ slug: string }>;
}

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'http://localhost:3000';

export async function generateMetadata({
  params,
}: PropertyPageProps): Promise<Metadata> {
  const [{ slug }, { dict, intlLocale }] = await Promise.all([
    params,
    getServerI18n(),
  ]);
  const property = await getPropertyBySlug(slug);

  if (!property) {
    return {
      title: dict.metadata.propertyNotFoundTitle,
    };
  }

  const priceLabel =
    property.listingType === 'rent'
      ? `${formatPrice(property.price, property.currency, intlLocale)}${dict.market.perMonth}`
      : formatPrice(property.price, property.currency, intlLocale);

  const title = `${property.title} — ${priceLabel} | Luxe Estate`;
  const description =
    property.description?.split('\n')[0]?.slice(0, 155) ||
    `${translatePropertyType(dict, property.propertyType)} in ${property.location} — ${property.specs.beds} ${dict.featured.beds}, ${property.specs.baths} ${dict.featured.baths}, ${property.specs.sqm} m².`;
  const coverImage = property.images[0]?.url || property.imageUrl;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/properties/${property.slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `${SITE_URL}/properties/${property.slug}`,
      images: [
        {
          url: coverImage,
          alt: property.images[0]?.alt || property.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [coverImage],
    },
  };
}

async function PropertyDetailContent({ params }: PropertyPageProps) {
  const [{ slug }, { locale, dict, intlLocale }] = await Promise.all([
    params,
    getServerI18n(),
  ]);
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const isRent = property.listingType === 'rent';
  const rawPrimaryBadge = property.isFeatured
    ? 'Featured'
    : property.isExclusive
      ? 'Exclusive'
      : isRent
        ? 'FOR RENT'
        : 'FOR SALE';
  const rawSecondaryBadge =
    property.badge &&
    property.badge.toLowerCase() !== rawPrimaryBadge.toLowerCase()
      ? property.badge
      : property.isNewArrival
        ? 'New Arrival'
        : undefined;

  const primaryBadge = translateBadge(dict, rawPrimaryBadge);
  const secondaryBadge = rawSecondaryBadge
    ? translateBadge(dict, rawSecondaryBadge)
    : undefined;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.description,
    url: `${SITE_URL}/properties/${property.slug}`,
    image: property.images.map((img) => img.url),
    address: {
      '@type': 'PostalAddress',
      streetAddress: property.location,
      addressLocality: property.city,
    },
    ...(property.coordinates
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: property.coordinates.lat,
            longitude: property.coordinates.lng,
          },
        }
      : {}),
    floorSize: {
      '@type': 'QuantitativeValue',
      value: property.specs.sqm,
      unitCode: 'MTK',
    },
    numberOfRooms: property.specs.beds,
    numberOfBathroomsTotal: property.specs.baths,
    offers: {
      '@type': 'Offer',
      price: property.price,
      priceCurrency: property.currency || 'USD',
      availability: 'https://schema.org/InStock',
      businessFunction: isRent
        ? 'https://schema.org/LeaseOut'
        : 'https://schema.org/Sell',
    },
  };

  const features = [
    {
      icon: 'square_foot',
      value: property.specs.sqm.toLocaleString(intlLocale),
      label: dict.property.squareMeters,
    },
    {
      icon: 'king_bed',
      value: String(property.specs.beds),
      label:
        property.specs.beds === 1
          ? dict.property.bedroom
          : dict.property.bedrooms,
    },
    {
      icon: 'bathtub',
      value: String(property.specs.baths),
      label:
        property.specs.baths === 1
          ? dict.property.bathroom
          : dict.property.bathrooms,
    },
    {
      icon: 'directions_car',
      value: String(property.garage),
      label: dict.property.garage,
    },
  ];

  return (
    <I18nProvider initialLocale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <Navbar activeTab={isRent ? 'Rent' : 'Buy'} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back navigation */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-nordic-muted hover:text-mosque transition-colors group"
          >
            <Icon
              name="arrow_back"
              className="text-base transition-transform group-hover:-translate-x-0.5"
            />
            <span>{dict.property.backToListings}</span>
          </Link>
          <span className="text-xs font-medium uppercase tracking-wider text-nordic-muted">
            {translatePropertyType(dict, property.propertyType)} &middot;{' '}
            {property.city}
          </span>
        </div>

        {/* Main 12-col layout matching reference design */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Gallery */}
          <div className="lg:col-span-8">
            <PropertyGallery
              title={property.title}
              images={property.images}
              primaryBadge={primaryBadge}
              secondaryBadge={secondaryBadge}
            />
          </div>

          {/* Sticky Right Sidebar (Price, Agent, CTAs, Leaflet Map) */}
          <aside className="lg:col-span-4 lg:row-span-2 relative">
            <PropertySidebar property={property} />
          </aside>

          {/* Property Details Sections */}
          <div className="lg:col-span-8 space-y-8">
            {/* Property Features */}
            <section className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-mosque/5">
              <h2 className="text-lg font-semibold mb-6 text-nordic-dark">
                {dict.property.features}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {features.map((feature) => (
                  <div
                    key={feature.label}
                    className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10"
                  >
                    <Icon
                      name={feature.icon}
                      className="text-mosque text-2xl mb-2"
                    />
                    <span
                      className="text-xl font-bold text-nordic-dark"
                      suppressHydrationWarning
                    >
                      {feature.value}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-nordic-muted mt-0.5 text-center">
                      {feature.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* About this home */}
            <PropertyAbout
              description={property.description}
              title={property.title}
              location={property.location}
            />

            {/* Amenities */}
            {property.amenities.length > 0 && (
              <section className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-mosque/5">
                <h2 className="text-lg font-semibold mb-6 text-nordic-dark">
                  {dict.property.amenitiesTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 text-nordic-dark/75 text-sm sm:text-base"
                    >
                      <Icon
                        name="check_circle"
                        className="text-mosque/70 text-base shrink-0"
                      />
                      <span>{translateAmenity(dict, amenity)}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Estimated Payment / Mortgage Calculator */}
            <MortgageCard
              price={property.price}
              currency={property.currency}
              listingType={property.listingType}
            />
          </div>
        </div>
      </main>

      <Footer />
    </I18nProvider>
  );
}

export default function PropertyDetailPage({ params }: PropertyPageProps) {
  return (
    <div className="min-h-screen bg-clear-day text-nordic-dark font-display selection:bg-mosque selection:text-white">
      <Suspense
        fallback={
          <>
            <Navbar />
            <PropertyDetailsSkeleton />
            <Footer />
          </>
        }
      >
        <PropertyDetailContent params={params} />
      </Suspense>
    </div>
  );
}
