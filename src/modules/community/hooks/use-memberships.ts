"use client";

import { isArrayOf, isString, toggle } from "@/shared/lib/collections";
import type { StoredValue } from "@/shared/lib/stored-value";
import { useStoredValue } from "@/shared/lib/use-stored-value";

// Demo interaction: membership stays in this browser.
const JOINED: StoredValue<readonly string[]> = {
  key: "resonance:communities",
  initial: [],
  isValid: isArrayOf(isString),
};

export function useMemberships() {
  const { value: joinedIds, isReady, update } = useStoredValue(JOINED);
  return { joinedIds, isReady, toggleMembership: (id: string) => update(toggle(id)) };
}
