"use client";

import { useState } from "react";
import { GENRES, labelOf } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { GenreArt } from "@/shared/ui/genre-art";
import { PageTitle } from "@/shared/ui/page-title";
import { SelectField } from "@/shared/ui/select-field";
import { useMemberships } from "../hooks/use-memberships";
import { communities, filterCommunities, memberCount, type CommunityFilter } from "../model/communities";
import { JoinButton } from "./join-button";

export function CommunityPage() {
  const [filter, setFilter] = useState<CommunityFilter>({});
  const { joinedIds } = useMemberships();
  const found = filterCommunities(communities, filter, joinedIds);

  return (
    <div className="@container flex flex-col gap-6">
      <PageTitle title="Topluluklar" note="yalnız çalma.">
        Türüne göre bir topluluğa katıl. Topluluklar ve üye sayıları örnek veridir, katılım demodur.
      </PageTitle>

      <div className="flex flex-wrap items-end gap-3">
        <SelectField
          label="Tür"
          anyLabel="Tüm türler"
          options={GENRES}
          value={filter.genre}
          onChange={(genre) => setFilter((current) => ({ ...current, genre }))}
        />
        <Button
          aria-pressed={filter.onlyJoined ?? false}
          onClick={() => setFilter((current) => ({ ...current, onlyJoined: !current.onlyJoined }))}
        >
          Katıldıklarım
        </Button>
      </div>

      <section aria-label="Topluluk listesi" className="flex flex-col gap-3">
        <h2 role="status" className="font-mono text-sm font-bold">
          {found.length} topluluk
        </h2>
        {found.length === 0 ? (
          <EmptyState title="Burada topluluk yok." hint="Filtreleri temizleyip birine katıl." onClear={() => setFilter({})} />
        ) : (
          <ul className="grid gap-4 @3xl:grid-cols-2">
            {found.map((community) => (
              // A concert ticket: print on the left, the count on the stub.
              <li key={community.id} className="flex rounded-[3px] border border-ink/20 bg-panel/85">
                <GenreArt genre={community.genre} seed={community.id} className="w-20 shrink-0 @lg:w-32" />
                <div className="flex min-w-0 flex-1 flex-col items-start gap-1 p-4">
                  <h3 className="font-display text-2xl leading-tight font-bold tracking-tight wrap-anywhere">{community.name}</h3>
                  <p className="font-mono text-sm font-bold text-muted">{labelOf(GENRES)(community.genre)}</p>
                  <p className="mb-3 text-sm">{community.about}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-2">
                    <JoinButton community={community} />
                  </div>
                </div>
                <p className="flex w-16 shrink-0 flex-col items-center justify-center border-l-2 border-dashed border-ink/30 text-center @lg:w-24">
                  <span className="font-display text-2xl font-bold tabular-nums @lg:text-3xl">{memberCount(community, joinedIds)}</span>
                  <span className="font-mono text-xs font-bold">üye</span>
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
