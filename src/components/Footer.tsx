import Link from 'next/link';
import { CAVALE_PATHS } from '@/lib/cavale';
import { DISCORD_URL, GAMES } from '@/lib/games';

const linkClass = 'inline-block py-1.5 hover-underline text-sm text-muted transition-colors duration-300 hover:text-foreground';

const games = GAMES.map((g) => ({ href: `/jeux/${g.slug}`, label: g.name }));

/** Seule la page de Cavale existe en anglais : les autres liens préviennent que la page est en français. */
const TEXTS = {
  fr: {
    home: '/',
    studio: 'Studio de jeux vidéo',
    about: 'Un studio indépendant à Caen. Des jeux gratuits, sans publicité et sans pay-to-win, faits avec soin et mis à jour souvent.',
    values: ['Gratuits', 'Sans publicité', 'Sans pay-to-win'],
    games: 'Nos jeux',
    gameLinks: [...games, { href: '/#launcher', label: 'Launcher' }],
    legal: 'Légal',
    legalLinks: [
      { href: '/mentions-legales', label: 'Mentions légales' },
      { href: '/politique-de-confidentialite', label: 'Confidentialité' },
    ],
    community: 'Communauté',
    place: 'Caen, Normandie',
    rights: 'Tous droits réservés.',
    made: 'Jeux indépendants · Faits en France',
  },
  en: {
    home: CAVALE_PATHS.en.page,
    studio: 'Game studio',
    about: 'An independent studio in Caen, France. Free games with no ads and no pay-to-win, made with care and updated often.',
    values: ['Free', 'No ads', 'No pay-to-win'],
    games: 'Our games',
    gameLinks: [
      { href: CAVALE_PATHS.en.page, label: 'Cavale' },
      { href: '/jeux/kubb-kings', label: 'KUBB: Kings (in French)' },
      { href: '/#launcher', label: 'Launcher (in French)' },
    ],
    legal: 'Legal',
    legalLinks: [
      { href: CAVALE_PATHS.en.privacy, label: 'Privacy' },
      { href: '/mentions-legales', label: 'Legal notice (in French)' },
    ],
    community: 'Community',
    place: 'Caen, France',
    rights: 'All rights reserved.',
    made: 'Independent games · Made in France',
  },
};

export default function Footer({ lang = 'fr' }: { lang?: 'fr' | 'en' }) {
  const t = TEXTS[lang];
  return (
    <footer className="relative border-t border-border/50 bg-surface overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative section-container pt-12 pb-8">
        <div className="grid gap-10 sm:gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Marque — 4 colonnes */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href={t.home} className="group inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 border border-accent/20">
                <span className="text-base font-black gradient-text">T</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base font-bold tracking-tight text-foreground">
                  Tommy <span className="gradient-text">Studio</span>
                </span>
                <span className="text-[10px] font-medium tracking-widest uppercase text-muted">{t.studio}</span>
              </div>
            </Link>
            <p className="mt-8 max-w-md text-sm leading-loose text-muted">
              {t.about}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {t.values.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5 rounded-full border border-border/40 bg-surface-elevated px-3 py-1 text-[11px] text-muted">
                  <svg className="h-2.5 w-2.5 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Jeux */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/60">{t.games}</h2>
            <ul className="mt-6 space-y-4">
              {t.gameLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Légal */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/60">{t.legal}</h2>
            <ul className="mt-6 space-y-4">
              {t.legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/60">{t.community}</h2>
            <ul className="mt-6 space-y-4">
              <li>
                <a href={DISCORD_URL} target="_blank" rel="noopener" className={linkClass}>
                  Discord
                </a>
              </li>
              <li>
                <a href="mailto:thomas@tommy-studio.pro" className={linkClass}>
                  thomas@tommy-studio.pro
                </a>
              </li>
              <li className="text-sm text-muted">{t.place}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border/50" />

        <div className="mt-6 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex flex-col items-center gap-1 md:items-start">
            <p className="text-xs text-muted">&copy; {new Date().getFullYear()} Tommy Studio. {t.rights}</p>
            <p className="text-[10px] text-muted">SIRET : 10108233700011 &middot; {t.place}</p>
          </div>
          <p className="text-[10px] tracking-wider uppercase text-muted">{t.made}</p>
        </div>
      </div>
    </footer>
  );
}
