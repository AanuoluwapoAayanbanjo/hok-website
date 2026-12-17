import Link from 'next/link';
import { Header } from '@/components/Chrome';
import { ProductGrid } from '@/components/ProductCard';
import { getProducts, isRTW } from '@/lib/cms';

export const revalidate = 300;
export const metadata = { title: 'Ìrìn | Ready-to-Wear SS’26', description: 'Ìrìn, the House of Kings Ready-to-Wear collection. Made in Lagos, shot in London. Sizes XS to XXL, shipped worldwide, from £100.' };

export default async function ReadyToWear() {
  const rtw = (await getProducts()).filter(isRTW);
  const hero = rtw.find((p) => p.slug === 'oba-jacket')?.images[0] || rtw[0]?.images[0];
  const second = rtw.find((p) => p.slug === 'iyanrin-coat')?.images[0] || rtw[1]?.images[0];

  return (
    <>
      <Header side="rtw" />
      <main>
        <section style={{ display: 'grid', gridTemplateColumns: second ? '1fr 1fr' : '1fr', minHeight: '78vh' }} className="rtw-hero">
          {[hero, second].filter(Boolean).map((m, i) => (
            <div key={i} style={{ position: 'relative', overflow: 'hidden', background: 'var(--stone)', minHeight: '60vh' }}>
              <img src={m!.url} alt={m!.alt || 'Ìrìn collection'} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
        </section>

        <section className="section">
          <div className="wrap" style={{ textAlign: 'center' }}>
            <div className="eyebrow">HOK Ready-to-Wear · SS’26</div>
            <h1 style={{ fontSize: 'clamp(64px,9vw,128px)', margin: '6px 0 18px' }}>Ìrìn</h1>
            <p className="lede" style={{ margin: '0 auto 12px' }}>Ìrìn means journey. Made in Lagos, shot on the streets of London: coats, jackets and trousers that carry aso oke from one city to the other.</p>
            <p style={{ color: 'var(--muted)' }}>Made to order in sizes XS to XXL · Shipped worldwide · From £100</p>
          </div>
        </section>

        <section className="section" id="shop" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <div><div className="eyebrow">{rtw.length} pieces</div><h2>Shop the collection</h2></div>
              <Link href="/ready-to-wear/size-guide" className="btn">Size guide</Link>
            </div>
            <ProductGrid products={rtw} empty="The Ìrìn collection is coming soon." />
          </div>
        </section>
      </main>
    </>
  );
}
