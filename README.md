# Listening to music

Tracks have a slug. You open one, set playing, then stop. That's the whole player here.

[Little Works](https://little-works.com).

Node 22+, `npm run demo`.

It lists Porch song and Quiet hour, opens Porch song, prints playing true, then the same track stopped, then `missing` for a slug that isn't in the list.

`src/player.ts` is list, open, play, and stop. `src/demo.ts` walks through that.
