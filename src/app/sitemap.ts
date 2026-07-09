import { MetadataRoute } from 'next';
import { api } from '@/services/api';
import { Product } from '@/types';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://bee-design.studio';

  let products: Product[] = [];
  try {
    products = await api.getProducts();
  } catch (e) {
    console.error('Sitemap product load fallback:', e);
  }

  const productEntries = products.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const staticEntries = [
    '',
    '/collections',
    '/bridal',
    '/customize',
    '/about',
    '/contact',
    '/faq',
    '/privacy',
    '/shipping',
    '/returns',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : 0.9,
  }));

  return [...staticEntries, ...productEntries];
}
//
