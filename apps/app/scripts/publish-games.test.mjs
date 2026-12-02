import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { publishGames, sha384 } from './publish-games.mjs';

function fakeGame(gamesDir, name, version, html, integrity = sha384(html)) {
  const root = join(gamesDir, name);
  mkdirSync(join(root, 'dist'), { recursive: true });
  writeFileSync(
    join(root, 'package.json'),
    JSON.stringify({ name: `@x/${name}`, title: 'T', version }),
  );
  writeFileSync(join(root, 'dist/index.html'), html);
  writeFileSync(join(root, 'dist/integrity.json'), JSON.stringify({ version, integrity }));
}

describe('publishGames', () => {
  it('copies each game to games/<id>/<version>/ and lists it with its hash', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'games-'));
    const gamesDir = join(tmp, 'games');
    const outDir = join(tmp, 'dist');
    fakeGame(gamesDir, 'b-game', '1.0.0', '<p>b</p>');
    fakeGame(gamesDir, 'a-game', '2.1.0', '<p>a</p>');
    const games = publishGames({ gamesDir, outDir, siteUrl: 'https://tamrakids.com/' });
    expect(games.map((g) => g.id)).toEqual(['a-game', 'b-game']);
    expect(games[0]).toMatchObject({
      version: '2.1.0',
      url: 'https://tamrakids.com/games/a-game/2.1.0/index.html',
      integrity: sha384('<p>a</p>'),
    });
    expect(readFileSync(join(outDir, 'games/a-game/2.1.0/index.html'), 'utf8')).toBe('<p>a</p>');
    expect(JSON.parse(readFileSync(join(outDir, 'games/index.json'), 'utf8'))).toHaveLength(2);
  });

  it('refuses a bundle that changed after its build', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'games-'));
    const gamesDir = join(tmp, 'games');
    fakeGame(gamesDir, 'x', '1.0.0', '<p>changed</p>', sha384('<p>original</p>'));
    expect(() =>
      publishGames({ gamesDir, outDir: join(tmp, 'dist'), siteUrl: 'https://tamrakids.com/' }),
    ).toThrow(/does not match/);
  });
});
