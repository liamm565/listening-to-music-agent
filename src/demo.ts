import { listTracks, openTrack, play, stop } from './player.ts';

const tracks = [
  { slug: 'porch-song', title: 'Porch song' },
  { slug: 'quiet-hour', title: 'Quiet hour' },
];

console.log(listTracks(tracks).map((track) => track.title).join(', '));
const opened = openTrack(tracks, 'porch-song');
console.log(opened ? opened.title : 'missing');
const playing = play({ slug: null, playing: false }, 'porch-song');
console.log(`playing: ${playing.slug} ${playing.playing}`);
const paused = stop(playing);
console.log(`playing: ${paused.slug} ${paused.playing}`);
console.log(openTrack(tracks, 'no-such-track') ? 'found' : 'missing');
