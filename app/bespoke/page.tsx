import Link from 'next/link';
import { Header, WhatsAppFloat } from '@/components/Chrome';
import { ProductGrid } from '@/components/ProductCard';
import { getProducts, isRTW, inCategory } from '@/lib/cms';
import { BESPOKE_CATEGORIES, PROOF, REVIEW_QUOTES, whatsappLink } from '@/lib/site';
import { HowSteps } from '@/components/HowSteps';

export const revalidate = 300;
export const metadata = { title: 'Bespoke tailoring', description: 'Wedding suits, tuxedos, agbada and occasion wear made to your measurements in Lagos and delivered worldwide.' };

export default async function Bespoke() {
  const products = (await getProducts()).filter((p) => !isRTW(p));
  const menWedding = products.filter((p) => inCategory(p, 'wedding') && inCategory(p, 'men'));
  const hero = menWedding[0]?.images[0] || products[0]?.images[0];
  const used = new Set<string>(hero ? [hero.url] : []);
  const tileImage = (slug: string) => {
    const pool = products.filter((p) => inCategory(p, slug) && (slug !== 'wedding' || inCategory(p, 'men')));
    const pick = pool.find((p) => p.images[0] && !used.has(p.images[0].url)) || pool[0];
    const img = pick?.images[0];
    if (img) used.add(img.url);
    return img;
  };

  return (
    <>
      <Header side="bespoke" />
      <main>
        <section className="hero" style={{ background: 'var(--night)' }}>
          {hero && <img src={hero.url} alt={hero.alt || 'House of Kings bespoke'} />}
          <div className="wrap copy">
            <div className="eyebrow" style={{ color: '#d9c9a8' }}>House of Kings Bespoke</div>
            <h1>Cut for you.<br />Wherever you are.</h1>
            <p>Measured by video, made by hand in Lagos, delivered to your door. Weddings, ceremonies and every day you want to feel like a king.</p>
            <a className="btn" href={whatsappLink('Hello House of Kings, I would like to book a bespoke consultation.')} target="_blank" rel="noopener">Book a consultation</a>
            <Link className="btn" href="/bespoke/how-it-works">How it works</Link>
          </div>
        </section>

        <div className="dark-section"><div className="proof">{PROOF.map((p) => <span key={p}>{p}</span>)}</div></div>

        <section className="section">
          <div className="wrap">
            <div className="section-head"><div><div className="eyebrow">Explore</div><h2>The Bespoke house</h2></div></div>
            <div className="tiles">
              {BESPOKE_CATEGORIES.map((c) => {
                const img = tileImage(c.slug);
                return (
                  <Link key={c.slug} href={`/bespoke/${c.slug}`} className="tile">
                    {img && <img src={img.url} alt={img.alt || c.title} loading="lazy" />}
                    <div className="label"><h3>{c.title}</h3><span>{c.blurb}</span></div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section dark-section">
          <div className="wrap">
            <div className="section-head"><div><div className="eyebrow">Four steps</div><h2>How Bespoke works</h2></div></div>
            <HowSteps />
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div><div className="eyebrow">Weddings</div><h2>For the groom and his men</h2></div>
              <Link href="/bespoke/wedding" className="btn">See all weddings</Link>
            </div>
            <ProductGrid products={products.filter((p) => inCategory(p, 'wedding')).slice(0, 8)} />
          </div>
        </section>

        <section className="section" style={{ background: 'var(--stone)' }}>
          <div className="wrap">
            <div className="eyebrow" style={{ marginBottom: 20 }}>From our Google reviews</div>
            <div className="quotes">
              {REVIEW_QUOTES.map((q) => <div key={q} className="quote">“{q}”<span>Verified client</span></div>)}
            </div>
          </div>
        </section>
      </main>
      <WhatsAppFloat message="Hello House of Kings, I would like to book a bespoke consultation." />
    </>
  );
}
