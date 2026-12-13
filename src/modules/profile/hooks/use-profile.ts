"use client";

import type { StoredValue } from "@/shared/lib/stored-value";
import { useStoredValue } from "@/shared/lib/use-stored-value";
import {
  completeDraft,
  demoProfile,
  isMusicProfile,
  type DraftResult,
  type MusicProfile,
  type ProfileDraft,
} from "../model/profile";

const PROFILE: StoredValue<MusicProfile | null> = {
  key: "resonance:profile",
  initial: null,
  isValid: (value): value is MusicProfile | null => value === null || isMusicProfile(value),
};

export function useProfile() {
  const { value: profile, isReady, update } = useStoredValue(PROFILE);

  const submitDraft = (draft: ProfileDraft): DraftResult => {
    const result = completeDraft(draft);
    if (result.kind === "complete") update(() => result.profile);
    return result;
  };

  return {
    profile,
    isReady,
    submitDraft,
    startDemo: () => update(() => demoProfile),
    resetProfile: () => update(() => null),
  };
}
