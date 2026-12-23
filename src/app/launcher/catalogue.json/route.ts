import { GAMES, type Game } from '@/lib/games';
import { LAUNCHER } from '@/lib/launcher';

/** Catalogue lu par le launcher : les jeux du site, avec la dernière version de chaque jeu PC et ses
 *  nouveautés, relues dans son version.json. Réponse gardée une minute par le CDN, jamais plus : avec une
 *  page statique, le premier launcher ouvert après une sortie recevait encore l'ancienne version. */
export const dynamic = 'force-dynamic';

const CACHE = { 'Cache-Control': 'public, max-age=0, must-revalidate', 'CDN-Cache-Control': 'public, s-maxage=60' };

const SITE = 'https://www.tommy-studio.pro';

type Note = { version: string; fr: string[]; en: string[] };
type Release = { version: string; zip: string; sizeMb: number; sha256: string; notes: Note[] };

const VERSION = /^\d+(\.\d+){0,3}$/;
const isVersion = (v: unknown): v is string => typeof v === 'string' && VERSION.test(v);
const texts = (v: unknown): string[] => (Array.isArray(v) ? v.filter((t): t is string => typeof t === 'string' && t !== '').slice(0, 40) : []);

function notesOf(v: unknown): Note[] {
  if (!Array.isArray(v)) return [];
  return v
    .slice(0, 3)
    .map((n) => ({ version: n?.version, fr: texts(n?.fr), en: texts(n?.en) }))
    .filter((n): n is Note => isVersion(n.version) && n.fr.length > 0);
}

async function latest(w: NonNullable<Game['windows']>): Promise<Release> {
  // Site du jeu injoignable : version connue au moment de la publication.
  const known: Release = { version: w.fallbackVersion, zip: w.zip, sizeMb: w.sizeMb, sha256: '', notes: [] };
  try {
    const res = await fetch(w.versionUrl, { cache: 'no-store', signal: AbortSignal.timeout(4000) });
    if (!res.ok) return known;
    const v = (await res.json()) as Record<string, unknown>;
    if (!isVersion(v.version)) return known;
    const sha256 = typeof v.sha256_zip === 'string' && /^[0-9a-f]{64}$/.test(v.sha256_zip) ? v.sha256_zip : '';
    return {
      version: v.version,
      // Avec une empreinte, l'archive de cette version précise : « latest » peut déjà pointer sur la suivante.
      zip: sha256 ? w.zip.replace('/releases/latest/download/', `/releases/download/v${v.version}/`) : w.zip,
      sizeMb: typeof v.taille_mo === 'number' && v.taille_mo > 0 ? Math.round(v.taille_mo) : w.sizeMb,
      sha256,
      notes: notesOf(v.notes),
    };
  } catch {
    return known;
  }
}

export async function GET() {
  const jeux = await Promise.all(
    GAMES.map(async (g) => {
      const r = g.windows ? await latest(g.windows) : null;
      return {
        slug: g.slug,
        nom: g.name,
        accroche: g.tagline,
        genre: g.genre,
        statut: g.status,
        couleur: g.color,
        presentation: g.about,
        en: { accroche: g.en.tagline, genre: g.en.genre, statut: g.en.status, presentation: g.en.about },
        nouveautes: r?.notes ?? [],
        icone: `${SITE}${g.icon}`,
        image: `${SITE}${g.cover.src}`,
        page: `${SITE}/jeux/${g.slug}`,
        windows: g.windows && r ? { version: r.version, zip: r.zip, exe: g.windows.exe, taille_mo: r.sizeMb, sha256: r.sha256 } : null,
        web: g.web ?? null,
      };
    }),
  );
  const body = {
    format: 1,
    launcher: { version: LAUNCHER.version, moteur: LAUNCHER.engine, zip: LAUNCHER.zip, sha256: LAUNCHER.sha256, page: LAUNCHER.page },
    jeux,
  };
  return Response.json(body, { headers: CACHE });
}
