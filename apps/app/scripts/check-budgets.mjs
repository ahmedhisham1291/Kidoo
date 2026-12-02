// Speed budgets, checked in CI after `pnpm build:site`. A change that makes the first page,
// the video player or a game heavier than these limits fails the build until it is slimmed
// down (or the budget is raised on purpose, with a reason in the pull request).
import { gzipSync } from 'node:zlib';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const KB = 1024;
/** gzip bytes. The first page = framework entry + shared code + root layout + home route. */
export const BUDGETS = {
  firstPage: 450 * KB,
  videoPlayer: 125 * KB,
  game: 60 * KB, // raw bytes of each self-contained game file
};

const gz = (file) => gzipSync(readFileSync(file), { level: 9 }).length;

export function measure(dist) {
  const jsDir = join(dist, '_expo/static/js/web');
  const files = readdirSync(jsDir).filter((f) => f.endsWith('.js'));
  const pick = (prefix) => files.filter((f) => f.startsWith(prefix)).map((f) => join(jsDir, f));
  const firstPage = [
    ...pick('entry-'),
    ...pick('__common-'),
    ...pick('_layout-'),
    ...pick('index-'),
  ]
    .map(gz)
    .reduce((a, b) => a + b, 0);
  const videoPlayer = pick('hls')
    .map(gz)
    .reduce((a, b) => a + b, 0);
  const games = [];
  const gamesDir = join(dist, 'games');
  for (const id of readdirSync(gamesDir)) {
    const dir = join(gamesDir, id);
    if (!statSync(dir).isDirectory()) continue;
    for (const version of readdirSync(dir)) {
      games.push({ id, size: statSync(join(dir, version, 'index.html')).size });
    }
  }
  return { firstPage, videoPlayer, games };
}

export function overBudget(m) {
  const problems = [];
  if (m.firstPage > BUDGETS.firstPage)
    problems.push(`first page ${m.firstPage} > ${BUDGETS.firstPage}`);
  if (m.videoPlayer > BUDGETS.videoPlayer)
    problems.push(`video player ${m.videoPlayer} > ${BUDGETS.videoPlayer}`);
  for (const g of m.games)
    if (g.size > BUDGETS.game) problems.push(`game ${g.id} ${g.size} > ${BUDGETS.game}`);
  return problems;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const m = measure(new URL('../dist', import.meta.url).pathname);
  const kb = (n) => `${(n / KB).toFixed(0)} KB`;
  console.log(`first page ${kb(m.firstPage)} / ${kb(BUDGETS.firstPage)} (gzip)`);
  console.log(
    `video player ${kb(m.videoPlayer)} / ${kb(BUDGETS.videoPlayer)} (gzip, only when needed)`,
  );
  for (const g of m.games) console.log(`game ${g.id} ${kb(g.size)} / ${kb(BUDGETS.game)}`);
  const problems = overBudget(m);
  if (problems.length > 0) {
    console.error(`Over budget:\n  ${problems.join('\n  ')}`);
    process.exit(1);
  }
}
