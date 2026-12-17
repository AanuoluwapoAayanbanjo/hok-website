import { Header } from '@/components/Chrome';
import { whatsappLink } from '@/lib/site';

export const metadata = { title: 'Size guide | Ready-to-Wear', description: 'How sizing works for Ìrìn, the House of Kings Ready-to-Wear collection.' };

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function SizeGuide() {
  return (
    <>
      <Header side="rtw" />
      <main className="section">
        <div className="wrap prose">
          <div className="eyebrow">Ready-to-Wear</div>
          <h1 style={{ fontSize: 'clamp(40px,5vw,64px)', margin: '8px 0 20px' }}>Size guide</h1>
          <p>Every Ìrìn piece is made to order in your chosen size, so it is cut fresh for you rather than taken off a shelf.</p>
          <div className="sizes">{SIZES.map((s) => <span key={s}>{s}</span>)}</div>
          <h2>Not sure of your size?</h2>
          <p>Send us your chest, waist, hip and height on WhatsApp and we will tell you which size to order. If you sit between two sizes, we can take your measurements on a short video call and adjust the piece for you.</p>
          <p><a className="btn solid" href={whatsappLink('Hello House of Kings, I need help choosing my Ìrìn size.')} target="_blank" rel="noopener">Ask about sizing</a></p>
          <h2>How long it takes</h2>
          <p>Because each piece is made to order, we confirm the making and delivery time with you when you order.</p>
        </div>
      </main>
    </>
  );
}
