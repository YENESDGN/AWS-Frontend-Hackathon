"use client";

import { useBandBoard } from "../hooks/use-band-board";
import { ListingCard } from "./listing-card";

/** One flyer on its own, for lists that are not the board. */
export function BandPost({ listingId }: Readonly<{ listingId: string }>) {
  const board = useBandBoard({});
  const item = board.listings.find(({ listing }) => listing.id === listingId);
  return item ? <ListingCard item={item} board={board} /> : null;
}
