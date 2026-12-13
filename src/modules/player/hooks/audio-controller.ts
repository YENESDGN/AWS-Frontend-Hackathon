import type { PlaybackEvent, Track } from "../model/playback";

/**
 * The only <audio> element of the app, so only one song can ever play.
 * It is created on the first play, never while prerendering.
 */
export const createAudioController = (dispatch: (event: PlaybackEvent) => void) => {
  let audio: HTMLAudioElement | undefined;
  let resumeTimer: number | undefined;
  let clock: number | undefined;
  let trackId: string | undefined;
  let clip: Track["clip"];

  const element = (): HTMLAudioElement => {
    if (audio) return audio;
    const next = new Audio();
    const progress = () => {
      // At the end of a clip, stop and rewind, so "play" repeats just the clip.
      if (clip && next.currentTime >= clip.end) {
        next.pause();
        next.currentTime = clip.start;
      }
      dispatch({ type: "progress", time: next.currentTime, duration: next.duration });
    };
    // "timeupdate" fires only about four times a second, too coarse to follow beats.
    next.addEventListener("playing", () => {
      window.clearInterval(clock);
      clock = window.setInterval(progress, 100);
      dispatch({ type: "playing" });
    });
    next.addEventListener("pause", () => {
      window.clearInterval(clock);
      dispatch({ type: "paused" });
    });
    next.addEventListener("error", () => dispatch({ type: "failed" }));
    next.addEventListener("timeupdate", progress);
    next.addEventListener("durationchange", progress);
    audio = next;
    return next;
  };

  const forgetResume = () => {
    window.clearTimeout(resumeTimer);
    resumeTimer = undefined;
  };

  // Rejections are a blocked autoplay or a broken file; the latter also fires "error".
  const resume = () => {
    forgetResume();
    element()
      .play()
      .catch(() => dispatch({ type: "paused" }));
  };

  const close = () => {
    forgetResume();
    trackId = undefined;
    audio?.pause();
    audio?.removeAttribute("src");
    dispatch({ type: "closed" });
  };

  return {
    load: (track: Track) => {
      forgetResume();
      trackId = track.id;
      dispatch({ type: "load", track });
      clip = track.clip;
      element().src = clip ? `${track.src}#t=${clip.start}` : track.src;
      resume();
    },
    toggle: () => {
      if (element().paused) return resume();
      forgetResume();
      element().pause();
    },
    seek: (time: number) => {
      element().currentTime = time;
    },
    /** Pauses a playing song for `ms`, then continues. Repeated calls extend the pause. */
    interrupt: (ms: number) => {
      if (!audio || (audio.paused && resumeTimer === undefined)) return;
      forgetResume();
      audio.pause();
      resumeTimer = window.setTimeout(resume, ms);
    },
    close,
    /** Closes the player only if this track is the loaded one. */
    release: (id: string) => {
      if (id === trackId) close();
    },
    dispose: () => {
      forgetResume();
      window.clearInterval(clock);
      audio?.pause();
      audio = undefined;
    },
  };
};
