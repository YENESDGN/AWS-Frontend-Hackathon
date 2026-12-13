/** Returns an updater that adds the item when absent and removes it when present. */
export const toggle =
  <T>(item: T) =>
  (items: readonly T[]): readonly T[] =>
    items.includes(item) ? items.filter((other) => other !== item) : [...items, item];

export const findById =
  <T extends Readonly<{ id: string }>>(items: readonly T[]) =>
  (id: string): T | undefined =>
    items.find((item) => item.id === id);

/** Lifts a single value guard to an array guard. */
export const isArrayOf =
  <T>(isItem: (value: unknown) => value is T) =>
  (value: unknown): value is readonly T[] =>
    Array.isArray(value) && value.every(isItem);

export const isString = (value: unknown): value is string => typeof value === "string";

export const isRecord = (value: unknown): value is Readonly<Record<string, unknown>> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
