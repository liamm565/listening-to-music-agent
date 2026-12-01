/**
 * A music list. Opening a track by slug, then play or stop, is the whole player.
 */

export type Track = {
  slug: string;
  title: string;
};

export type Player = {
  slug: string | null;
  playing: boolean;
};

export function listTracks(tracks: Track[]): Track[] {
  return tracks.map((track) => ({ slug: track.slug, title: track.title }));
}

export function openTrack(tracks: Track[], slug: string): Track | null {
  return tracks.find((track) => track.slug === slug) ?? null;
}

export function play(current: Player, slug: string): Player {
  return { slug, playing: true };
}

export function stop(current: Player): Player {
  return { slug: current.slug, playing: false };
}
