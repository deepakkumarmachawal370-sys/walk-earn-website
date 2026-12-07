# WALK EARN Website

React + Vite website for the WALK EARN Android application.

## Requirements

- Node.js 22
- npm

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The production output is generated in `dist/`.

## Cloudflare Pages settings

- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Node.js version: `22`

The `public/_redirects` file configures SPA fallback routing for direct page visits and refreshes.

## Optional app download link

Set `VITE_APP_DOWNLOAD_URL` to the official Android app distribution URL when one is available. The download button remains hidden when this value is not configured.
