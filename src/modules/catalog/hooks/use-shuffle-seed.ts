"use client";

import { useSyncExternalStore } from "react";

/** One random seed per visit. The server has none, so it renders a skeleton. */
const createSeedStore = () => {
  let seed: number | undefined;
  const listeners = new Set<() => void>();
  return {
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot: () => (seed ??= Math.random()),
    reshuffle: () => {
      seed = Math.random();
      listeners.forEach((listener) => listener());
    },
  };
};

const store = createSeedStore();

export function useShuffleSeed() {
  const seed = useSyncExternalStore<number | undefined>(store.subscribe, store.getSnapshot, () => undefined);
  return { seed, reshuffle: store.reshuffle };
}
