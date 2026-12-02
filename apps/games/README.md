# Fanoos games

Each game is built **once** into a single self-contained `index.html` and runs unchanged on phones, tablets, the website and TVs.

## Rules for every game

- Talk to the app only through `@fanoos/game-sdk` (`ready`, `complete(correct, total)`, `exit`). The app validates every message and ignores anything else.
- No network access: the Content Security Policy in the template blocks all requests, so no tracking and no remote code.
- Language (`ar`/`en`) and age group come from the app's init message; support right-to-left.
- Big targets (≥ 96 px), arrow-key/remote navigation, and `prefers-reduced-motion`.

## Publish a game

1. `pnpm --filter @fanoos/game-<name> build` → `dist/index.html` and `dist/integrity.json`.
2. Upload `dist/index.html` to the games CDN at `/<name>/<version>/index.html` (never overwrite a published version).
3. In the admin panel, create or update the **Game**: bundle URL, version, and the `integrity` value from `integrity.json`.
4. Add a **Lesson** with format _Game_ that points to it. The apps refuse a bundle whose hash does not match.

## Games

| Game         | What children practise                                                                             |
| ------------ | -------------------------------------------------------------------------------------------------- |
| `letter-pop` | Recognising Arabic or English letters (3, 4 or 6 choices by age), 5 rounds, with a "listen" button |
