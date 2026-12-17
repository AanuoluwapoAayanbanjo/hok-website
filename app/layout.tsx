import './globals.css';
import type { Metadata } from 'next';
import { Footer } from '@/components/Chrome';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'https://houseofkingscreations.com'),
  title: { default: 'House of Kings Creations | Bespoke tailoring and Ready-to-Wear', template: '%s | House of Kings Creations' },
  description: 'Bespoke wedding, suit and traditional tailoring made in Lagos and delivered worldwide, plus Ìrìn, the HOK Ready-to-Wear collection.',
  openGraph: { siteName: 'House of Kings Creations', type: 'website' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
