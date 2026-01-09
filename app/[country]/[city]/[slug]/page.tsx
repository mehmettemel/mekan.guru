import { getPostBySlug, getPostsByCity, formatCityName, formatCountryName, getCountries, getCities } from '@/lib/content';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { MapPin, Calendar, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface PostPageProps {
  params: Promise<{
    country: string;
    city: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const countries = getCountries();
  const params: { country: string; city: string; slug: string }[] = [];

  countries.forEach((country) => {
    const cities = getCities(country);
    cities.forEach((city) => {
      const posts = getPostsByCity(country, city);
      posts.forEach((post) => {
        params.push({ country, city, slug: post.slug });
      });
    });
  });

  return params;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { country, city, slug } = await params;
  const post = getPostBySlug(country, city, slug);

  if (!post) {
    return {
      title: 'Sayfa Bulunamadı - mekan.guru',
    };
  }

  return {
    title: `${post.title} - mekan.guru`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { country, city, slug } = await params;
  const post = getPostBySlug(country, city, slug);

  if (!post) {
    notFound();
  }

  const cityName = formatCityName(city);
  const countryName = formatCountryName(country);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
        <Link href="/" className="hover:text-orange-600 dark:hover:text-orange-400">
          Ana Sayfa
        </Link>
        <span>/</span>
        <Link href={`/${country}/${city}`} className="hover:text-orange-600 dark:hover:text-orange-400">
          {cityName}
        </Link>
        <span>/</span>
        <span className="font-medium text-neutral-900 dark:text-neutral-50">{post.title}</span>
      </nav>

      {/* Article Header */}
      <article className="mx-auto max-w-4xl">
        <header className="mb-12">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
              <MapPin className="h-4 w-4" />
              <span>{cityName}, {countryName}</span>
            </span>
            <span className="inline-flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
              <Calendar className="h-4 w-4" />
              <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
            </span>
          </div>

          <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-50 md:text-5xl">
            {post.title}
          </h1>

          <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">
            {post.description}
          </p>
        </header>

        {/* Places List */}
        {post.places && post.places.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-6 text-2xl font-bold text-neutral-900 dark:text-neutral-50">
              Mekanlar ({post.places.length})
            </h2>

            <div className="space-y-4">
              {post.places.map((place, index) => (
                <div
                  key={index}
                  className="group overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all hover:border-orange-500 hover:shadow-md dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-orange-500"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50">
                          {place.name}
                        </h3>

                        {place.address && (
                          <p className="mt-2 flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                            <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
                            <span>{place.address}</span>
                          </p>
                        )}

                        {place.note && (
                          <p className="mt-3 text-neutral-700 dark:text-neutral-300">
                            {place.note}
                          </p>
                        )}
                      </div>

                      {place.maps && (
                        <a
                          href={place.maps}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600 transition-all hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:hover:bg-orange-900/50"
                          title="Google Maps'te aç"
                        >
                          <ExternalLink className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Article Content */}
        <div className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6 prose-h3:text-xl prose-p:text-neutral-700 dark:prose-p:text-neutral-300 prose-a:text-orange-600 dark:prose-a:text-orange-400 prose-a:no-underline hover:prose-a:underline prose-strong:text-neutral-900 dark:prose-strong:text-neutral-100 prose-ul:my-6 prose-li:my-2">
          <MDXRemote source={post.content} />
        </div>

        {/* Back to City Link */}
        <div className="mt-12 border-t border-neutral-200 pt-8 dark:border-neutral-800">
          <Link
            href={`/${country}/${city}`}
            className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300"
          >
            <MapPin className="h-4 w-4" />
            <span>{cityName} tavsiyelerinin tümünü gör</span>
          </Link>
        </div>
      </article>
    </div>
  );
}
