"use client";

import { useProfile } from "@/modules/profile";
import { isArrayOf, isString, toggle } from "@/shared/lib/collections";
import type { StoredValue } from "@/shared/lib/stored-value";
import { useStoredValue } from "@/shared/lib/use-stored-value";
import { people } from "../model/sample-people";
import { rankMatches } from "../model/score";

// Demo interaction: requests stay in this browser, nobody receives them.
const REQUESTS: StoredValue<readonly string[]> = {
  key: "resonance:match-requests",
  initial: [],
  isValid: isArrayOf(isString),
};

export function useMatches() {
  const { profile, isReady: isProfileReady } = useProfile();
  const { value: requestedIds, isReady, update } = useStoredValue(REQUESTS);

  return {
    isReady: isReady && isProfileReady,
    /** Null until onboarding is completed. */
    matches: profile && rankMatches(profile, people),
    requestedIds,
    toggleRequest: (personId: string) => update(toggle(personId)),
  };
}
