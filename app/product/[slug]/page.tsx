import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header, WhatsAppFloat } from '@/components/Chrome';
import { ProductGrid } from '@/components/ProductCard';
import { getProduct, getProducts, isRTW, priceFor, cleanDescription, labelLine, inCategory } from '@/lib/cms';
import { BESPOKE_CATEGORIES, whatsappLink } from '@/lib/site';

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return {};
  return {
    title: p.title.replace(/^The /, ''),
    description: cleanDescription(p) || `${p.title} by House of Kings Creations.`,
    openGraph: { images: p.images[0] ? [p.images[0].url] : [] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();
  const rtw = isRTW(p);
  const sized = rtw && !/bag|tote|scarf|cap|hat/i.test(p.productType || '');
  const name = p.title.replace(/^The /, '');
  const price = priceFor(p);
  const label = labelLine(p);
  const desc = cleanDescription(p);
  const cat = rtw ? null : BESPOKE_CATEGORIES.find((c) => inCategory(p, c.slug));
  const msg = rtw
    ? `Hello House of Kings, I would like to order the ${name} (${price}).${sized ? ' My size is: ' : ''}`
    : `Hello House of Kings, I would like a quote for the ${name}.`;
  const related = (await getProducts())
    .filter((x) => x.id !== p.id && (rtw ? isRTW(x) : cat ? inCategory(x, cat.slug) && !isRTW(x) : !isRTW(x)))
    .slice(0, 4);

  return (
    <>
      <Header side={rtw ? 'rtw' : 'bespoke'} />
      <main className="wrap">
        <div className="crumbs">
          {rtw ? <Link href="/ready-to-wear">Ready-to-Wear</Link> : <Link href="/bespoke">Bespoke</Link>}
          {cat && <> / <Link href={`/bespoke/${cat.slug}`}>{cat.title}</Link></>}
          {' '}/ {name}
        </div>
        <div className="pdp">
          <div className="gallery">
            {p.images.map((m, i) => <img key={i} src={m.url} alt={m.alt || name} loading={i ? 'lazy' : 'eager'} />)}
          </div>
          <div className="info">
            <div className="eyebrow">{rtw ? 'Ìrìn · Ready-to-Wear' : 'Bespoke · Made to measure'}</div>
            <h1>{name}</h1>
            {label && <div className="eyebrow" style={{ color: 'var(--ink)' }}>{label}</div>}
            {desc && <p style={{ marginTop: 14 }}>{desc}</p>}

            <div className="pricebox">
              <div className="amount">{price}</div>
              <div className="note">
                {rtw
                  ? (sized ? 'Made to order in sizes XS to XXL. Shipped worldwide.' : 'Made by HOK in Lagos. Shipped worldwide.')
                  : 'Made to your measurements. We quote after a short chat about fabric, details and your date.'}
              </div>
              {sized && <div className="sizes" style={{ marginBottom: 18 }}>{['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s) => <span key={s}>{s}</span>)}</div>}
              <a className="btn solid" href={whatsappLink(msg)} target="_blank" rel="noopener">{rtw ? 'Order on WhatsApp' : 'Request a quote'}</a>
            </div>

            <div className="details">
              {rtw ? (
                <>
                  <details open><summary>Size and fit</summary><div>Choose your usual size. Between sizes? <Link href="/ready-to-wear/size-guide" style={{ textDecoration: 'underline' }}>See the size guide</Link> or send us your measurements.</div></details>
                  <details><summary>Delivery</summary><div>Made to order in Lagos and shipped worldwide. We confirm timing when you order.</div></details>
                </>
              ) : (
                <>
                  <details open><summary>How bespoke works</summary><div>Chat with us, get measured by video, approve your fabric, and we make and deliver your outfit. <Link href="/bespoke/how-it-works" style={{ textDecoration: 'underline' }}>Read more</Link>.</div></details>
                  <details><summary>Delivery</summary><div>Made by hand in our Lagos workshop and delivered to clients in Nigeria, the UK, the USA, Canada, Ireland, South Africa, Ghana and Germany.</div></details>
                </>
              )}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section style={{ paddingBottom: 88 }}>
            <div className="section-head"><h2 style={{ fontSize: 36 }}>{rtw ? 'More from Ìrìn' : 'You may also like'}</h2></div>
            <ProductGrid products={related} />
          </section>
        )}
      </main>
      <WhatsAppFloat message={msg} />
    </>
  );
}
