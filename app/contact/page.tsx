import { Header } from '@/components/Chrome';
import { ADDRESS, EMAIL, INSTAGRAM, whatsappLink } from '@/lib/site';

export const metadata = { title: 'Contact', description: 'Talk to House of Kings Creations on WhatsApp or by email, or visit our Lagos workshop by appointment.' };

export default function Contact() {
  return (
    <>
      <Header side="house" />
      <main className="section">
        <div className="wrap prose">
          <div className="eyebrow">Contact</div>
          <h1 style={{ fontSize: 'clamp(40px,5vw,64px)', margin: '8px 0 20px' }}>Let’s talk</h1>
          <p className="lede">The quickest way to reach us is WhatsApp. Tell us what you need and when you need it.</p>
          <table className="table">
            <tbody>
              <tr><th>WhatsApp</th><td><a href={whatsappLink('Hello House of Kings, I would like to make an enquiry.')} target="_blank" rel="noopener" style={{ textDecoration: 'underline' }}>+234 916 937 3203</a></td></tr>
              <tr><th>Email</th><td><a href={`mailto:${EMAIL}`} style={{ textDecoration: 'underline' }}>{EMAIL}</a></td></tr>
              <tr><th>Workshop</th><td>{ADDRESS}</td></tr>
              <tr><th>Instagram</th><td><a href={INSTAGRAM} target="_blank" rel="noopener" style={{ textDecoration: 'underline' }}>@hok_kings</a></td></tr>
            </tbody>
          </table>
          <p style={{ marginTop: 32 }}><a className="btn solid" href={whatsappLink('Hello House of Kings, I would like to book a consultation.')} target="_blank" rel="noopener">Book a consultation</a></p>
        </div>
      </main>
    </>
  );
}
