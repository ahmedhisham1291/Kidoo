# Fanoos – guide for contributors and Claude

Free learning app for Arab children aged 3–9 (letters AR/EN, words, good manners) via videos and games.
One Expo + TypeScript codebase for iOS, Android, web and TV. Full plan: https://claude.ai/artifact/3iNjRHpqVeSN7toVLP32cw

## Layout

- `apps/app` – Expo app for iOS, Android, web and TV (Android TV via `react-native-tvos`; Samsung/LG use the web build; no Apple TV). Run: `pnpm --filter @fanoos/app web`; web hosting config (rewrites, security headers): `apps/app/vercel.json`, built with `pnpm build:site` (website + games under `/games`); go-live steps: `DEPLOY.md`; TV builds: `EXPO_TV=1`, Android only (`eas build -p android --profile tv-production`)
- `apps/studio` – the single admin panel (Sanity Studio) for app, web and TV: sections, lessons (Mux video uploaded once), games. Option lists come from `@fanoos/core`. Setup: `apps/studio/README.md`
- `apps/games/*` – HTML5 games, each built once into one self-contained `index.html` with a SHA-384 hash; rules and publishing: `apps/games/README.md`
- `packages/core` – domain rules, pure TS. **No React, Expo, Supabase, Sanity, Mux imports** (lint-enforced)
- `packages/data` – content from the admin panel: Sanity CDN, published-only, no token, validated by `@fanoos/schemas`. Project `wlri1jjf` (`FANOOS_SANITY`); override with `EXPO_PUBLIC_SANITY_PROJECT_ID`. Offline or empty CMS = bundled starter content
- `packages/schemas` – Zod validation for all external data (CMS sections today)
- `packages/ui` – design tokens (colours, type, spacing, touch sizes); contrast is unit-tested
- `packages/i18n` – Arabic/English strings, direction helpers; Arabic is the default
- Games in the app: downloaded, SHA-384-verified (`loadVerifiedGame`), then run in a scripts-only sandboxed iframe (web) or locked-down WebView (iOS/Android/Android TV)
- `packages/game-sdk` – the only game ↔ app protocol (`ready`, `complete`, `exit`, host `init`), Zod-validated on both sides
- `supabase/` – migrations, RLS policies, Edge Functions

Dependencies point inward only: presentation → use cases → domain.

## Commands

- `pnpm verify` – format check, lint, typecheck, tests (same as CI)
- `pnpm test` / `pnpm lint` / `pnpm typecheck` – via Turborepo, cached
- `pnpm format` – fix formatting

Expo-managed packages (expo*, react, react-native*) are excluded from Dependabot; upgrade them together with `npx expo install --fix` when moving to a new Expo SDK.
GitHub Actions are pinned to commit SHAs (tag in a comment); Dependabot bumps them after a 7-day cooldown.
Tool versions live once in the `catalog:` of `pnpm-workspace.yaml`; packages use `"catalog:"`.

## Rules

- Strict TypeScript, no `any`. Validate every external input (network, CMS, game messages) with Zod.
- New logic ships with Vitest tests next to the file (`*.test.ts`).
- Children's privacy: never collect names, birth dates, photos, location or free text from children. No ads, no third-party trackers, no secrets in client code.
- Platform differences only in `.tv.tsx` / `.web.tsx` files.
- Unfinished features behind feature flags; `main` is always releasable.

## Speed and reliability

- Budgets are enforced in CI (`apps/app/scripts/check-budgets.mjs`): first page ≤ 450 KB gzip, web video player ≤ 125 KB (loaded only when needed), each game ≤ 60 KB. Don't raise a budget without saying why in the PR.
- Heavy code loads on demand (`import()`), never on the home screen. Browsers that play HLS natively never download hls.js.
- Every video and game has a "try again" path; games retry downloads and run from a verified on-device copy (`loadGame`).

## Product rules

- Home-screen sections are data, never hard-coded: admins create, order, colour and hide them in the CMS. The app renders whatever validated list it receives (`parseSections` → `visibleSections`). There are no age groups: every child sees all content; games start easy and step up each round.
- Every user-facing string goes through `t()` from `useLanguage()` with both `ar` and `en`; CMS text uses `localized()`. Layout must work right-to-left (use `start`/`end`, not `left`/`right`).
- TV: everything pressable shows the focus ring (`focus` token) and is reachable with arrow keys; sizes multiply by `scale` from `useLanguage()`.
- Kid-friendly UI: icon on every tile, touch targets ≥ 64 px, ink text ≥ 7:1 contrast, colours only from tokens.

## Workflow

- Small single-purpose PRs from short-lived branches; conventional commit titles (`feat:`, `fix:`, `chore:`).
- Open PRs as **draft** while iterating; mark ready when CI is green. That triggers the Claude review once.
- Merge needs: `verify`, `app-build`, `security-scan`, `dependency-review`, `claude-review` green. Squash merge only.
- If `pnpm-lock.yaml` is missing on a PR, the CI `lockfile` job commits it; push again to re-run checks.

## Token-saving notes for Claude sessions

- Read this file first; do not scan the whole repo. Open only files the task touches.
- Prefer `gh pr diff`, `git diff --stat`, and targeted `grep` over reading full files.
- Keep PR descriptions short; the plan doc holds the long-form reasoning.
