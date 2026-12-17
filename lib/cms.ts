// Reads products and categories from the House of Kings admin (Payload CMS).
// Everything you add or change at /admin shows up here within a few minutes.

export const CMS_URL = (process.env.CMS_URL || 'https://houseofkingscreations.com').replace(/\/$/, '');
const REVALIDATE = 300; // seconds

export type Media = { url: string; alt?: string; width?: number; height?: number };
export type Category = { id: number; title: string; slug: string; description?: string; order?: number; image?: Media | number | null };
export type Product = {
  id: number;
  title: string;
  slug: string;
  productType?: string;
  description?: string;
  badge?: string;
  categories: Category[];
  images: Media[];
  createdAt?: string;
};

// Category slugs that belong to each side of the house.
export const RTW_SLUG = 'ready-to-wear';
export const BESPOKE_SLUGS = ['wedding', 'tuxedos', 'traditional', 'women', 'corporate', 'men'];

async function get<T>(path: string): Promise<T | null> {
  if (process.env.MOCK === '1') {
    const mock = await import('./mock');
    return mock.handle(path) as T;
  }
  try {
    const res = await fetch(`${CMS_URL}${path}`, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function toMedia(m: any): Media | null {
  if (!m || typeof m !== 'object' || !m.url) return null;
  const url = String(m.url).startsWith('http') ? m.url : `${CMS_URL}${m.url}`;
  return { url, alt: m.alt || '', width: m.width, height: m.height };
}

function toProduct(d: any): Product {
  return {
    id: d.id,
    title: d.title,
    slug: d.slug,
    productType: d.productType,
    description: d.description,
    badge: d.badge,
    createdAt: d.createdAt,
    categories: (d.categories || []).filter((c: any) => c && typeof c === 'object'),
    images: (d.images || []).map((i: any) => toMedia(i?.image)).filter(Boolean) as Media[],
  };
}

export async function getProducts(): Promise<Product[]> {
  const data = await get<{ docs: any[] }>('/api/products?limit=300&depth=2&sort=-createdAt');
  return (data?.docs || []).map(toProduct);
}

export async function getProduct(slug: string): Promise<Product | null> {
  const data = await get<{ docs: any[] }>(`/api/products?where[slug][equals]=${encodeURIComponent(slug)}&depth=2&limit=1`);
  const d = data?.docs?.[0];
  return d ? toProduct(d) : null;
}

export async function getCategories(): Promise<Category[]> {
  const data = await get<{ docs: any[] }>('/api/categories?limit=100&depth=1&sort=order');
  return (data?.docs || []).map((c) => ({ ...c, image: toMedia(c.image) }));
}

export const inCategory = (p: Product, slug: string) => p.categories.some((c) => c.slug === slug);
export const isRTW = (p: Product) => inCategory(p, RTW_SLUG);

// Price shown in the price box. RTW reads a £ amount from the badge or description
// (for example "Ìrìn · £70"); otherwise RTW starts from £100 and Bespoke is quoted per client.
export function priceFor(p: Product): string {
  const text = `${p.badge || ''} ${p.description || ''}`;
  const m = text.match(/£\s?([\d,]+)/);
  if (m) return `£${m[1]}`;
  return isRTW(p) ? 'From £100' : 'Price on request';
}

// Text for the product page, without the label line and price that the CMS keeps in it.
export function cleanDescription(p: Product): string {
  let t = (p.description || '').trim();
  t = t.replace(/^[A-Z0-9 ·&'’-]{3,}\.\s*/, ''); // leading label line like "TOTE BAG."
  t = t.replace(/\s*£\s?[\d,]+\.?/g, '').trim();
  return t;
}

export function labelLine(p: Product): string | null {
  const m = (p.description || '').trim().match(/^([A-Z0-9 ·&'’-]{3,})\./);
  return m ? m[1] : p.productType ? p.productType.toUpperCase() : null;
}
