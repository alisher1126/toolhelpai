# ToolHelp starter

A responsive static frontend served by a Cloudflare Worker. The starter includes a dark futuristic landing page, searchable/filterable tool cards, and preview modals.

## Deploy

This repository is configured for the command:

```bash
npx wrangler deploy
```

`wrangler.jsonc` points Wrangler to `src/index.js` and serves static assets from `public/`.

## Current scope

This is the **frontend starter**, not a complete AI SaaS yet. Login, database, billing, AI provider connections, persistent projects, and the visual no-code site editor are not implemented. The modal explicitly identifies itself as a preview so visitors are not misled.

The `/api/health` endpoint returns a simple health response. Keep all future AI provider keys on the server as Cloudflare secrets; never place secret keys in browser JavaScript or commit them to GitHub.
