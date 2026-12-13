import type { MusicProfile } from "@/modules/profile";
import { CITIES, type CityId, type GenreId, type GoalId, type InstrumentId } from "@/shared/music/vocabulary";

export type CriterionKey = "genre" | "instrument" | "location" | "goals";

/** Agreed in docs/KONSEPT.md. Criteria that do not apply are dropped and the rest is rescaled. */
export const WEIGHTS: Readonly<Record<CriterionKey, number>> = {
  genre: 40,
  instrument: 30,
  location: 15,
  goals: 15,
};

export type Criterion = Readonly<{
  key: CriterionKey;
  /** Share of the total score, 0-1. Applied criteria always add up to 1. */
  weight: number;
  /** How well the two people fit on this criterion, 0-1. */
  ratio: number;
}>;

export type MatchResult = Readonly<{
  percent: number;
  criteria: readonly Criterion[];
  sharedGenres: readonly GenreId[];
  sharedGoals: readonly GoalId[];
  complementaryInstruments: readonly InstrumentId[];
}>;

const shared = <T>(a: readonly T[], b: readonly T[]): readonly T[] =>
  a.filter((item) => b.includes(item));

/** 1 when both lists are the same, 0 when they have nothing in common. */
const similarity = <T>(a: readonly T[], b: readonly T[]): number =>
  a.length + b.length === 0 ? 0 : (2 * shared(a, b).length) / (a.length + b.length);

const average = (values: readonly number[]): number =>
  values.reduce((sum, value) => sum + value, 0) / values.length;

/**
 * How much of what each side is seeking the other side plays.
 * Null when the question is irrelevant: listeners play nothing, so there is nothing to compare.
 */
const instrumentRatio = (me: MusicProfile, other: MusicProfile): number | null => {
  if (me.instruments.length === 0 || other.instruments.length === 0) return null;
  const needs = [
    { seeking: me.seeking, offered: other.instruments },
    { seeking: other.seeking, offered: me.instruments },
  ].filter(({ seeking }) => seeking.length > 0);
  if (needs.length === 0) return null;
  return average(needs.map(({ seeking, offered }) => shared(seeking, offered).length / seeking.length));
};

const regionOf = (cityId: CityId): string | undefined =>
  CITIES.find((city) => city.id === cityId)?.region;

const locationRatio = (a: CityId, b: CityId): number => {
  if (a === b) return 1;
  return regionOf(a) === regionOf(b) ? 0.5 : 0;
};

export const scoreMatch = (me: MusicProfile, other: MusicProfile): MatchResult => {
  const ratios: readonly Readonly<{ key: CriterionKey; ratio: number | null }>[] = [
    { key: "genre", ratio: similarity(me.genres, other.genres) },
    { key: "instrument", ratio: instrumentRatio(me, other) },
    { key: "location", ratio: locationRatio(me.cityId, other.cityId) },
    { key: "goals", ratio: similarity(me.goals, other.goals) },
  ];
  const applied = ratios.flatMap(({ key, ratio }) => (ratio === null ? [] : [{ key, ratio }]));
  const totalWeight = applied.reduce((sum, { key }) => sum + WEIGHTS[key], 0);
  const criteria = applied.map(({ key, ratio }) => ({
    key,
    ratio,
    weight: WEIGHTS[key] / totalWeight,
  }));
  const hasInstruments = criteria.some(({ key }) => key === "instrument");

  return {
    percent: Math.round(100 * criteria.reduce((sum, { weight, ratio }) => sum + weight * ratio, 0)),
    criteria,
    sharedGenres: shared(me.genres, other.genres),
    sharedGoals: shared(me.goals, other.goals),
    complementaryInstruments: hasInstruments ? shared(me.seeking, other.instruments) : [],
  };
};

export type RankedMatch<P> = Readonly<{ person: P; result: MatchResult }>;

export const rankMatches = <P extends MusicProfile>(
  me: MusicProfile,
  people: readonly P[],
): readonly RankedMatch<P>[] =>
  people
    .map((person) => ({ person, result: scoreMatch(me, person) }))
    .toSorted((a, b) => b.result.percent - a.result.percent);
