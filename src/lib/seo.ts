import type { Metadata } from 'next';

const SITE = 'https://www.tommy-studio.pro';
const OG_IMAGE = { url: '/og-image.jpg', width: 1200, height: 630, alt: 'Tommy Studio, studio de jeux vidéo indépendant' };

/** Métadonnées d'une page du studio : canonical, partage (WhatsApp, Discord…) et titre propres à la page */
export function pageMetadata({ title, description, path, shareTitle, image }: { title?: string; description: string; path: string; shareTitle?: string; image?: string }): Metadata {
  const ogTitle = shareTitle ?? (title ? `${title} — Tommy Studio` : 'Tommy Studio');
  const img = image ? { url: image, alt: ogTitle } : OG_IMAGE;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'fr_FR', siteName: 'Tommy Studio', url: `${SITE}${path}`, title: ogTitle, description, images: [img] },
    twitter: { card: 'summary_large_image', title: ogTitle, description, images: [img.url] },
  };
}
