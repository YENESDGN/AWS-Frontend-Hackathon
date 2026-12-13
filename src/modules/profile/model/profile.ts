import { isArrayOf, isRecord } from "@/shared/lib/collections";
import {
  CITIES,
  GENRES,
  GOALS,
  INSTRUMENTS,
  isIdOf,
  type CityId,
  type GenreId,
  type GoalId,
  type InstrumentId,
} from "@/shared/music/vocabulary";

export const ROLES = [
  { id: "listener", label: "Dinleyici" },
  { id: "musician", label: "Müzisyen" },
  { id: "both", label: "İkisi de" },
] as const;

export type Role = (typeof ROLES)[number]["id"];

export type MusicProfile = Readonly<{
  role: Role;
  genres: readonly GenreId[];
  cityId: CityId;
  goals: readonly GoalId[];
  /** What this person plays. Empty for listeners. */
  instruments: readonly InstrumentId[];
  /** What this person is looking for in a collaborator. */
  seeking: readonly InstrumentId[];
}>;

/** Answers collected so far during onboarding. */
export type ProfileDraft = Partial<MusicProfile>;
export type ProfileField = keyof MusicProfile;

export type DraftResult =
  | Readonly<{ kind: "complete"; profile: MusicProfile }>
  | Readonly<{ kind: "incomplete"; missing: readonly ProfileField[] }>;

export const playsMusic = (profile: Pick<MusicProfile, "role">): boolean =>
  profile.role !== "listener";

export const completeDraft = (draft: ProfileDraft): DraftResult => {
  const { role, cityId, genres = [], goals = [], instruments = [], seeking = [] } = draft;
  const isMusician = role !== undefined && playsMusic({ role });

  if (role && cityId && genres.length && goals.length && (!isMusician || instruments.length)) {
    const music = isMusician ? { instruments, seeking } : { instruments: [], seeking: [] };
    return { kind: "complete", profile: { role, cityId, genres, goals, ...music } };
  }

  const checks: readonly (readonly [ProfileField, boolean])[] = [
    ["role", role !== undefined],
    ["genres", genres.length > 0],
    ["cityId", cityId !== undefined],
    ["goals", goals.length > 0],
    ["instruments", !isMusician || instruments.length > 0],
  ];
  return {
    kind: "incomplete",
    missing: checks.filter(([, isAnswered]) => !isAnswered).map(([field]) => field),
  };
};

/** Lets the jury skip onboarding with one click. */
export const demoProfile: MusicProfile = {
  role: "both",
  genres: ["rock", "indie"],
  cityId: "elazig",
  goals: ["band", "jam", "discover"],
  instruments: ["guitar"],
  seeking: ["drums", "vocals"],
};

export const isMusicProfile = (value: unknown): value is MusicProfile =>
  isRecord(value) &&
  isIdOf(ROLES)(value.role) &&
  isIdOf(CITIES)(value.cityId) &&
  isArrayOf(isIdOf(GENRES))(value.genres) &&
  isArrayOf(isIdOf(GOALS))(value.goals) &&
  isArrayOf(isIdOf(INSTRUMENTS))(value.instruments) &&
  isArrayOf(isIdOf(INSTRUMENTS))(value.seeking);
