# Deployment Guide

## Overview

This application is a fully static site built with Vite. It can be deployed to any static hosting provider. This guide covers deployment to **Cloudflare Pages** (recommended) and other platforms.

## Prerequisites

- Node.js 18+
- npm 9+
- A Cloudflare account (for Cloudflare Pages)

## Build

```bash
npm install
npm run build
```

The production build is output to the `/dist` directory. It includes:
- Minified HTML, CSS, and JavaScript
- Code-split chunks for D3 and TopoJSON
- The poverty data JSON file
- No server-side code or environment variables required

## Cloudflare Pages

### Method 1: Git Integration (Recommended)

1. Push this repository to GitHub or GitLab
2. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/)
3. Go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
4. Select your repository
5. Configure the build:

| Setting | Value |
|---------|-------|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |
| Node.js version | `18` |

6. Click **Save and Deploy**

Cloudflare will automatically rebuild and deploy on every push to `main`.

### Method 2: Direct Upload (Wrangler CLI)

```bash
# Install wrangler if not already installed
npm install -g wrangler

# Authenticate with Cloudflare
wrangler login

# Build the project
npm run build

# Deploy
npx wrangler pages deploy dist --project-name=global-poverty-map
```

### Custom Domain

After deploying, you can add a custom domain:

1. Go to your Pages project in the Cloudflare Dashboard
2. Click **Custom domains** → **Set up a custom domain**
3. Enter your domain and follow the DNS instructions

## Other Platforms

### Vercel

```bash
npm install -g vercel
vercel --prod
```

Configure in `vercel.json` if needed:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

Or connect via Git with these build settings:
- Build command: `npm run build`
- Publish directory: `dist`

### GitHub Pages

Add to `vite.config.js`:
```js
base: '/global-poverty-map-2000-2025/'
```

Then deploy via GitHub Actions or `gh-pages` package.

## Environment Variables

**None required.** This application is entirely static and self-contained. All data is bundled at build time.

## Performance Notes

- The production build is approximately ~300 KB gzipped (including D3 and map data)
- TopoJSON world geometry uses 110m resolution (good balance of detail vs. file size)
- Poverty data JSON is ~50 KB (minified, no whitespace)
- D3 and TopoJSON are code-split into separate chunks for optimal caching

## Troubleshooting

### Build fails with Node.js version error
Ensure you're using Node.js 18+. On Cloudflare Pages, set the `NODE_VERSION` environment variable to `18`.

### Map doesn't load
Check browser console for CORS errors. The world topology is loaded from `cdn.jsdelivr.net` at runtime, which should be available globally.

### Data appears stale
Run `npm run data:fetch` to refresh from the World Bank API, then rebuild and redeploy.
