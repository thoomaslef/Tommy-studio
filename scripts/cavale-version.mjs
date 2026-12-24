/** Écrit public/jeux/cavale/version.json, lu par le jeu (mise à jour), par le launcher (catalogue) et par la page de Cavale.
 *  node scripts/cavale-version.mjs <version> <taille du zip en Mo> <sha256 Cavale-windows-godot.zip> <sha256 Cavale-windows.zip> <notes.json>
 *  Les notes viennent du dépôt du jeu : python3 tools/notes_json.py notes.json */
import { readFileSync, writeFileSync } from 'node:fs';

const [version, size, sha256, sha256Zip, notesFile] = process.argv.slice(2);
const sha = /^[0-9a-f]{64}$/;
if (!/^\d+(\.\d+){1,3}$/.test(version ?? '') || !(Number(size) > 0) || !sha.test(sha256 ?? '') || !sha.test(sha256Zip ?? '') || !notesFile) {
  console.error('Usage : node scripts/cavale-version.mjs <version> <taille Mo> <sha256 zip godot> <sha256 zip> <notes.json>');
  process.exit(1);
}
const notes = JSON.parse(readFileSync(notesFile, 'utf8'));
if (notes[0]?.version !== version) {
  console.error(`Les notes commencent à la version ${notes[0]?.version}, pas ${version}.`);
  process.exit(1);
}
const release = {
  version,
  moteur: '4.7.1',
  sha256,
  url: 'https://www.tommy-studio.pro/jeux/cavale#telecharger',
  taille_mo: Number(size),
  sha256_zip: sha256Zip,
  notes,
};
writeFileSync(new URL('../public/jeux/cavale/version.json', import.meta.url), JSON.stringify(release, null, 1) + '\n');
console.log(`version.json : ${version}, ${size} Mo, notes de ${notes.map((n) => n.version).join(', ')}`);
