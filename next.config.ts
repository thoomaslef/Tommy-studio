import type { NextConfig } from "next";

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
];

// Ancienne adresse de Cavale, gardée pour les liens déjà partagés et pour les jeux installés : jusqu'à la 0.9.16,
// ils lisent https://cavale-nine.vercel.app/version.json pour savoir s'il y a une mise à jour. Ne pas retirer.
const oldCavale = [{ type: 'host' as const, value: 'cavale-nine.vercel.app' }];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: { agentUpgrade: 'security', globalNotFound: true },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  // Pages de l'ancien service de création de sites (retiré) : vers l'accueil du studio
  async redirects() {
    const old = ['/creer/:path*', '/modeles', '/site-internet/:path*', '/cgv', '/paiement/:path*', '/demo/:path*', '/apercu/:path*',
      '/s/:path*', '/export/:path*', '/domaine/:path*', '/start-project', '/commande/:path*', '/envoi-fichiers', '/portfolio',
      '/services', '/creation-site-web-caen', '/creation-site-web-normandie'];
    const cavale = [
      ['/confidentialite/:path*', '/jeux/cavale/confidentialite'],
      ['/en/privacy/:path*', '/en/games/cavale/privacy'],
      ['/en/:path*', '/en/games/cavale'],
      ['/img/partage.jpg', '/jeux/cavale/partage.jpg'],
      ['/:path((?!version\\.json$).*)', '/jeux/cavale'],
    ];
    return [
      ...cavale.map(([source, to]) => ({ source, has: oldCavale, destination: `https://www.tommy-studio.pro${to}`, permanent: true })),
      ...old.map((source) => ({ source, destination: '/', permanent: true })),
      // Seule la page de Cavale existe en anglais
      { source: '/en', destination: '/en/games/cavale', permanent: false },
    ];
  },
  async rewrites() {
    return [{ source: '/version.json', has: oldCavale, destination: '/jeux/cavale/version.json' }];
  },
};

export default nextConfig;
