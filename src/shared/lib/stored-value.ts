/** Describes one LocalStorage entry. Anything that fails `isValid` falls back to `initial`. */
export type StoredValue<T> = Readonly<{
  key: string;
  initial: T;
  isValid: (value: unknown) => value is T;
}>;

export const parseStored = <T>({ initial, isValid }: StoredValue<T>, raw: string | null): T => {
  if (raw === null) return initial;
  try {
    const value: unknown = JSON.parse(raw);
    return isValid(value) ? value : initial;
  } catch {
    return initial;
  }
};
