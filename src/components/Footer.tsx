import Link from 'next/link';
import { DISCORD_URL, GAMES } from '@/lib/games';

const linkClass = 'inline-block py-1.5 hover-underline text-sm text-muted transition-colors duration-300 hover:text-foreground';

export default function Footer() {
  return (
    <footer className="relative border-t border-border/50 bg-surface overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative section-container pt-12 pb-8">
        <div className="grid gap-10 sm:gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Marque — 4 colonnes */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="group inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 border border-accent/20">
                <span className="text-base font-black gradient-text">T</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base font-bold tracking-tight text-foreground">
                  Tommy <span className="gradient-text">Studio</span>
                </span>
                <span className="text-[10px] font-medium tracking-widest uppercase text-muted">Studio de jeux vidéo</span>
              </div>
            </Link>
            <p className="mt-8 max-w-md text-sm leading-loose text-muted">
              Un studio indépendant à Caen. Des jeux gratuits, sans publicité et sans pay-to-win, faits avec soin et mis à jour souvent.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {['Gratuits', 'Sans publicité', 'Sans pay-to-win'].map((item) => (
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
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/60">Nos jeux</h2>
            <ul className="mt-6 space-y-4">
              {GAMES.map((g) => (
                <li key={g.slug}>
                  <Link href={`/jeux/${g.slug}`} className={linkClass}>
                    {g.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#launcher" className={linkClass}>
                  Launcher (bientôt)
                </Link>
              </li>
            </ul>
          </div>

          {/* Légal */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/60">Légal</h2>
            <ul className="mt-6 space-y-4">
              <li>
                <Link href="/mentions-legales" className={linkClass}>
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link href="/politique-de-confidentialite" className={linkClass}>
                  Confidentialité
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/60">Communauté</h2>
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
              <li className="text-sm text-muted">Caen, Normandie</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border/50" />

        <div className="mt-6 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex flex-col items-center gap-1 md:items-start">
            <p className="text-xs text-muted">&copy; {new Date().getFullYear()} Tommy Studio. Tous droits réservés.</p>
            <p className="text-[10px] text-muted">SIRET : 10108233700011 &middot; Caen, Normandie</p>
          </div>
          <p className="text-[10px] tracking-wider uppercase text-muted">Jeux indépendants &middot; Faits en France</p>
        </div>
      </div>
    </footer>
  );
}
