import type { Metadata } from 'next';
import RootHtml from '@/components/RootHtml';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Script from 'next/script';
import { DISCORD_URL, GAMES } from '@/lib/games';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tommy-studio.pro'),
  title: {
    default: 'Tommy Studio — Studio de jeux vidéo indépendant',
    template: '%s | Tommy Studio',
  },
  description: 'Tommy Studio, studio de jeux vidéo indépendant à Caen : Cavale, le FPS d’arène gratuit sur PC, et KUBB: Kings, le duel de lancer sur téléphone.',
  keywords: ['Tommy Studio', 'studio de jeux vidéo', 'jeu indépendant', 'jeu gratuit', 'Cavale', 'FPS d’arène', 'KUBB: Kings', 'jeu de Kubb'],
  authors: [{ name: 'Tommy Studio', url: 'https://www.tommy-studio.pro' }],
  creator: 'Tommy Studio',
  publisher: 'Tommy Studio',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Tommy Studio',
  description: 'Studio de jeux vidéo indépendant à Caen.',
  url: 'https://www.tommy-studio.pro',
  email: 'thomas@tommy-studio.pro',
  logo: 'https://www.tommy-studio.pro/og-image.jpg',
  address: { '@type': 'PostalAddress', addressLocality: 'Caen', postalCode: '14000', addressCountry: 'FR' },
  sameAs: [DISCORD_URL],
  owns: GAMES.map((g) => ({ '@type': 'VideoGame', name: g.name, url: `https://www.tommy-studio.pro/jeux/${g.slug}` })),
};

export default function StudioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RootHtml lang="fr">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Mesure d'audience Vercel : sans cookie */}
      <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
      <Navbar />
      <main className="w-full">{children}</main>
      <Footer />
    </RootHtml>
  );
}
