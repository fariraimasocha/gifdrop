# gifdrop

Send any GIF to WhatsApp, then turn it into an animated sticker.

**Live:** https://gifdrop.farirai.workers.dev

Paste an X post or GIPHY link (or drop a `.gif`/`.mp4`). gifdrop fetches the clip, converts X's MP4 "GIFs" into a real looping `.gif` in the browser (ffmpeg.wasm), and opens the phone's share sheet so it lands in WhatsApp as a GIF. In WhatsApp, press and hold the GIF → **Copy** → paste → **Send** and it goes as an animated sticker.

## Stack

TanStack Start · Cloudflare Workers · Tailwind v4 + shadcn/ui · zustand · react-hook-form + zod · react-hot-toast · ffmpeg.wasm

## How it works

- `src/routes/api/media.ts`: resolves a link to its media file and proxies it. Only allowlisted media hosts (twimg, giphy, tenor, imgur, TikTok and Instagram CDNs) are fetched; 25 MB cap; GIF/MP4 only; 20 requests/min per IP (Workers rate-limit binding). X posts are resolved via the public [fxtwitter](https://github.com/FixTweet/FxTwitter) API, TikTok via the kktiktok mirror (tikwm as a fallback: its free quota is shared across Cloudflare's IPs and is usually spent), Instagram via the eeinstagram mirror. Resolvers live in `src/lib/media.ts`.
- Free video downloaders: `/twitter-video-downloader`, `/tiktok-video-downloader` and `/instagram-video-downloader` are one component (`src/components/video-downloader.tsx`) with per-platform copy. `/api/video` looks a post up and lists its MP4 files (every quality on X, one file on TikTok and Instagram) with real file sizes; `/api/video-file` streams the chosen file as a download. X's video CDN rejects requests carrying another site's `Referer`, so files pass through the Worker; only MP4s on the allowlisted CDN hosts are ever fetched, and both endpoints share the 20/min rate limit. Logic lives in `src/lib/downloader.ts`.
- `src/lib/convert.ts`: MP4 → animated GIF in the browser. The ~30 MB ffmpeg core loads only when needed.
- `src/lib/client.ts`: Web Share API on phones, download on desktop.

## Develop

```bash
pnpm install
pnpm dev                                   # http://localhost:3000
node --experimental-strip-types src/lib/media.test.ts   # link resolver self-check
node --experimental-strip-types src/lib/downloader.test.ts  # video downloaders self-check
node --experimental-strip-types src/lib/schema.test.ts  # JSON-LD self-check
pnpm run deploy                            # build + wrangler deploy
```

## Creator referral stats

Based on FitMyCV’s creator flow:

- Public referral link: `/r/<code>` redirects to the homepage, preserving UTM tags.
- Private dashboard: `/creator/<code>.<random-token>` shows lifetime visitors and clicks, with copy-link and refresh controls.
- First-touch attribution: a 30-day, HttpOnly cookie credits the first creator. Repeat openings count as clicks only; another creator’s link does not earn another visitor within that window. Counts estimate browsers, not people. Known bots, previews, prefetches and HEAD requests are excluded.
- One SQLite-backed Cloudflare Durable Object per creator stores counters persistently. No external database is needed. Deployment applies the `creator-v1` migration.
- Stats responses are uncached and marked noindex, with no-referrer headers; third-party analytics scripts are omitted on the private page. Anyone holding the stats URL can view it.

One-time production setup:

```bash
pnpm exec wrangler secret put CREATOR_ADMIN_SECRET
pnpm run deploy
```

Choose a long random admin secret. Set the same value as `CREATOR_ADMIN_SECRET` in your shell (keep it out of source control), then create a creator:

```bash
pnpm add-creator tariro "Tariro M"
```

This prints both URLs. Repeating a code returns its existing URLs and preserves its name and counters. Only authenticated admin requests can create creators or retrieve their private URLs. For local development set the secret in `.env`, run the app, and set `CREATOR_SITE_URL=http://localhost:3000` when running the command. The local store is separate from production.

To check the referral flow against a local production build (creates test creators only in local storage):

```bash
pnpm run build
pnpm exec wrangler dev --config dist/server/wrangler.json --local --port 3012 --var CREATOR_ADMIN_SECRET:local-test-only
# In another terminal:
node scripts/test-creators.mjs
```
