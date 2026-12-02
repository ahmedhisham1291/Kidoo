// Writes ready-to-package Samsung (Tizen) and LG (webOS) TV apps into dist/. Both open the
// Fanoos website, so every website release reaches TVs without a store update.
// Package and sign them with each vendor's tools (see README.md).
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fill, placeholders } from './fill.mjs';

const config = JSON.parse(readFileSync('tv.config.json', 'utf8'));
const values = placeholders(config);

for (const platform of ['tizen', 'webos']) {
  const out = join('dist', platform);
  mkdirSync(out, { recursive: true });
  for (const file of readdirSync(platform)) {
    const from = join(platform, file);
    if (file.endsWith('.png')) copyFileSync(from, join(out, file));
    else writeFileSync(join(out, file), fill(readFileSync(from, 'utf8'), values));
  }
  console.log(`${platform}: ${out}`);
}
JSON.parse(readFileSync('dist/webos/appinfo.json', 'utf8'));
