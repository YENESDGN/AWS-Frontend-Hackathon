"use client";

import { useState } from "react";
import { BandPost, listings } from "@/modules/band-finder";
import { artists, buildFeed, FeedPost, songs } from "@/modules/catalog";
import { CommunityPicks } from "@/modules/community";
import { DailyRecord } from "@/modules/daily-spin";
import { DuetPost, duets } from "@/modules/duet";
import { PeoplePicks } from "@/modules/match";
import { Button, ButtonLink } from "@/shared/ui/button";
import { PageTitle } from "@/shared/ui/page-title";
import { weave } from "../model/weave";

const PAGE = 8;

const releases = buildFeed({ artists, songs, filter: {}, order: "releases", seed: 0 }).filter((item) => item.kind === "song");

// Newest songs lead; flyers and duet calls take turns between them.
const guests = weave(
  listings.map(({ id }) => ({ kind: "band" as const, id })),
  duets.map((duet) => ({ kind: "duet" as const, id: duet.id, duet })),
  2,
);
const posts = weave(releases, guests, 2);

const FILTERS = [
  { id: "all", label: "Hepsi" },
  { id: "song", label: "Şarkılar" },
  { id: "band", label: "Gruplar" },
  { id: "duet", label: "Düetler" },
] as const;

/** The social home: today's record, then one calm feed. Every post belongs to its own module. */
export function HomePage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [shown, setShown] = useState(PAGE);
  const found = posts.filter(({ kind }) => filter === "all" || kind === filter);

  return (
    <div className="flex flex-col gap-6">
      <PageTitle title="Bugün" note="ne çalıyor?">
        Yeni şarkılar, grup ilanları ve düet çağrıları tek akışta. Kişiler ve gruplar kurgusal örnek veridir.
      </PageTitle>

      {/* On phones the record comes first, from lg up it opens the side column. */}
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,34rem)_minmax(0,25rem)] lg:grid-rows-[auto_1fr] lg:justify-between">
        <section aria-label="Günün plağı" className="min-w-0 lg:col-start-2">
          <DailyRecord />
        </section>

        <section aria-label="Akış" className="flex min-w-0 flex-col gap-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div role="group" aria-label="Akışı süz" className="flex flex-wrap gap-2">
            {FILTERS.map(({ id, label }) => (
              <Button
                key={id}
                aria-pressed={filter === id}
                onClick={() => {
                  setFilter(id);
                  setShown(PAGE);
                }}
              >
                {label}
              </Button>
            ))}
          </div>
          <ul className="flex flex-col gap-6">
            {found.slice(0, shown).map((post) => {
              if (post.kind === "band") return <BandPost key={post.id} listingId={post.id} />;
              if (post.kind === "duet") return <DuetPost key={post.id} duet={post.duet} href="/duet" />;
              return <FeedPost key={post.id} item={post} />;
            })}
          </ul>
          {shown < found.length ? (
            <Button className="self-center" onClick={() => setShown((count) => count + PAGE)}>
              Daha fazla göster
            </Button>
          ) : (
            <p className="text-center font-hand text-2xl font-bold text-flame">Hepsini gördün.</p>
          )}
        </section>

        <div className="flex min-w-0 flex-col gap-8 lg:col-start-2">
          <section className="bg-paper p-4 text-ground md:p-5">
            <h2 className="font-display text-2xl font-bold tracking-tight">Frekansı sana yakın olanlar</h2>
            <PeoplePicks count={4} />
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold tracking-tight">Kalabalık topluluklar</h2>
            <CommunityPicks count={3} />
            <ButtonLink href="/topluluklar" className="mt-2">
              Hepsini gör
            </ButtonLink>
          </section>
        </div>
      </div>
    </div>
  );
}
