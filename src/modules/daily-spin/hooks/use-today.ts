"use client";

import { useSyncExternalStore } from "react";
import { toDayKey } from "../model/day";

const ONE_MINUTE = 60_000;

const subscribe = (onChange: () => void) => {
  const timer = window.setInterval(onChange, ONE_MINUTE);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
};

/** Undefined while prerendering: the server cannot know the visitor's calendar day. */
export const useToday = (): string | undefined =>
  useSyncExternalStore(
    subscribe,
    () => toDayKey(new Date()),
    () => undefined,
  );
