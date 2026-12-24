import Link from 'next/link';
import RootHtml from '@/components/RootHtml';
import { DISCORD_URL } from '@/lib/games';

export const metadata = { title: 'Page introuvable — Tommy Studio', robots: { index: false } };

/** Toute adresse inconnue. Le site a une mise en page racine par langue : ce fichier rend donc le document entier. */
export default function GlobalNotFound() {
  return (
    <RootHtml lang="fr">
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="w-full max-w-md text-center">
        <p className="text-6xl font-black gradient-text">404</p>
        <h1 className="mt-4 text-2xl font-extrabold text-foreground">Cette page n’existe pas</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">L’adresse est peut-être mal recopiée, ou la page a été déplacée.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/" className="rounded-xl bg-accent-dark px-6 py-3.5 text-sm font-bold text-white">
            Accueil Tommy Studio
          </Link>
          <Link href="/#jeux" className="rounded-xl border border-border/50 px-6 py-3.5 text-sm font-semibold text-foreground">
            Nos jeux
          </Link>
        </div>
        <p className="mt-8 text-xs text-muted">
          Besoin d’aide ?{' '}
          <a href={DISCORD_URL} target="_blank" rel="noopener" className="font-semibold text-accent-light underline">
            Écris-nous sur Discord
          </a>
        </p>
      </div>
    </main>
    </RootHtml>
  );
}
