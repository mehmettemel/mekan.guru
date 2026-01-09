import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content');

export interface Place {
  name: string;
  address: string;
  maps: string;
  note?: string;
}

export interface PostFrontmatter {
  title: string;
  slug: string;
  date: string;
  country: string;
  city: string;
  description: string;
  places: Place[];
}

export interface Post extends PostFrontmatter {
  content: string;
}

/**
 * Tüm ülkeleri getir
 */
export function getCountries(): string[] {
  const countries = fs.readdirSync(contentDirectory);
  return countries.filter((country) => {
    const countryPath = path.join(contentDirectory, country);
    return fs.statSync(countryPath).isDirectory();
  });
}

/**
 * Belirli bir ülkenin tüm şehirlerini getir
 */
export function getCities(country: string): string[] {
  const countryPath = path.join(contentDirectory, country);
  if (!fs.existsSync(countryPath)) return [];

  const cities = fs.readdirSync(countryPath);
  return cities.filter((city) => {
    const cityPath = path.join(countryPath, city);
    return fs.statSync(cityPath).isDirectory();
  });
}

/**
 * Belirli bir şehrin tüm yazılarını getir
 */
export function getPostsByCity(country: string, city: string): Post[] {
  const cityPath = path.join(contentDirectory, country, city);
  if (!fs.existsSync(cityPath)) return [];

  const files = fs.readdirSync(cityPath).filter((file) => file.endsWith('.md'));

  const posts = files.map((filename) => {
    const filePath = path.join(cityPath, filename);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      ...(data as PostFrontmatter),
      content,
    };
  });

  // Tarihe göre sırala (en yeni önce)
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/**
 * Belirli bir yazıyı slug'a göre getir
 */
export function getPostBySlug(country: string, city: string, slug: string): Post | null {
  const cityPath = path.join(contentDirectory, country, city);
  if (!fs.existsSync(cityPath)) return null;

  const files = fs.readdirSync(cityPath).filter((file) => file.endsWith('.md'));

  for (const filename of files) {
    const filePath = path.join(cityPath, filename);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);

    if (data.slug === slug) {
      return {
        ...(data as PostFrontmatter),
        content,
      };
    }
  }

  return null;
}

/**
 * Tüm yazıları getir (ana sayfa için)
 */
export function getAllPosts(): Post[] {
  const posts: Post[] = [];
  const countries = getCountries();

  countries.forEach((country) => {
    const cities = getCities(country);
    cities.forEach((city) => {
      const cityPosts = getPostsByCity(country, city);
      posts.push(...cityPosts);
    });
  });

  // Tarihe göre sırala (en yeni önce)
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/**
 * Şehir adını güzel formata çevir (istanbul -> İstanbul)
 */
export function formatCityName(city: string): string {
  const cityNames: Record<string, string> = {
    'istanbul': 'İstanbul',
    'ankara': 'Ankara',
    'izmir': 'İzmir',
    'kuala-lumpur': 'Kuala Lumpur',
  };
  return cityNames[city] || city.charAt(0).toUpperCase() + city.slice(1);
}

/**
 * Ülke adını güzel formata çevir (turkiye -> Türkiye)
 */
export function formatCountryName(country: string): string {
  const countryNames: Record<string, string> = {
    'turkiye': 'Türkiye',
    'malezya': 'Malezya',
  };
  return countryNames[country] || country.charAt(0).toUpperCase() + country.slice(1);
}
