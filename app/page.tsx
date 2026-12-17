import Link from 'next/link';
import { Header, WhatsAppFloat } from '@/components/Chrome';
import { ProductGrid } from '@/components/ProductCard';
import { getProducts, isRTW, BESPOKE_SLUGS } from '@/lib/cms';
import { PROOF } from '@/lib/site';

export const revalidate = 300;

export default async function Home() {
  const products = await getProducts();
  const rtw = products.filter(isRTW);
  const bespoke = products.filter((p) => !isRTW(p) && p.categories.some((c) => BESPOKE_SLUGS.includes(c.slug)));
  const bespokeHero = bespoke.find((p) => p.categories.some((c) => c.slug === 'wedding') && p.categories.some((c) => c.slug === 'men'))?.images[0] || bespoke[0]?.images[0];
  const rtwHero = rtw.find((p) => p.slug === 'oba-jacket')?.images[0] || rtw[0]?.images[0];

  return (
    <>
      <Header side="home" />
      <main>
        <section className="split">
          <Link href="/bespoke" className="panel bespoke">
            {bespokeHero && <img src={bespokeHero.url} alt={bespokeHero.alt || 'House of Kings bespoke tailoring'} />}
            <div className="copy">
              <div className="eyebrow" style={{ color: '#d9c9a8' }}>Made to measure</div>
              <h2>Bespoke</h2>
              <p>Wedding suits, tuxedos, agbada and occasion wear, cut to your measurements in Lagos and delivered wherever you are.</p>
              <span className="btn">Enter Bespoke</span>
            </div>
          </Link>
          <Link href="/ready-to-wear" className="panel rtw">
            {rtwHero && <img src={rtwHero.url} alt={rtwHero.alt || 'Ìrìn, HOK Ready-to-Wear'} />}
            <div className="copy">
              <div className="eyebrow" style={{ color: '#e9e3d8' }}>Ìrìn · SS’26</div>
              <h2>Ready-to-Wear</h2>
              <p>Made in Lagos, worn from Lagos to London. Coats, jackets and trousers with aso oke at heart, from £100.</p>
              <span className="btn">Shop Ìrìn</span>
            </div>
          </Link>
        </section>

        <div className="proof">
          {PROOF.map((p) => <span key={p}>{p}</span>)}
        </div>

        {rtw.length > 0 && (
          <section className="section">
            <div className="wrap">
              <div className="section-head">
                <div>
                  <div className="eyebrow">Ready-to-Wear</div>
                  <h2>New from Ìrìn</h2>
                </div>
                <Link href="/ready-to-wear" className="btn">Shop all</Link>
              </div>
              <ProductGrid products={rtw.slice(0, 4)} />
            </div>
          </section>
        )}

        <section className="section dark-section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">Bespoke</div>
                <h2>Made for the day that matters</h2>
              </div>
              <Link href="/bespoke" className="btn">Explore Bespoke</Link>
            </div>
            <ProductGrid products={bespoke.slice(0, 4)} />
          </div>
        </section>
      </main>
      <WhatsAppFloat />
    </>
  );
}
