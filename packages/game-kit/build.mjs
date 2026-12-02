// Builds a game into ONE self-contained index.html (no network requests) and prints its SHA-384
// integrity hash. Paste the hash into the game's entry in the admin panel; the apps refuse to run
// a bundle whose hash does not match. Every game calls this from its own build.mjs.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'esbuild';

const TEMPLATE = new URL('./template.html', import.meta.url);

export async function buildGame(gameDir) {
  const pkg = JSON.parse(readFileSync(join(gameDir, 'package.json'), 'utf8'));
  const result = await build({
    entryPoints: [join(gameDir, 'src/main.ts')],
    bundle: true,
    format: 'iife',
    minify: true,
    target: ['es2019'],
    write: false,
    legalComments: 'none',
  });
  const script = result.outputFiles[0].text.replaceAll('</script', '<\\/script');
  const stylesPath = join(gameDir, 'styles.css');
  const styles = existsSync(stylesPath)
    ? readFileSync(stylesPath, 'utf8').replaceAll('</style', '<\\/style')
    : '';
  const title = String(pkg.title ?? pkg.name).replace(/[<>&"]/g, '');
  const html = readFileSync(TEMPLATE, 'utf8')
    .replace('__GAME_TITLE__', () => title)
    .replace('/*__GAME_STYLES__*/', () => styles)
    .replace('/*__GAME_SCRIPT__*/', () => script);
  const integrity = `sha384-${createHash('sha384').update(html, 'utf8').digest('base64')}`;

  mkdirSync(join(gameDir, 'dist'), { recursive: true });
  writeFileSync(join(gameDir, 'dist/index.html'), html);
  writeFileSync(
    join(gameDir, 'dist/integrity.json'),
    `${JSON.stringify({ version: pkg.version, integrity }, null, 2)}\n`,
  );
  console.log(
    `${pkg.name} ${pkg.version}: dist/index.html (${html.length} bytes)\nintegrity: ${integrity}`,
  );
}
