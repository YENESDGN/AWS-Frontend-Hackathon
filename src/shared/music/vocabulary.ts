// Shared vocabulary: every module speaks about genres, cities and instruments with these ids.
export type Option<Id extends string = string> = Readonly<{ id: Id; label: string }>;

export const GENRES = [
  { id: "jazz", label: "Caz" },
  { id: "rock", label: "Rock" },
  { id: "electronic", label: "Elektronik" },
  { id: "classical", label: "Klasik" },
  { id: "indie", label: "Indie" },
  { id: "rap", label: "Rap" },
  { id: "metal", label: "Metal" },
  { id: "experimental", label: "Deneysel" },
] as const satisfies readonly Option[];

export const CITIES = [
  { id: "istanbul", label: "İstanbul", region: "marmara" },
  { id: "bursa", label: "Bursa", region: "marmara" },
  { id: "ankara", label: "Ankara", region: "central-anatolia" },
  { id: "eskisehir", label: "Eskişehir", region: "central-anatolia" },
  { id: "izmir", label: "İzmir", region: "aegean" },
  { id: "antalya", label: "Antalya", region: "mediterranean" },
  { id: "trabzon", label: "Trabzon", region: "black-sea" },
  { id: "elazig", label: "Elazığ", region: "eastern-anatolia" },
  { id: "malatya", label: "Malatya", region: "eastern-anatolia" },
  { id: "diyarbakir", label: "Diyarbakır", region: "southeastern-anatolia" },
] as const satisfies readonly (Option & Readonly<{ region: string }>)[];

export const INSTRUMENTS = [
  { id: "vocals", label: "Vokal" },
  { id: "guitar", label: "Gitar" },
  { id: "bass", label: "Bas" },
  { id: "drums", label: "Davul" },
  { id: "keys", label: "Klavye" },
  { id: "violin", label: "Keman" },
  { id: "saxophone", label: "Saksofon" },
  { id: "baglama", label: "Bağlama" },
  { id: "synth", label: "Synth" },
] as const satisfies readonly Option[];

export const GOALS = [
  { id: "discover", label: "Yeni müzik keşfetmek" },
  { id: "jam", label: "Birlikte çalmak" },
  { id: "band", label: "Grup kurmak" },
  { id: "record", label: "Kayıt yapmak" },
  { id: "concerts", label: "Konsere gitmek" },
] as const satisfies readonly Option[];

export type GenreId = (typeof GENRES)[number]["id"];
export type CityId = (typeof CITIES)[number]["id"];
export type InstrumentId = (typeof INSTRUMENTS)[number]["id"];
export type GoalId = (typeof GOALS)[number]["id"];

/** labelOf(GENRES)("jazz") -> "Caz" */
export const labelOf =
  <Id extends string>(options: readonly Option<Id>[]) =>
  (id: Id): string =>
    options.find((option) => option.id === id)?.label ?? id;

/** Type guard factory, used when reading untrusted stored data. */
export const isIdOf =
  <Id extends string>(options: readonly Option<Id>[]) =>
  (value: unknown): value is Id =>
    options.some((option) => option.id === value);
