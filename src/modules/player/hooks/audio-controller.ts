import type { PlaybackEvent, Track } from "../model/playback";

/**
 * The only <audio> element of the app, so only one song can ever play.
 * It is created on the first play, never while prerendering.
 */
export const createAudioController = (dispatch: (event: PlaybackEvent) => void) => {
  let audio: HTMLAudioElement | undefined;
  let resumeTimer: number | undefined;

  const element = (): HTMLAudioElement => {
    if (audio) return audio;
    const next = new Audio();
    const progress = () => dispatch({ type: "progress", time: next.currentTime, duration: next.duration });
    next.addEventListener("playing", () => dispatch({ type: "playing" }));
    next.addEventListener("pause", () => dispatch({ type: "paused" }));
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

  return {
    load: (track: Track) => {
      dispatch({ type: "load", track });
      element().src = track.src;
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
    close: () => {
      forgetResume();
      audio?.pause();
      audio?.removeAttribute("src");
      dispatch({ type: "closed" });
    },
    dispose: () => {
      forgetResume();
      audio?.pause();
      audio = undefined;
    },
  };
};
