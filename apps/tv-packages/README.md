# Samsung and LG TV apps

Samsung (Tizen) and LG (webOS) TVs run the Fanoos **website**. These folders are thin "hosted app"
shells that open it full screen, so each website release reaches TVs at once (no store update).
The website already handles TV remotes: arrow keys move focus, Enter selects, Back is key 10009
(Samsung) or 461 (LG), and everything is sized up on big screens.

Settings live in `tv.config.json` (address, version, app id). `pnpm --filter @fanoos/tv-packages build`
writes ready-to-package folders to `dist/tizen` and `dist/webos`.

## LG webOS

1. Install the CLI: `npm install -g @webos-tools/cli`.
2. `ares-package dist/webos` → `app.fanoos_1.0.0_all.ipk`.
3. Test on a TV in Developer Mode (`ares-setup-device`, `ares-install`), then submit in the
   LG Seller Lounge (seller.lgappstv.com). Hosted web apps are accepted.

## Samsung Tizen

1. Install Tizen Studio with the TV extension and create a **Samsung** certificate (Certificate Manager).
2. `tizen package -t wgt -s <certificate-profile> -- dist/tizen` → `Fanoos.wgt`.
3. Test on a TV in Developer Mode, then submit in Samsung Apps TV Seller Office.
4. **Samsung accepts hosted apps only by exception:** ask your Samsung content manager first. If they
   require a packaged app, we bundle the website build into the `.wgt` instead (a later step).
