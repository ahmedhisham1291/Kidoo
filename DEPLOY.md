# Going live

One website build serves the website, the Samsung/LG TV apps and every game. Phone and Android TV
apps are built with EAS. Content (sections, lessons, videos) comes from the admin panel, so it never
needs a release.

## 1. Website and games (Vercel)

1. Sign up at vercel.com with GitHub and choose the **Pro** plan (Hobby is for non-commercial
   personal use only). Then **Add New → Project → import `Kidoo`**.
2. **Root Directory:** `apps/app`. Framework preset: **Other**. Leave build settings empty:
   `apps/app/vercel.json` sets them (`pnpm build:site`, output `dist`). Node.js version: **24**.
3. Deploy. Every merge to `main` redeploys; every pull request gets a preview link.
4. **Domain:** Project → Settings → Domains → add `tamrakids.com` (and `www.tamrakids.com`).
5. **Sanity:** sanity.io/manage → API → CORS origins → add `https://tamrakids.com` (credentials **off**).
6. If the address is not `https://tamrakids.com/`, set the project environment variable
   `TAMRA_SITE_URL` (used for the game links) and update `apps/tv-packages/tv.config.json`.

Games are published with the site at `/games/<game>/<version>/index.html`; the list with each
game's hash is at `/games/index.json`. To add a game lesson in the admin panel:

1. **Games → New:** key = the game id, bundle URL, version and integrity from `/games/index.json`.
2. **Lessons → New:** format _Game_, pick the section and the game, publish.

Changing a game means bumping its `version` in `apps/games/<game>/package.json`; published versions
never change, so a lesson always gets exactly the file whose hash it was given.

## 2. Phones and Android TV (EAS)

1. Create an account at expo.dev, then in `apps/app`: `npx eas-cli login` and `npx eas-cli init`
   (adds the project id to `app.json`; commit it).
2. Builds: `npx eas-cli build -p android --profile production`, `-p ios --profile production`, and
   `-p android --profile tv-production` for Android TV.
3. Store uploads: `npx eas-cli submit -p android --profile production` (Google Play internal track,
   draft) and `-p ios` (App Store Connect / TestFlight).

## 3. Store listings (both stores)

- Category **Education**, made for children (Apple: _Kids_ category, ages 5 and under / 6–8 / 9–11;
  Google: _Designed for Families_, Teacher Approved is optional).
- Privacy policy URL: `https://tamrakids.com/privacy`. Terms: `https://tamrakids.com/terms`.
- Data collection: **none** (Apple privacy label "Data Not Collected"; Google Data safety: no data
  collected or shared). Settings stay on the device; there are no ads, analytics or trackers.
- Parental gate: settings and links are behind the adult check (Apple guideline 1.3).
- Screenshots: phone, tablet and TV (1920×1080), in Arabic and English.

## 4. Samsung and LG TVs

See `apps/tv-packages/README.md` (they open the website, so step 1 must be live first).
