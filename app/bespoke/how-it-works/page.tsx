import { Header, WhatsAppFloat } from '@/components/Chrome';
import { whatsappLink } from '@/lib/site';
import { HowSteps } from '@/components/HowSteps';

export const metadata = { title: 'How bespoke works', description: 'Chat, get measured by video, approve your fabric, and receive your outfit made in Lagos.' };

export default function HowItWorks() {
  return (
    <>
      <Header side="bespoke" />
      <main className="section">
        <div className="wrap">
          <div className="eyebrow">Bespoke</div>
          <h1 style={{ fontSize: 'clamp(40px,5vw,64px)', margin: '8px 0 20px' }}>How bespoke works</h1>
          <p className="lede" style={{ marginBottom: 56 }}>A perfect fit without a fitting room. Clients from London to Canada get their outfit right the first time, measured by video and made in Lagos.</p>
          <HowSteps light />
          <div style={{ marginTop: 56 }}>
            <a className="btn solid" href={whatsappLink('Hello House of Kings, I would like to start a bespoke order.')} target="_blank" rel="noopener">Start on WhatsApp</a>
          </div>
        </div>
      </main>
      <WhatsAppFloat message="Hello House of Kings, I would like to start a bespoke order." />
    </>
  );
}
