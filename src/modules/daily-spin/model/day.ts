/** Local calendar day as "YYYY-MM-DD". Strings compare safely and survive JSON. */
export type DayKey = string;

const pad = (value: number): string => String(value).padStart(2, "0");

export const toDayKey = (date: Date): DayKey =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

// UTC math keeps daylight saving changes from skipping or repeating a day.
export const addDays = (day: DayKey, amount: number): DayKey => {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, date + amount)).toISOString().slice(0, 10);
};
