import Link from 'next/link';
import { Header, WhatsAppFloat } from '@/components/Chrome';

export const metadata = { title: 'About', description: 'House of Kings Creations: founded in 2017 by Anuoluwapo Ayanbanjo, with a Lagos workshop and clients around the world.' };

export default function About() {
  return (
    <>
      <Header side="house" />
      <main className="section">
        <div className="wrap prose">
          <div className="eyebrow">About</div>
          <h1 style={{ fontSize: 'clamp(40px,5vw,64px)', margin: '8px 0 20px' }}>Tailored for kings</h1>
          <p className="lede">House of Kings Creations was founded in 2017 by Anuoluwapo Ayanbanjo to give people beautifully made clothes without the stress of chasing a tailor.</p>

          <h2>Where it started</h2>
          <p>Anu grew up around cloth. His mother ran Sheris Fashion Home, where she made custom suits and trained fashion students who came from other countries to learn from her. After university he started House of Kings, learning menswear in the workshop and later studying women’s clothing at fashion school.</p>

          <h2>How we work</h2>
          <p>Every bespoke piece is cut and finished by hand in our Lagos workshop. Clients are measured by video, approve their fabric before we cut, and receive their outfit wherever they live. We have delivered to the UK, the USA, Canada, Ireland, South Africa, Ghana, Germany and across Nigeria.</p>

          <h2>On stage and on the runway</h2>
          <p>We have dressed the musician EmmaOMG for his shows in Nigeria and the UK, including his sold-out maiden London show and the first Faaji Friday in Manchester, for which we made a hand-painted aso oke three-piece suit. Our collections include the Zena Summer Collection (2021) and Ìrìn, HOK Ready-to-Wear SS’26.</p>

          <h2>Lagos and London</h2>
          <p>Our workshop and operations are in Lagos, Nigeria, and our founder is based in the United Kingdom, so we serve clients in both cities and everywhere in between.</p>

          <p style={{ marginTop: 40 }}>
            <Link className="btn solid" href="/bespoke" style={{ marginRight: 12 }}>Explore Bespoke</Link>
            <Link className="btn" href="/ready-to-wear">Shop Ready-to-Wear</Link>
          </p>
        </div>
      </main>
      <WhatsAppFloat />
    </>
  );
}
