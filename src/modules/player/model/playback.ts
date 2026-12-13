/** What the player needs to know about a sound. Other modules convert their data into this. */
export type Track = Readonly<{
  id: string;
  title: string;
  subtitle: string;
  src: string;
  /** The page playing it has its own controls, so the mini player stays hidden. */
  hasOwnControls?: boolean;
  /** Play only this part, in seconds. */
  clip?: Readonly<{ start: number; end: number }>;
}>;

export type Playback = Readonly<{
  track: Track | null;
  status: "loading" | "playing" | "paused" | "error";
  /** Seconds. */
  time: number;
  duration: number;
}>;

export type PlaybackEvent =
  | Readonly<{ type: "load"; track: Track }>
  | Readonly<{ type: "playing" | "paused" | "failed" | "closed" }>
  | Readonly<{ type: "progress"; time: number; duration: number }>;

export const idle: Playback = { track: null, status: "paused", time: 0, duration: 0 };

export const reducePlayback = (state: Playback, event: PlaybackEvent): Playback => {
  if (event.type === "load") return { ...idle, track: event.track, status: "loading" };
  if (event.type === "closed" || !state.track) return idle;
  if (event.type === "failed") return { ...state, status: "error" };
  // A broken file also fires "pause"; the error must stay visible.
  if (state.status === "error") return state;
  if (event.type === "progress") {
    const duration = Number.isFinite(event.duration) ? event.duration : 0;
    return { ...state, time: event.time, duration };
  }
  return { ...state, status: event.type };
};

export const formatTime = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
