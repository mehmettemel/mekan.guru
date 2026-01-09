import { getAllPosts, getCountries, getCities, formatCountryName, formatCityName } from '@/lib/content';
import { Particles } from '@/components/ui/particles';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'mekan.guru - Dünya\'dan Mekan Tavsiyeleri',
  description: 'Türkiye ve dünyanın dört bir yanından mekan tavsiyeleri, restoranlar, kafeler ve gezilecek yerler.',
  keywords: [
    'mekan.guru',
    'mekan tavsiyeleri',
    'restoran önerileri',
    'kafe önerileri',
    'istanbul restoranlar',
    'ankara kafeler',
    'seyahat rehberi',
    'gezgin notları',
  ],
  openGraph: {
    title: 'mekan.guru - Dünya\'dan Mekan Tavsiyeleri',
    description: 'Türkiye ve dünyanın dört bir yanından mekan tavsiyeleri.',
    type: 'website',
    locale: 'tr_TR',
    url: 'https://mekan.guru',
    siteName: 'mekan.guru',
  },
};

export default function HomePage() {
  const countries = getCountries();
  const allPosts = getAllPosts().slice(0, 6); // Son 6 yazı

  return (
    <>
      {/* Background Particles */}
      <div className="fixed inset-0 -z-10">
        <Particles
          className="absolute inset-0 h-full w-full dark:hidden"
          quantity={100}
          ease={80}
          color="#000000"
          refresh
        />
        <Particles
          className="absolute inset-0 h-full w-full hidden dark:block"
          quantity={100}
          ease={80}
          color="#ffffff"
          refresh
        />
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold text-neutral-900 dark:text-neutral-50 md:text-6xl">
          mekan.guru
        </h1>
        <p className="mt-4 text-xl text-neutral-600 dark:text-neutral-400 md:text-2xl">
          Dünya&apos;dan mekan tavsiyeleri
        </p>
        <p className="mt-2 text-neutral-500 dark:text-neutral-500">
          Gezdiğim yerlerdeki en sevdiğim mekanları sizinle paylaşıyorum
        </p>
      </section>

      {/* Countries & Cities Grid */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="mb-8 text-3xl font-bold text-neutral-900 dark:text-neutral-50">
          Ülkeler ve Şehirler
        </h2>

        <div className="space-y-12">
          {countries.map((country) => {
            const cities = getCities(country);
            return (
              <div key={country}>
                <h3 className="mb-4 text-2xl font-semibold text-neutral-800 dark:text-neutral-200">
                  {formatCountryName(country)}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {cities.map((city) => (
                    <Link
                      key={city}
                      href={`/${country}/${city}`}
                      className="group relative overflow-hidden rounded-xl border border-neutral-200 bg-white p-6 transition-all hover:border-orange-500 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-orange-500"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400">
                          <MapPin className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
                            {formatCityName(city)}
                          </h4>
                          <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Tavsiyeleri görüntüle
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="absolute right-4 top-6 h-5 w-5 text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-orange-500" />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Latest Posts */}
      {allPosts.length > 0 && (
        <section className="border-t border-neutral-200 bg-neutral-50 py-12 dark:border-neutral-800 dark:bg-neutral-950">
          <div className="container mx-auto px-4">
            <h2 className="mb-8 text-3xl font-bold text-neutral-900 dark:text-neutral-50">
              Son Yazılar
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {allPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/${post.country}/${post.city}/${post.slug}`}
                  className="group overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all hover:border-orange-500 hover:shadow-lg dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-orange-500"
                >
                  <div className="p-6">
                    <div className="mb-3 flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                      <MapPin className="h-4 w-4" />
                      <span>{formatCityName(post.city)}</span>
                      <span>•</span>
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(post.date).toLocaleDateString('tr-TR')}</span>
                    </div>

                    <h3 className="mb-2 text-xl font-semibold text-neutral-900 group-hover:text-orange-600 dark:text-neutral-50 dark:group-hover:text-orange-400">
                      {post.title}
                    </h3>

                    <p className="text-neutral-600 dark:text-neutral-400">
                      {post.description}
                    </p>

                    {post.places && post.places.length > 0 && (
                      <div className="mt-4 flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                        <span className="font-medium">{post.places.length} mekan</span>
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
