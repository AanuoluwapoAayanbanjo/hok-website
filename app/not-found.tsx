import Link from 'next/link';
import { Header } from '@/components/Chrome';

export default function NotFound() {
  return (
    <>
      <Header side="house" />
      <main className="section">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <div className="eyebrow">Page not found</div>
          <h1 style={{ fontSize: 56, margin: '10px 0 24px' }}>This page has moved on</h1>
          <Link href="/" className="btn">Back to the house</Link>
        </div>
      </main>
    </>
  );
}
