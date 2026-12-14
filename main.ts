import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const root = resolve('.');
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(resolve(root, 'game'), resolve(out, 'game'), { recursive: true });
cpSync(resolve(root, 'screenshots'), resolve(out, 'screenshots'), { recursive: true });
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};
writeFileSync(resolve(out, 'dossier.json'), buildDossier(out, caps));
console.log('Wrote Ashline Protocol entry to ' + out);
