import type { MatchResult } from "@/modules/match";
import type { MusicProfile } from "@/modules/profile";
import type { CityId, GenreId, GoalId, InstrumentId } from "@/shared/music/vocabulary";

export const EXPERIENCE_LEVELS = [
  { id: "beginner", label: "Yeni başlayan" },
  { id: "intermediate", label: "Orta" },
  { id: "advanced", label: "İleri" },
] as const;

export type ExperienceId = (typeof EXPERIENCE_LEVELS)[number]["id"];

export type Listing = Readonly<{
  id: string;
  band: string;
  about: string;
  genre: GenreId;
  cityId: CityId;
  experience: ExperienceId;
  goals: readonly GoalId[];
  members: readonly Readonly<{ name: string; instrument: InstrumentId }>[];
  openPositions: readonly InstrumentId[];
}>;

export type ListingFilter = Readonly<{
  instrument?: InstrumentId;
  cityId?: CityId;
  genre?: GenreId;
  experience?: ExperienceId;
}>;

/** A band seen as a collaborator, so the same match formula can score it. */
export const asProfile = ({ genre, cityId, goals, members, openPositions }: Listing): MusicProfile => ({
  role: "musician",
  genres: [genre],
  cityId,
  goals,
  instruments: members.map(({ instrument }) => instrument),
  seeking: openPositions,
});

/** The instrument filter means "bands looking for this". */
export const filterListings = (listings: readonly Listing[], filter: ListingFilter): readonly Listing[] =>
  listings.filter(
    (listing) =>
      (filter.instrument === undefined || listing.openPositions.includes(filter.instrument)) &&
      (filter.cityId === undefined || listing.cityId === filter.cityId) &&
      (filter.genre === undefined || listing.genre === filter.genre) &&
      (filter.experience === undefined || listing.experience === filter.experience),
  );

export type Scorer = (me: MusicProfile, other: MusicProfile) => MatchResult;

export type RankedListing = Readonly<{
  listing: Listing;
  /** Null without a profile. */
  result: MatchResult | null;
  /** Open positions this person can fill. */
  fits: readonly InstrumentId[];
}>;

/** Best fit first. Without a profile there is nothing to compare, so the order stays. */
export const rankListings = (
  listings: readonly Listing[],
  me: MusicProfile | null,
  score: Scorer,
): readonly RankedListing[] =>
  listings
    .map((listing) => ({
      listing,
      result: me && score(me, asProfile(listing)),
      fits: listing.openPositions.filter((instrument) => me?.instruments.includes(instrument)),
    }))
    .toSorted((a, b) => (b.result?.percent ?? 0) - (a.result?.percent ?? 0));
