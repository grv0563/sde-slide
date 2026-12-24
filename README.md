# SdE Architecture Deck (Slidev + Cloudflare Workers Static Assets)

## Local Development
```bash
npm install
npm run dev
```

## Build & Export
```bash
npm run build      # Generates static SPA in ./dist
npm run export     # Exports PDF via playwright-chromium
```

## Deploy to Cloudflare Workers Static Assets
```bash
npm run preview    # Local Wrangler preview
npx wrangler login
npx wrangler deploy
```
