// Publishes every built game with the website: dist/games/<game>/<version>/index.html plus a
// dist/games/index.json list of { id, title, version, url, integrity } for the admin panel.
// Each file is re-hashed here, so a bundle that changed after its build is never published.
// Versions are immutable: never change a game without bumping its package.json version.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export function sha384(html) {
  return `sha384-${createHash('sha384').update(html, 'utf8').digest('base64')}`;
}

export function publishGames({ gamesDir, outDir, siteUrl }) {
  const games = [];
  for (const dir of readdirSync(gamesDir, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const root = join(gamesDir, dir.name);
    if (!existsSync(join(root, 'package.json'))) continue;
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
    const htmlPath = join(root, 'dist/index.html');
    if (!existsSync(htmlPath))
      throw new Error(`${dir.name}: not built (run the games build first)`);
    const html = readFileSync(htmlPath, 'utf8');
    const built = JSON.parse(readFileSync(join(root, 'dist/integrity.json'), 'utf8'));
    const integrity = sha384(html);
    if (built.integrity !== integrity || built.version !== pkg.version) {
      throw new Error(
        `${dir.name}: dist/index.html does not match dist/integrity.json; rebuild it`,
      );
    }
    if (!/^\d+\.\d+\.\d+$/.test(pkg.version)) throw new Error(`${dir.name}: bad version`);
    const path = `games/${dir.name}/${pkg.version}/index.html`;
    mkdirSync(join(outDir, 'games', dir.name, pkg.version), { recursive: true });
    writeFileSync(join(outDir, path), html);
    games.push({
      id: dir.name,
      title: pkg.title ?? dir.name,
      version: pkg.version,
      url: new URL(path, siteUrl).href,
      integrity,
    });
  }
  games.sort((a, b) => a.id.localeCompare(b.id));
  writeFileSync(join(outDir, 'games/index.json'), `${JSON.stringify(games, null, 2)}\n`);
  return games;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const siteUrl = process.env.TAMRA_SITE_URL ?? 'https://tamrakids.com/';
  const games = publishGames({
    gamesDir: new URL('../../games', import.meta.url).pathname,
    outDir: new URL('../dist', import.meta.url).pathname,
    siteUrl,
  });
  for (const g of games) console.log(`${g.id} ${g.version}\n  ${g.url}\n  ${g.integrity}`);
}
