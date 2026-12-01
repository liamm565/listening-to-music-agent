# Listening to music

Tracks have a slug. You open one, set playing, then stop. That's the whole player here.

## Six nodes

The chat does not try to do everything. Every line is sent toward one of six jobs: explore real solutions, book a service, source materials, find something to cook, learn a skill, or listen to music. A supervisor watches the thread and keeps the reply on one of those. "haircut" goes to book a service. This repo is listen to music.

[Little Works](https://little-works.com).

Node 22+, `npm run demo`.

It lists Porch song and Quiet hour, opens Porch song, prints playing true, then the same track stopped, then `missing` for a slug that isn't in the list.

`src/player.ts` is list, open, play, and stop. `src/demo.ts` walks through that.
