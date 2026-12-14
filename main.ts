import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(destination, { recursive: true });
cpSync(resolve(root, 'game'), resolve(destination, 'game'), { recursive: true, force: true });
cpSync(resolve(root, 'screenshots'), resolve(destination, 'screenshots'), { recursive: true, force: true });
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};
writeFileSync(resolve(destination, 'dossier.json'), buildDossier(destination, caps));
console.log('Wrote Ashline Protocol entry to ' + destination);
