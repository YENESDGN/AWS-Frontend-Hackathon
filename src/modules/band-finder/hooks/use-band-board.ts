"use client";

import { scoreMatch } from "@/modules/match";
import { useProfile } from "@/modules/profile";
import { isArrayOf, isString, toggle } from "@/shared/lib/collections";
import type { StoredValue } from "@/shared/lib/stored-value";
import { useStoredValue } from "@/shared/lib/use-stored-value";
import { filterListings, rankListings, type ListingFilter } from "../model/listings";
import { listings } from "../model/sample-listings";

const idList = (key: string): StoredValue<readonly string[]> => ({ key, initial: [], isValid: isArrayOf(isString) });

// Demo interaction: requests stay in this browser, no band receives them.
const REQUESTS = idList("resonance:band-requests");
const SAVED = idList("resonance:band-saved");

export function useBandBoard(filter: ListingFilter) {
  const { profile, isReady: isProfileReady, startDemo, resetProfile } = useProfile();
  const requests = useStoredValue(REQUESTS);
  const saved = useStoredValue(SAVED);

  return {
    isReady: isProfileReady && requests.isReady && saved.isReady,
    hasProfile: profile !== null,
    startDemo,
    resetProfile,
    listings: rankListings(filterListings(listings, filter), profile, scoreMatch),
    requestedIds: requests.value,
    savedIds: saved.value,
    toggleRequest: (id: string) => requests.update(toggle(id)),
    toggleSaved: (id: string) => saved.update(toggle(id)),
  };
}

export type BandBoard = ReturnType<typeof useBandBoard>;
