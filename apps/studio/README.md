# Fanoos Admin (Sanity Studio)

The one admin panel for the mobile app, website and TV app. Everything published here appears on all of them.

| What admins manage                                                              | Where it shows              |
| ------------------------------------------------------------------------------- | --------------------------- |
| **Home sections**: title (AR/EN), type, colour, age groups, position, show/hide | Home screen on every device |
| **Lessons**: a video or a game inside a section                                 | Section screens             |
| **Games**: HTML5 game bundles, built once                                       | Played on phone, web and TV |

Videos are uploaded **once** in a lesson (Mux plugin). Mux then streams the right quality to every device.

## One-time setup (account owner)

1. Create a free project at sanity.io/manage and note its **Project ID**. Keep the `production` dataset **private**.
2. Copy `.env.example` to `.env` and fill in `SANITY_STUDIO_PROJECT_ID`.
3. Run `pnpm --filter @fanoos/studio dev` and open http://localhost:3333.
4. In the Studio, open a lesson video field and enter the **Mux access token** (from dashboard.mux.com, scopes: Mux Video + signing keys). It is stored as a private document, never in code.
5. Publish online with `pnpm --filter @fanoos/studio deploy` (address: `fanoos-admin.sanity.studio`).

## Security

- Invite admins by email in sanity.io/manage; require **SSO or MFA** for every member.
- Use roles: _Editor_ for content creators, _Administrator_ for the owner only.
- The apps read only published content through the read-only CDN API; the Studio never ships with any secret.
