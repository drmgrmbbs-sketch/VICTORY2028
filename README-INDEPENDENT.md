# VICTORY 2028 — independent hosting edition

Prepared from the current Site source on 8 November 2026 (India time), commit 4fc061ce8572e7f65c71d0f223128f39c96526fc.

This version runs on your own Cloudflare account. It does not require ChatGPT Plus, ChatGPT hosting, ChatGPT sign-in, or an OpenAI API key. Cloudflare hosting, storage, login and any applicable charges are managed separately in your account. A domain purchase is optional when using a workers.dev address. No resources have been created and nothing has been published yet.

## Your next steps

1. Create or sign in to your Cloudflare account: https://dash.cloudflare.com/sign-up
2. On the original VICTORY 2028 Site, open Settings → Backup & Sync / Imports & backup. Use Sync now, then JSON backup. Save copies from any device with unsynced changes. Download uploaded answer scans separately. Keep the original site and exports until the new site is verified.
3. A helper/developer can use the deployment steps below. You do not need to learn programming to use the finished site. Do not paste passwords or API tokens into chat.

## What has changed

- The production app is a standalone Cloudflare Worker serving the existing Studio interface and APIs. React/Sites deployment tooling is no longer needed; the original root page only redirected to Studio.
- Existing public assets, script evaluation order, extra production modules, CSS, study tools and API behavior are retained. The new build concatenates classic scripts without minification; this changes bundle size rather than interface content.
- Cloudflare Access replaces ChatGPT sign-in. The Worker verifies RS256 signatures, issuer, audience, expiration, token type, subject and the configured owner email. All assets and APIs are behind the same guard, with no development login bypass.
- The verified Access subject becomes the new study-data owner. Client-supplied identity headers are stripped. Old account identity and file ownership keys are not copied.
- A historical reset routine that would clear progress on older JSON imports has been retired on both browser and server.
- Studio privacy text refers to the independent account. Existing browser-local storage and offline behavior remain: use a private device and optional local PIN; signing out is not a remote wipe of already downloaded records.
- Source metadata in independent/original-package.json records the original dependencies for reference only. The active package.json requires only Wrangler for deployment.

## Local development with Cloudflare-hosted data

The default `npm run dev` command builds the site and runs the Worker locally with remote D1 and R2 bindings. The browser URL is normally `http://localhost:8787`. Your Worker code is local; D1 and R2 operations use the Cloudflare resources named in `wrangler.jsonc`. This requires `npx wrangler login` and valid resource IDs/names.

Before starting, create/configure the D1 database and R2 bucket using the deployment setup below, and replace the D1 placeholder ID in `wrangler.jsonc`. Set up the Access production values as described below before deploying. Local development does not need the Access team/AUD values because `npm run dev` supplies a local-only authentication flag.

Local authentication uses a separate synthetic owner ID (`local-development-owner` by default). This keeps `/api/sync` study records and answer-file objects in a separate user namespace rather than impersonating the production Access identity. Study sync and answer uploads therefore write to the remote D1/R2 resources under that local-development identity. The shared `/api/daily-journal` and `/api/map-governments` write endpoints are blocked during local development; their GET endpoints can read the remote shared data. Do not change this protection casually.

**Important:** Remote binding writes are real Cloudflare writes and may incur normal charges. The local owner namespace is separate, but the underlying D1 database and R2 bucket are still shared infrastructure. Do not run migrations from local development. Never use `npm run db:migrate` while testing. Keep backups and use a dedicated development database/bucket if you need to test destructive schema or storage changes.

Commands:

```sh
npm ci
npx wrangler login
npm run dev
```

Use `npm run dev:local` only when you intentionally want local simulated bindings instead of Cloudflare-hosted data. Stop the server with `Ctrl+C`.

## Deployment steps

Requires Node 22+ and access to the owner's Cloudflare account. Commands run inside the extracted project folder.

```sh
npm ci
npx wrangler login
npx wrangler d1 create victory-2028-db
npx wrangler r2 bucket create victory-2028-files
```

Edit wrangler.jsonc: put the returned new database ID into d1_databases[0].database_id. If resource names differ, update them here too. Never use the old ChatGPT Site's storage identifiers. Enable R2 in your Cloudflare account if prompted; review any billing terms before accepting them.

Set up a self-hosted Cloudflare Access application for the eventual Worker hostname, covering the entire hostname (not just /studio). Enable an email one-time PIN or another provider you control. Configure an Allow policy for your exact email only, with no Everyone or Bypass policy. Configure the workers.dev route's Access protection as applicable. Protect preview URLs too, or disable them. The app also rejects unauthenticated origin requests if the perimeter is accidentally omitted.

Fill the following in wrangler.jsonc:

- ACCESS_TEAM_DOMAIN: your team hostname, such as your-team.cloudflareaccess.com, without https://.
- ACCESS_AUD: the application's exact audience tag.
- OWNER_EMAIL: the same exact email allowed in the Access policy.

A Worker name/hostname reservation may be needed before the Access app can be finalized. If an initial Worker deployment is required, deploy the default closed configuration using `npm run build` then `npx wrangler deploy`; it returns 503 to all visitors until login configuration is complete. Do not bypass or remove the authentication guard.

```sh
npm run db:migrate
npm test
npm run check
npm run deploy
```

The included SQL migrations create study_documents and daily_journal. The original map API creates its shared map table when first used. Retain assets.run_worker_first=true so static files cannot bypass the Worker. No ChatGPT project manifest is required. Future updates use the same deployment command in your account.

## Restore and verify

The package contains NO current private study-record export, live journal database dump or uploaded scans. These must be obtained separately. The prior 30 October backup is older than the study document observed on 7 November; do not silently substitute it.

Open the new URL, sign in with the allowed email and restore the fresh JSON through the Studio restore/import control. This creates records under your new independent identity. Sync, reload, compare counts and important records, and verify from a second device. Re-upload downloaded scans through the answer lab and attach them to the correct answers; old file IDs do not transfer automatically. Browser-local bookmarks, PINs and biometric enrollments may need setting up again on the new origin. Journal entries contained in the JSON travel with that export; journal entries stored only in the old server database are not included. The new journal API can generate its own feed, but this is not a verified archival transfer.

Any ChatGPT automation schedules need a separate migration. No unattended schedules were created by this preparation. Existing external dictionary, history and other source services remain external dependencies; their availability has not been tested here.

Only after login, restore, sync, attachments and mobile use work on the new URL should you cancel Plus or retire the original Site. The original has not been edited or redeployed by this work.

## Verification performed

- Independent asset build succeeded: 82 scripts and 43 styles, with production module order retained.
- Nine automated tests passed: signed owner identity, invalid tokens/claims, fail-closed login, identity spoofing rejection, assets/API access denial, cross-origin write rejection, independent sync ownership, routing, and preservation of old imported progress.
- Classic browser-script bundle parsed successfully.
- Wrangler production packaging dry-run succeeded (approximately 2.7 MiB Worker before compression). An existing duplicate vocabulary key warning was reported; the later existing definition is retained.
- No real Cloudflare deployment, browser/mobile interaction check, live storage restore, Access email delivery or cross-device sync has been performed. These remain required before calling migration complete.

## Official references

https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/
https://developers.cloudflare.com/workers/configuration/cloudflare-access/
https://developers.cloudflare.com/workers/static-assets/routing/worker-script/
