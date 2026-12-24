import { GAMES } from '@/lib/games';
import { LAUNCHER } from '@/lib/launcher';

/** Catalogue lu par le launcher : les jeux du site, avec la version de chaque jeu PC et ses nouveautés.
 *  Écrit à la construction du site : il change en même temps que lui, à chaque publication. */
export const dynamic = 'force-static';

const SITE = 'https://www.tommy-studio.pro';

export function GET() {
  const body = {
    format: 1,
    launcher: { version: LAUNCHER.version, moteur: LAUNCHER.engine, zip: LAUNCHER.zip, sha256: LAUNCHER.sha256, page: LAUNCHER.page },
    jeux: GAMES.map((g) => ({
      slug: g.slug,
      nom: g.name,
      accroche: g.tagline,
      genre: g.genre,
      statut: g.status,
      couleur: g.color,
      presentation: g.about,
      en: { accroche: g.en.tagline, genre: g.en.genre, statut: g.en.status, presentation: g.en.about },
      nouveautes: (g.windows?.notes ?? []).slice(0, 3),
      icone: `${SITE}${g.icon}`,
      image: `${SITE}${g.cover.src}`,
      page: `${SITE}/jeux/${g.slug}`,
      windows: g.windows ? { version: g.windows.version, zip: g.windows.zip, exe: g.windows.exe, taille_mo: g.windows.sizeMb, sha256: g.windows.sha256 } : null,
      web: g.web ?? null,
    })),
  };
  return Response.json(body, { headers: { 'Cache-Control': 'public, max-age=0, must-revalidate' } });
}
