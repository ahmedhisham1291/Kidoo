# Fanoos games

Each game is built **once** into a single self-contained `index.html` and runs unchanged on phones, tablets, the website and TVs.

## Rules for every game

- Build on `@fanoos/game-kit`: `startGame(play)` handles the app handshake, language and direction, TV remote keys, the voice and the stars screen; the shared page template and build live there too. A new game is `src/main.ts`, `src/logic.ts` (+ tests), `styles.css` and a two-line `build.mjs`.
- Talk to the app only through `@fanoos/game-sdk` (`ready`, `complete(correct, total)`, `exit`). The app validates every message and ignores anything else.
- No network access: the Content Security Policy in the template blocks all requests, so no tracking and no remote code.
- Language (`ar`/`en`) comes from the app's init message; support right-to-left. There are no age groups: start easy and step up each round (`stepFor`).
- Big targets (≥ 96 px), arrow-key/remote navigation, and `prefers-reduced-motion`.

## Publish a game

1. `pnpm --filter @fanoos/game-<name> build` → `dist/index.html` and `dist/integrity.json`.
2. Merge to `main`: the website deploy publishes it at `/games/<name>/<version>/index.html` (bump the version for any change; published versions never change).
3. In the admin panel, create or update the **Game**: bundle URL, version, and the `integrity` value from `integrity.json`.
4. Add a **Lesson** with format _Game_ that points to it. The apps refuse a bundle whose hash does not match.

## Games

| Game           | What children practise                                                                                         |
| -------------- | -------------------------------------------------------------------------------------------------------------- |
| `letter-pop`   | Recognising Arabic or English letters (3 letters growing to 6 over the game), 5 rounds, with a "listen" button |
| `word-match`   | Hear and read a word, tap its picture (2 pictures growing to 4), 5 rounds                                      |
| `kind-choices` | Good manners: choose the kind thing to do in everyday situations; the app says why it is kind                  |
| `letter-trace` | Trace a letter with a finger (3 letters); TV remotes get a look-and-listen round                               |

The website build (`pnpm build:site` in `apps/app`) publishes every built game at
`/games/<game>/<version>/index.html` and lists ids, URLs and hashes in `/games/index.json`; no
separate games host is needed. See `DEPLOY.md`.
