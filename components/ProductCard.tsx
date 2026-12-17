import Link from 'next/link';
import { Product, priceFor, labelLine } from '@/lib/cms';

export function ProductCard({ p }: { p: Product }) {
  const [a, b] = p.images;
  return (
    <Link href={`/product/${p.slug}`} className="card">
      <div className="pic">
        {a && <img src={a.url} alt={a.alt || p.title} loading="lazy" />}
        {b && <img className="second" src={b.url} alt={b.alt || p.title} loading="lazy" />}
      </div>
      <div className="meta">
        <div className="type">{labelLine(p) || p.productType}</div>
        <h3>{p.title.replace(/^The /, '')}</h3>
        <div className="price">{priceFor(p)}</div>
      </div>
    </Link>
  );
}

export function ProductGrid({ products, empty }: { products: Product[]; empty?: string }) {
  if (!products.length) return <p className="empty">{empty || 'New pieces are on the way.'}</p>;
  return (
    <div className="grid">
      {products.map((p) => <ProductCard key={p.id} p={p} />)}
    </div>
  );
}
