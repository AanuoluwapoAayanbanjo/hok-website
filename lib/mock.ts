// Sample data for building and testing without reaching the live admin. Used only when MOCK=1.

const img = (alt: string) => ({ image: { url: '/placeholder.svg', alt, width: 2400, height: 3600 } });
const cat = (id: number, title: string, slug: string) => ({ id, title, slug, order: id });

const RTW = cat(8, 'Ready-to-Wear', 'ready-to-wear');
const WED = cat(4, 'Wedding', 'wedding');
const TUX = cat(5, 'Tuxedos', 'tuxedos');
const TRAD = cat(6, 'Traditional', 'traditional');
const WOM = cat(3, 'Women', 'women');
const CORP = cat(7, 'Corporate', 'corporate');

const products = [
  { id: 62, title: 'The Ọba Jacket', slug: 'oba-jacket', productType: 'Jacket', badge: 'Ìrìn', description: 'JACKET · ASO OKE PANELS. Ọba means king. Navy with woven panels, the collection’s signature.', categories: [RTW], images: [img('Ọba Jacket'), img('Ọba Jacket back')] },
  { id: 70, title: 'The Àpò Tote', slug: 'apo-tote', productType: 'Bag', badge: 'Ìrìn · £70', description: 'TOTE BAG. Àpò means bag. A roomy everyday tote made by HOK to carry with the Ìrìn collection. £70. Shipped worldwide.', categories: [RTW], images: [img('Àpò Tote')] },
  { id: 67, title: 'The Òkun Coat', slug: 'okun-coat', productType: 'Coat', description: 'LONG COAT · ASO OKE BAND. Òkun means ocean.', categories: [RTW], images: [img('Òkun Coat')] },
  { id: 55, title: 'The Ivory Jacquard Shawl Tuxedo', slug: 'ivory-jacquard-shawl-tuxedo', productType: 'Tuxedo', description: 'An ivory jacquard tuxedo with a shawl lapel.', categories: [WED, TUX], images: [img('Ivory tuxedo'), img('Ivory tuxedo detail')] },
  { id: 36, title: 'The Oba Crimson Agbada Set', slug: 'oba-crimson-agbada-set', productType: 'Agbada', description: 'A crimson agbada set.', categories: [TRAD, WED], images: [img('Crimson agbada')] },
  { id: 61, title: 'The Rosette Embellished Cape Gown', slug: 'rosette-embellished-cape-gown', productType: 'Gown', description: 'A cape gown with rosettes.', categories: [WOM, WED], images: [img('Cape gown')] },
  { id: 20, title: 'The Banker Navy Pinstripe Suit', slug: 'banker-navy-pinstripe-suit', productType: 'Suit', description: 'A navy pinstripe suit.', categories: [CORP], images: [img('Pinstripe suit')] },
];

export function handle(path: string) {
  if (path.startsWith('/api/categories')) {
    return { docs: [RTW, WED, TUX, TRAD, WOM, CORP, cat(1, 'New In', 'new-in'), cat(2, 'Men', 'men')] };
  }
  if (path.startsWith('/api/products')) {
    const m = path.match(/slug\]\[equals\]=([^&]+)/);
    if (m) return { docs: products.filter((p) => p.slug === decodeURIComponent(m[1])) };
    return { docs: products };
  }
  return null;
}
