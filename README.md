# kova site

The website for [Kova](https://github.com/tilenpirih/kova), a lightweight self-hosted git forge: the trailer, a
screenshot tour, the benchmark against Gitea, Forgejo and GitLab, the YouTube tour with chapters, how to run it.

Nuxt 4 + Vuetify 4 + UnoCSS, set up as Kova itself is (its theme, its CSS layers, its lint rules), prerendered to flat
files and served by nginx.

## Develop

Node 26 (`.nvmrc`), pnpm 12 through corepack.

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint         # pnpm lint:fix to fix
pnpm typecheck
pnpm generate     # the site in .output/public
node scripts/check-assets.mjs   # every image, video and link the pages name exists in .output/public
```

## Deploy

```sh
./pu.sh   # build, push to registry.ventic.tv/personal/tilen/kova, kubectl apply, roll out
```

Runs at https://kova.tilenpirih.com: `kubernetes/` holds the Deployment and Service (namespace `personal-tilen`) and an
HTTPRoute on the shared Envoy gateway, whose `*.tilenpirih.com` certificate already covers the name. The image is
tagged with the commit (`-dirty` with uncommitted changes) and `latest`, which the deployment pulls on every restart.
The registry is only reachable over the VPN.

To run the image locally: `docker build -t kova-site . && docker run -p 8080:80 kova-site`. `SITE_URL` (a build arg)
makes `og:image` absolute on another domain; it defaults to https://kova.tilenpirih.com.

## Where things come from

| Path                         | What                                                                                                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------ |
| `app/data/bench.json`        | A copy of Kova's `scripts/bench/results.json`. Copy it again after a new benchmark run.                |
| `app/data/compare.ts`        | The charts, tables and feature matrix, ported from Kova's `app/pages/compare.vue`.                     |
| `app/data/site.ts`           | The words: from Kova's README. The tour's chapters from `scripts/demo-video/.work/out/*-chapters.txt`. |
| `public/shots`               | Kova's `docs/media` screenshots.                                                                       |
| `public/forges`              | The benchmark's screenshots of git/git in each forge (`scripts/bench/.work/shots`), as WebP.           |
| `public/media/trailer*.mp4`  | The trailer (`CUT=blue`) at 1080p30: AV1 (8 MB) for browsers that play it, H.264 (10 MB) for the rest. |
| `public/media/*-poster.webp` | The trailer's frame at 20.2 s; the tour's YouTube thumbnail.                                           |
| `public/og.jpg`              | The social card, 1200×630, from the same trailer frame.                                                |

Re-encoding the trailer from a new cut (rendered at 4K: scaled down here); the poster and the social card from its frame
at 20.2 s:

```sh
ffmpeg -i kova-trailer-blue.mp4 -vf fps=30,scale=1920:1080:flags=lanczos -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 128k public/media/trailer.mp4
ffmpeg -i kova-trailer-blue.mp4 -vf fps=30,scale=1920:1080:flags=lanczos -c:v libsvtav1 -preset 5 -crf 36 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 128k public/media/trailer-av1.mp4
ffmpeg -ss 20.2 -i kova-trailer-blue.mp4 -frames:v 1 -vf scale=1920:1080:flags=lanczos -c:v libwebp -quality 82 public/media/trailer-poster.webp
ffmpeg -ss 20.2 -i kova-trailer-blue.mp4 -frames:v 1 -vf scale=1200:675:flags=lanczos,crop=1200:630 -q:v 3 public/og.jpg
```

## Why it's fast

- Prerendered HTML; `@nuxt/image` writes every screenshot size at generate time (each `sizes` entry needs a
  breakpoint prefix, `xs:100vw`, or it asks for a 1×1 image; the asset check catches it).
- The trailer is a responsive poster image until someone presses play; the YouTube tour is a picture until then too.
- One stylesheet (`cssCodeSplit: false`), no inlined styles, CSS layers declared first in `<head>` (as Kova and the
  portfolio do).
- The header is a plain `<header>` (no v-app-bar and its layout system). The phone menu is vuetify0's Popover, the
  native popover anchored by CSS with a CSS transition (v-menu and v-list were 26 KB gz); the FAQ is
  v-expansion-panels (3.5 KB). The comparison slider is a range input.
- Inter is one variable font file; nothing on the page is italic, so the italic file is never fetched.
