import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { GAMES, gameBySlug } from '@/lib/games';

describe('fiches des jeux', () => {
  it('ont un identifiant unique, utilisable dans une adresse', () => {
    const slugs = GAMES.map((g) => g.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9-]+$/);
  });

  it('pointent vers des images présentes dans public/', () => {
    for (const g of GAMES) {
      for (const src of [g.cover.src, g.icon, ...(g.page?.shots ?? []).map((s) => s.src)]) {
        expect(existsSync(join(process.cwd(), 'public', src)), `${g.slug} : ${src}`).toBe(true);
      }
    }
  });

  it('ont un lien pour jouer et une présentation', () => {
    for (const g of GAMES) {
      expect(g.play.href).toMatch(/^(https:\/\/|\/jeux\/)/);
      expect(g.about.length).toBeGreaterThan(0);
      if (g.page) expect(g.page.features.length).toBeGreaterThan(2);
      expect(gameBySlug(g.slug)).toBe(g);
    }
  });
});

describe('catalogue du launcher', () => {
  it('chaque jeu a une version Windows ou une adresse web', () => {
    for (const g of GAMES) {
      expect(Boolean(g.windows) || Boolean(g.web), g.slug).toBe(true);
      if (g.windows) {
        expect(g.windows.zip).toMatch(/^https:\/\//);
        expect(g.windows.exe).toMatch(/^[^./][^:]*\.exe$/);
      }
    }
  });
});
