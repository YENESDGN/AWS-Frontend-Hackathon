const query = (title: string, artist: string): string => encodeURIComponent(`${artist} ${title}`);

/** Search pages, because the sample songs are fictional and have no page of their own. */
export const streamingLinks = (title: string, artist: string) =>
  [
    { id: "spotify", label: "Spotify", href: `https://open.spotify.com/search/${query(title, artist)}` },
    { id: "youtube-music", label: "YouTube Music", href: `https://music.youtube.com/search?q=${query(title, artist)}` },
  ] as const;
