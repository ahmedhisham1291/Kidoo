// Builds the game into ONE self-contained index.html (no network requests) and prints its
// SHA-384 integrity hash. Paste the hash into the game's entry in the admin panel; the apps
// refuse to run a bundle whose hash does not match.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const result = await build({
  entryPoints: ['src/main.ts'],
  bundle: true,
  format: 'iife',
  minify: true,
  target: ['es2019'],
  write: false,
  legalComments: 'none',
});
const script = result.outputFiles[0].text.replaceAll('</script', '<\\/script');
const html = readFileSync('template.html', 'utf8').replace('/*__GAME_SCRIPT__*/', () => script);
const integrity = `sha384-${createHash('sha384').update(html, 'utf8').digest('base64')}`;

mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', html);
writeFileSync(
  'dist/integrity.json',
  `${JSON.stringify({ version: pkg.version, integrity }, null, 2)}\n`,
);
console.log(
  `letter-pop ${pkg.version}: dist/index.html (${html.length} bytes)\nintegrity: ${integrity}`,
);
