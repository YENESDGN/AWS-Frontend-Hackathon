"use client";

import { useSyncExternalStore } from "react";
import { parseStored, type StoredValue } from "./stored-value";

// "storage" only fires in other tabs, so this tab is notified with its own event.
const LOCAL_CHANGE = "resonance:storage";

const subscribe = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  window.addEventListener(LOCAL_CHANGE, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LOCAL_CHANGE, onChange);
  };
};

// Browsers throw on access when site data is blocked.
const readRaw = (key: string): string | null => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

const writeRaw = (key: string, raw: string): boolean => {
  try {
    window.localStorage.setItem(key, raw);
    return true;
  } catch {
    return false;
  }
};

const onServer = () => undefined;

/**
 * Persistent state backed by LocalStorage.
 * `isReady` is false in prerendered HTML, where stored data is not known yet.
 * `update` returns false when the browser refuses to store the value.
 */
export function useStoredValue<T>(stored: StoredValue<T>) {
  const raw = useSyncExternalStore<string | null | undefined>(
    subscribe,
    () => readRaw(stored.key),
    onServer,
  );

  const update = (change: (current: T) => T): boolean => {
    const next = change(parseStored(stored, readRaw(stored.key)));
    const isSaved = writeRaw(stored.key, JSON.stringify(next));
    window.dispatchEvent(new Event(LOCAL_CHANGE));
    return isSaved;
  };

  return { value: parseStored(stored, raw ?? null), isReady: raw !== undefined, update };
}
