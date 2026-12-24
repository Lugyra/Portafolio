// Only tracks cleared for public playback belong in this directory.
const tracks = import.meta.glob<string>('./lobby-audio/*.{mp3,m4a,ogg,opus,wav,flac}', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
});

export const lobbyTracks = Object.entries(tracks)
  .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
  .map(([path, url]) => ({ url, name: path.split('/').pop()!.replace(/\.[^.]+$/, '') }));
