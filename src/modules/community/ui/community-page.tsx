"use client";

import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { isArrayOf, isString, toggle } from "@/shared/lib/collections";
import type { StoredValue } from "@/shared/lib/stored-value";
import { useStoredValue } from "@/shared/lib/use-stored-value";
import { GENRES, labelOf } from "@/shared/music/vocabulary";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { SelectField } from "@/shared/ui/select-field";
import { communities, filterCommunities, memberCount, type CommunityFilter } from "../model/communities";

// Demo interaction: membership stays in this browser.
const JOINED: StoredValue<readonly string[]> = {
  key: "resonance:communities",
  initial: [],
  isValid: isArrayOf(isString),
};

export function CommunityPage() {
  const [filter, setFilter] = useState<CommunityFilter>({});
  const [hasStorageError, setStorageError] = useState(false);
  const { value: joinedIds, isReady, update } = useStoredValue(JOINED);
  const found = filterCommunities(communities, filter, joinedIds);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-display text-3xl font-semibold">Topluluklar</h1>
        <p className="mt-1 text-sm text-muted">
          Türüne göre bir topluluğa katıl. Topluluklar ve üye sayıları örnek veridir, katılım demodur.
        </p>
      </div>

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

      <p role="status" className="text-sm text-muted">
        {found.length} topluluk
        {hasStorageError && " · Tarayıcı kaydı reddetti, seçimin saklanamadı."}
      </p>

      {found.length === 0 ? (
        <EmptyState title="Burada topluluk yok." hint="Filtreleri temizleyip birine katıl." onClear={() => setFilter({})} />
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {found.map((community) => {
            const isJoined = joinedIds.includes(community.id);
            return (
              <li key={community.id} className="flex flex-col items-start gap-2 rounded-xl border border-ink/15 bg-panel p-4">
                <h2 className="font-display text-xl font-semibold">{community.name}</h2>
                <p className="text-sm text-muted">
                  {labelOf(GENRES)(community.genre)} · {memberCount(community, joinedIds)} üye
                </p>
                <p className="text-sm">{community.about}</p>
                <Button
                  className="mt-auto"
                  variant={isJoined ? "quiet" : "solid"}
                  aria-label={`${community.name}: ${isJoined ? "Ayrıl" : "Katıl"}`}
                  disabled={!isReady}
                  onClick={() => setStorageError(!update(toggle(community.id)))}
                >
                  {isJoined ? <Check size={16} /> : <Plus size={16} />}
                  {isJoined ? "Ayrıl" : "Katıl"}
                </Button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
