import { Header, WhatsAppFloat } from '@/components/Chrome';
import { STORIES, INSTAGRAM, REVIEW_QUOTES } from '@/lib/site';

export const metadata = { title: 'Stories', description: 'Weddings, clients and stage moments dressed by House of Kings Creations.' };

export default function Stories() {
  return (
    <>
      <Header side="house" />
      <main className="section">
        <div className="wrap">
          <div className="eyebrow">Stories</div>
          <h1 style={{ fontSize: 'clamp(40px,5vw,64px)', margin: '8px 0 16px' }}>Dressed by House of Kings</h1>
          <p className="lede" style={{ marginBottom: 48 }}>Grooms, couples, musicians and clients from Lagos to London. A few of the moments we have been proud to dress.</p>
          <div className="stories">
            {STORIES.map((s) => (
              <article key={s.title} className="story">
                <div className="eyebrow">{s.where}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a href={s.link} target="_blank" rel="noopener">See it on Instagram</a>
              </article>
            ))}
          </div>
          <div className="quotes" style={{ marginTop: 72 }}>
            {REVIEW_QUOTES.map((q) => <div key={q} className="quote">“{q}”<span>Google review</span></div>)}
          </div>
          <p style={{ marginTop: 48 }}><a className="btn" href={INSTAGRAM} target="_blank" rel="noopener">Follow @hok_kings</a></p>
        </div>
      </main>
      <WhatsAppFloat />
    </>
  );
}
