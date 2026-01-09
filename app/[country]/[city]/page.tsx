import { getPostsByCity, formatCityName, formatCountryName, getCountries, getCities } from '@/lib/content';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface CityPageProps {
  params: Promise<{
    country: string;
    city: string;
  }>;
}

export async function generateStaticParams() {
  const countries = getCountries();
  const params: { country: string; city: string }[] = [];

  countries.forEach((country) => {
    const cities = getCities(country);
    cities.forEach((city) => {
      params.push({ country, city });
    });
  });

  return params;
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { country, city } = await params;
  const cityName = formatCityName(city);
  const countryName = formatCountryName(country);

  return {
    title: `${cityName} Mekan Tavsiyeleri - mekan.guru`,
    description: `${cityName}, ${countryName}'deki en iyi mekanlar, restoranlar ve kafeler hakkında tavsiyeler.`,
  };
}

export default async function CityPage({ params }: CityPageProps) {
  const { country, city } = await params;
  const posts = getPostsByCity(country, city);

  if (posts.length === 0) {
    notFound();
  }

  const cityName = formatCityName(city);
  const countryName = formatCountryName(country);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
        <Link href="/" className="hover:text-orange-600 dark:hover:text-orange-400">
          Ana Sayfa
        </Link>
        <span>/</span>
        <span className="font-medium text-neutral-900 dark:text-neutral-50">{cityName}</span>
      </nav>

      {/* Header */}
      <div className="mb-12">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
          <MapPin className="h-4 w-4" />
          <span>{countryName}</span>
        </div>
        <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-50 md:text-5xl">
          {cityName}
        </h1>
        <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">
          {cityName} şehrindeki mekan tavsiyeleri ve rehberim
        </p>
      </div>

      {/* Posts Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/${country}/${city}/${post.slug}`}
            className="group overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all hover:border-orange-500 hover:shadow-lg dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-orange-500"
          >
            <div className="p-6">
              <div className="mb-3 flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                <Calendar className="h-4 w-4" />
                <span>{new Date(post.date).toLocaleDateString('tr-TR')}</span>
              </div>

              <h2 className="mb-2 text-xl font-semibold text-neutral-900 group-hover:text-orange-600 dark:text-neutral-50 dark:group-hover:text-orange-400">
                {post.title}
              </h2>

              <p className="mb-4 text-neutral-600 dark:text-neutral-400">
                {post.description}
              </p>

              {post.places && post.places.length > 0 && (
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    {post.places.length} mekan
                  </div>
                  <ArrowRight className="h-5 w-5 text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-orange-500" />
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
