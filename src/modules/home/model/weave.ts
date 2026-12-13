/** Puts one guest after every `every` leading items. Leftover guests are dropped, the lead is never cut. */
export const weave = <Lead, Guest>(
  lead: readonly Lead[],
  guests: readonly Guest[],
  every: number,
): readonly (Lead | Guest)[] =>
  lead.flatMap((item, index): readonly (Lead | Guest)[] => {
    const turn = (index + 1) / every;
    return Number.isInteger(turn) && turn <= guests.length ? [item, guests[turn - 1]] : [item];
  });
