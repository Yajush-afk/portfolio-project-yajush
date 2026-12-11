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

Astro reads the public X profile during the build and uses the saved count if the
profile is unavailable or does not display an exact count. Hovering over or focusing
the X button shows the count. Visitors' browsers make no request to X for the count.

From `frontend/`, run `npm run update:x-followers` to refresh the fallback snapshot
for free. The optional `npm run update:x-followers -- --api` uses `X_BEARER_TOKEN`
and can incur X API usage charges. Both commands save only the count and check time.
