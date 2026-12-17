import Link from 'next/link';
import { EMAIL, INSTAGRAM, WHATSAPP, ADDRESS, whatsappLink } from '@/lib/site';

type Side = 'home' | 'bespoke' | 'rtw' | 'house';

const NAV: Record<Side, { href: string; label: string }[]> = {
  home: [
    { href: '/bespoke', label: 'Bespoke' },
    { href: '/ready-to-wear', label: 'Ready-to-Wear' },
    { href: '/stories', label: 'Stories' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ],
  bespoke: [
    { href: '/bespoke/wedding', label: 'Weddings' },
    { href: '/bespoke/tuxedos', label: 'Suits & Tuxedos' },
    { href: '/bespoke/traditional', label: 'Traditional' },
    { href: '/bespoke/women', label: 'Women' },
    { href: '/bespoke/corporate', label: 'Corporate' },
    { href: '/bespoke/how-it-works', label: 'How it works' },
    { href: '/stories', label: 'Stories' },
  ],
  rtw: [
    { href: '/ready-to-wear', label: 'Ìrìn SS’26' },
    { href: '/ready-to-wear#shop', label: 'Shop all' },
    { href: '/ready-to-wear/size-guide', label: 'Size guide' },
    { href: '/about', label: 'About' },
  ],
  house: [
    { href: '/bespoke', label: 'Bespoke' },
    { href: '/ready-to-wear', label: 'Ready-to-Wear' },
    { href: '/stories', label: 'Stories' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ],
};

export function Header({ side = 'house' }: { side?: Side }) {
  const dark = side === 'bespoke';
  const sub = side === 'bespoke' ? 'Bespoke' : side === 'rtw' ? 'Ready-to-Wear' : 'Creations';
  const other = side === 'bespoke' ? { href: '/ready-to-wear', label: 'Shop Ready-to-Wear' } : side === 'rtw' ? { href: '/bespoke', label: 'Go Bespoke' } : null;
  return (
    <header className={`header${dark ? ' dark' : ''}`}>
      <div className="wrap bar">
        <Link href="/" className="logo">
          HOUSE OF KINGS<small>{sub}</small>
        </Link>
        <nav className="nav">
          {NAV[side].map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </nav>
        {other ? <Link href={other.href} className="switch">{other.label}</Link> : <a href={whatsappLink('Hello House of Kings, I would like to make an enquiry.')} className="switch" target="_blank" rel="noopener">WhatsApp us</a>}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="cols">
          <div>
            <div className="logo">HOUSE OF KINGS</div>
            <p>Bespoke tailoring and ready-to-wear, made in Lagos and worn around the world since 2017.</p>
          </div>
          <div>
            <h4>Shop</h4>
            <Link href="/bespoke">Bespoke</Link>
            <Link href="/bespoke/wedding">Weddings</Link>
            <Link href="/ready-to-wear">Ready-to-Wear</Link>
            <Link href="/stories">Stories</Link>
          </div>
          <div>
            <h4>Help</h4>
            <Link href="/bespoke/how-it-works">How bespoke works</Link>
            <Link href="/ready-to-wear/size-guide">Size guide</Link>
            <Link href="/faq">FAQ and delivery</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <h4>Visit</h4>
            <p style={{ marginBottom: 8 }}>{ADDRESS}</p>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener">WhatsApp +234 916 937 3203</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={INSTAGRAM} target="_blank" rel="noopener">Instagram @hok_kings</a>
          </div>
        </div>
        <div className="base">
          <span>© {new Date().getFullYear()} House of Kings Creations. Lagos and London.</span>
          <span>Made to measure. Made with love.</span>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat({ message = 'Hello House of Kings, I would like to make an enquiry.' }: { message?: string }) {
  return (
    <a className="wa-float" href={whatsappLink(message)} target="_blank" rel="noopener">Chat on WhatsApp</a>
  );
}
