import type { MetadataRoute } from 'next';
import { getProducts } from '@/lib/cms';
import { BESPOKE_CATEGORIES } from '@/lib/site';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL || 'https://houseofkingscreations.com';
  const fixed = ['', '/bespoke', '/bespoke/how-it-works', '/ready-to-wear', '/ready-to-wear/size-guide', '/stories', '/about', '/contact', '/faq'];
  const products = await getProducts();
  return [
    ...fixed.map((p) => ({ url: `${base}${p}` })),
    ...BESPOKE_CATEGORIES.map((c) => ({ url: `${base}/bespoke/${c.slug}` })),
    ...products.map((p) => ({ url: `${base}/product/${p.slug}` })),
  ];
}
