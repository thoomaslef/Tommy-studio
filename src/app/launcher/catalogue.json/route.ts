import { GAMES, type Game } from '@/lib/games';
import { LAUNCHER } from '@/lib/launcher';

/** Catalogue lu par le launcher : les jeux du site, avec la dernière version de chaque jeu PC
 *  (relue dans son version.json toutes les 10 minutes). */
export const dynamic = 'force-static';
export const revalidate = 600;

const SITE = 'https://www.tommy-studio.pro';

async function latestVersion(g: Game): Promise<string> {
  if (!g.windows) return '';
  try {
    const res = await fetch(g.windows.versionUrl, { next: { revalidate: 600 } });
    if (res.ok) {
      const v = (await res.json()) as { version?: unknown };
      if (typeof v.version === 'string' && /^\d+(\.\d+){0,3}$/.test(v.version)) return v.version;
    }
  } catch {
    // site du jeu injoignable : version connue au moment de la publication
  }
  return g.windows.fallbackVersion;
}

export async function GET() {
  const jeux = await Promise.all(
    GAMES.map(async (g) => ({
      slug: g.slug,
      nom: g.name,
      accroche: g.tagline,
      genre: g.genre,
      statut: g.status,
      icone: `${SITE}${g.icon}`,
      image: `${SITE}${g.cover.src}`,
      page: `${SITE}/jeux/${g.slug}`,
      windows: g.windows ? { version: await latestVersion(g), zip: g.windows.zip, exe: g.windows.exe, taille_mo: g.windows.sizeMb, sha256: '' } : null,
      web: g.web ?? null,
    })),
  );
  return Response.json({
    format: 1,
    launcher: { version: LAUNCHER.version, moteur: LAUNCHER.engine, zip: LAUNCHER.zip, sha256: LAUNCHER.sha256, page: LAUNCHER.page },
    jeux,
  });
}
