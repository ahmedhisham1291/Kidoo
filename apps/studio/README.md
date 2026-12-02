# Tamra Admin (Sanity Studio)

The one admin panel for the mobile app, website and TV app. Everything published here appears on all of them.

| What admins manage                                                              | Where it shows              |
| ------------------------------------------------------------------------------- | --------------------------- |
| **Home sections**: title (AR/EN), type, colour, age groups, position, show/hide | Home screen on every device |
| **Lessons**: a video or a game inside a section                                 | Section screens             |
| **Games**: HTML5 game bundles, built once                                       | Played on phone, web and TV |

Videos are uploaded **once** in a lesson (Mux plugin). Mux then streams the right quality to every device.

## One-time setup (account owner, on your Mac)

The project is already connected: **wlri1jjf**, dataset `production`.

1. In sanity.io/manage → project → **Datasets**: keep `production` **Public** (the default). Public
   datasets only ever serve _published_ documents; drafts need a token and never reach the apps.
2. In **API → CORS origins** add `http://localhost:8081` (local web) and later the website address
   (for example `https://tamrakids.com`). Leave "Allow credentials" **off**.
3. `npx sanity login`, then add the starter home sections once:
   `pnpm --filter @tamra/studio seed` (skips anything that already exists).
4. Publish the admin panel: `pnpm --filter @tamra/studio deploy` → `https://fanoos-admin.sanity.studio`.
5. In the admin panel, open a lesson's video field and enter the **Mux access token** (dashboard.mux.com →
   Settings → Access Tokens, Mux Video read + write). It is stored as a private document, never in code.

## Security

- Invite admins by email in sanity.io/manage; require **SSO or MFA** for every member.
- Use roles: _Editor_ for content creators, _Administrator_ for the owner only.
- The apps read only published content through the read-only CDN API; the Studio never ships with any secret.
