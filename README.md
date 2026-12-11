# Yajush Srivastava’s portfolio

The site is a static Astro project in `frontend/`. Node.js is needed to build the site. The published site consists of files that any static host can serve.

## Local development

Use Node.js 24 LTS (or a supported version that meets the minimum in `frontend/package.json`).

```sh
cd frontend
npm ci
npm run dev
```

## Production build

```sh
cd frontend
npm run build
npm run preview
```

A static host should build from `frontend/` and publish `dist/` from that directory.

## GitHub activity

The hero calendar reads the public GitHub profile at build time and needs no API token.
It uses the checked-in snapshot if GitHub is unavailable or changes the calendar markup.
The visible date range reflects the data served. Refresh the fallback snapshot from
`frontend/` with `npm run update:github-activity`.

## X follower count

With the `X_BEARER_TOKEN` environment variable set, run `npm run update:x-followers`
from `frontend/` to refresh the public follower count. The command saves only the
count and check time. Hovering over or focusing the X button shows the last saved
count. The website and normal builds do not call the X API.
