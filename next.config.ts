import type { NextConfig } from "next";

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
];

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
    return [
      ...old.map((source) => ({ source, destination: '/', permanent: true })),
      // Seule la page de Cavale existe en anglais
      { source: '/en', destination: '/en/games/cavale', permanent: false },
    ];
  },
};

export default nextConfig;
