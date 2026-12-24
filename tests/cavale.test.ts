import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { GET } from '@/app/launcher/catalogue.json/route';
import { CAVALE, CAVALE_TEXTS, MAPS } from '@/lib/cavale';
import release from '../public/jeux/cavale/version.json';

const image = (path: string) => existsSync(join(process.cwd(), 'public/jeux/cavale', path));

describe('version.json (lu par les jeux installés)', () => {
  it('a tout ce que le jeu et le launcher vérifient', () => {
    expect(release.version).toMatch(/^\d+(\.\d+){1,3}$/);
    expect(release.moteur).toMatch(/^\d+\.\d+\.\d+$/);
    expect(release.sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(release.sha256_zip).toMatch(/^[0-9a-f]{64}$/);
    expect(release.taille_mo).toBeGreaterThan(50);
  });

  it('commence par les nouveautés de la version publiée, dans les deux langues', () => {
    expect(release.notes[0].version).toBe(release.version);
    for (const n of release.notes) {
      expect(n.fr.length).toBeGreaterThan(0);
      expect(n.en.length).toBe(n.fr.length);
    }
  });
});

describe('page de Cavale', () => {
  it('a les mêmes contenus en français et en anglais, avec des images présentes', () => {
    const { fr, en } = CAVALE_TEXTS;
    const shape = (t: typeof fr) => [t.weapons.main, t.weapons.extra, t.modes.list, t.modes.points, t.modes.shots, t.get.steps, t.get.specs(1), t.get.blocked.steps('1'), t.faq.list].map((l) => l.length);
    expect(shape(en)).toEqual(shape(fr));
    for (const t of [fr, en]) {
      for (const w of [...t.weapons.main, ...t.weapons.extra]) expect(image(`armes/${w.img}.webp`), w.img).toBe(true);
      for (const m of t.modes.list) expect(image(m.img), m.img).toBe(true);
      for (const [file] of t.modes.shots) expect(image(file), file).toBe(true);
    }
    for (const [file] of MAPS) expect(image(`maps/${file}.webp`), file).toBe(true);
  });
});

describe('catalogue du launcher', () => {
  it('annonce la version publiée, avec son archive précise et son empreinte', async () => {
    const body = await GET().json();
    const cavale = body.jeux.find((j: { slug: string }) => j.slug === 'cavale');
    expect(cavale.windows).toEqual({
      version: release.version,
      zip: `https://github.com/thoomaslef/cavale/releases/download/v${release.version}/Cavale-windows.zip`,
      exe: 'Cavale.exe',
      taille_mo: release.taille_mo,
      sha256: release.sha256_zip,
    });
    expect(cavale.nouveautes[0]).toEqual(CAVALE.notes[0]);
    expect(body.jeux.find((j: { slug: string }) => j.slug === 'kubb-kings').web).toMatch(/^https:/);
  });
});
