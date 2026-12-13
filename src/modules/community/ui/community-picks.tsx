"use client";

import { GENRES, labelOf } from "@/shared/music/vocabulary";
import { GenreArt } from "@/shared/ui/genre-art";
import { useMemberships } from "../hooks/use-memberships";
import { biggestFirst, communities, memberCount } from "../model/communities";
import { JoinButton } from "./join-button";

/** The most crowded communities, for pages that only suggest a few. */
export function CommunityPicks({ count }: Readonly<{ count: number }>) {
  const { joinedIds } = useMemberships();

  return (
    <ul className="flex flex-col divide-y-2 divide-dashed divide-ink/25">
      {biggestFirst(communities)
        .slice(0, count)
        .map((community) => (
          <li key={community.id} className="flex flex-wrap items-center gap-3 py-3">
            <GenreArt genre={community.genre} seed={community.id} className="size-12 shrink-0 -rotate-3" />
            <p className="min-w-0 flex-1 leading-tight">
              <span className="block font-display font-bold">{community.name}</span>
              <span className="text-sm text-muted">
                {labelOf(GENRES)(community.genre)} · {memberCount(community, joinedIds)} üye
              </span>
            </p>
            <JoinButton community={community} />
          </li>
        ))}
    </ul>
  );
}
