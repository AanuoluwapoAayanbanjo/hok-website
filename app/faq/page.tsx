import { Header, WhatsAppFloat } from '@/components/Chrome';
import { whatsappLink } from '@/lib/site';

export const metadata = { title: 'FAQ and delivery', description: 'Answers about bespoke orders, measurements, sizes and worldwide delivery from House of Kings Creations.' };

const FAQ = [
  { q: 'Can you make my outfit if I don’t live in Nigeria?', a: 'Yes. Most of our bespoke clients never visit the workshop. We measure you on a guided video call and ship your outfit to you. We have delivered to the UK, the USA, Canada, Ireland, South Africa, Ghana and Germany.' },
  { q: 'How do I get measured?', a: 'Book a short video call and we take you through each measurement step by step. You only need a tape measure and a friend to help.' },
  { q: 'Can I see the fabric first?', a: 'Yes. We show you fabric options and the design before anything is cut.' },
  { q: 'How much does bespoke cost?', a: 'It depends on the fabric, the details and the number of pieces. Message us with your idea and your date and we will send a quote.' },
  { q: 'How does Ready-to-Wear sizing work?', a: 'Ìrìn pieces are made to order in sizes XS to XXL. If you are between sizes, send us your measurements and we will help.' },
  { q: 'How long does an order take?', a: 'It depends on the piece and where it is going. We confirm the timing with you when you order, and we always plan around your event date.' },
];

export default function Faq() {
  return (
    <>
      <Header side="house" />
      <main className="section">
        <div className="wrap prose">
          <div className="eyebrow">Help</div>
          <h1 style={{ fontSize: 'clamp(40px,5vw,64px)', margin: '8px 0 28px' }}>FAQ and delivery</h1>
          <div className="details">
            {FAQ.map((f, i) => (
              <details key={f.q} open={i === 0}><summary>{f.q}</summary><div>{f.a}</div></details>
            ))}
          </div>
          <p style={{ marginTop: 40 }}>Still have a question? <a href={whatsappLink('Hello House of Kings, I have a question.')} target="_blank" rel="noopener" style={{ textDecoration: 'underline' }}>Ask us on WhatsApp</a>.</p>
        </div>
      </main>
      <WhatsAppFloat />
    </>
  );
}
