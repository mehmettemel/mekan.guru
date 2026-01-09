import { MetadataRoute } from 'next';
import { getCountries, getCities, getPostsByCity } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://mekan.guru';

  // Ana sayfa
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
  ];

  // Ülkeler ve şehirler
  const countries = getCountries();

  countries.forEach((country) => {
    const cities = getCities(country);

    cities.forEach((city) => {
      // Şehir sayfası
      routes.push({
        url: `${baseUrl}/${country}/${city}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
      });

      // Şehirdeki yazılar
      const posts = getPostsByCity(country, city);
      posts.forEach((post) => {
        routes.push({
          url: `${baseUrl}/${country}/${city}/${post.slug}`,
          lastModified: new Date(post.date),
          changeFrequency: 'monthly',
          priority: 0.7,
        });
      });
    });
  });

  return routes;
}
