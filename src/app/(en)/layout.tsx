import type { Metadata } from 'next';
import Script from 'next/script';
import RootHtml from '@/components/RootHtml';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tommy-studio.pro'),
  title: { default: 'Tommy Studio', template: '%s | Tommy Studio' },
  authors: [{ name: 'Tommy Studio', url: 'https://www.tommy-studio.pro' }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootHtml lang="en">
      {/* Mesure d'audience Vercel : sans cookie */}
      <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
      <Navbar lang="en" />
      <main className="w-full">{children}</main>
      <Footer lang="en" />
    </RootHtml>
  );
}
