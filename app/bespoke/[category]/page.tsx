import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header, WhatsAppFloat } from '@/components/Chrome';
import { ProductGrid } from '@/components/ProductCard';
import { getProducts, isRTW, inCategory } from '@/lib/cms';
import { BESPOKE_CATEGORIES } from '@/lib/site';

export const revalidate = 300;

export function generateStaticParams() {
  return BESPOKE_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const c = BESPOKE_CATEGORIES.find((x) => x.slug === category);
  return c ? { title: `${c.title} | Bespoke`, description: c.blurb } : {};
}

export default async function BespokeCategory({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const c = BESPOKE_CATEGORIES.find((x) => x.slug === category);
  if (!c) notFound();
  const products = (await getProducts()).filter((p) => !isRTW(p) && inCategory(p, c.slug));

  return (
    <>
      <Header side="bespoke" />
      <main className="section">
        <div className="wrap">
          <div className="crumbs" style={{ paddingTop: 0, marginBottom: 12 }}><Link href="/bespoke">Bespoke</Link> / {c.title}</div>
          <h1 style={{ fontSize: 'clamp(40px,5vw,64px)', marginBottom: 10 }}>{c.title}</h1>
          <p style={{ color: 'var(--muted)', maxWidth: 560, marginBottom: 28 }}>{c.blurb} Every piece is made to your measurements, so treat these as a starting point.</p>
          <div className="filters">
            {BESPOKE_CATEGORIES.map((x) => (
              <Link key={x.slug} href={`/bespoke/${x.slug}`} className={x.slug === c.slug ? 'on' : ''}>{x.title}</Link>
            ))}
          </div>
          <ProductGrid products={products} />
        </div>
      </main>
      <WhatsAppFloat message={`Hello House of Kings, I would like to ask about ${c.title.toLowerCase()}.`} />
    </>
  );
}
