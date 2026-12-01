# Listening to music

The listen path. It lists tracks, opens one by its slug, and keeps a playing flag.

Part of [Little Works](https://little-works.com). This repository is a small sample of that product. It is not the production service.

## Run the sample

Node.js 22 or newer. From this directory:

```
npm run demo
```

No install. The demo uses two made-up track titles.

You should see both titles, Porch song opened, playing true, then playing false, then `missing` for an unknown slug.

## Files

- `src/player.ts` — list, open, play, and stop.
- `src/demo.ts` — runs that pass.
