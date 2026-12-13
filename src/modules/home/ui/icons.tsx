function icon(path: string) {
  return function Icon({
    size = 22,
    fill = "none",
  }: {
    size?: number;
    fill?: string;
  }) {
    return (
      <svg
        aria-hidden="true"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fill}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={path} />
      </svg>
    );
  };
}
const ring = "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Z";
export const Compass = icon(ring + " M16 8l-2.5 5.5L8 16l2.5-5.5Z"),
  Disc3 = icon(
    ring + "M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5 12q1-6 7-7M19 12q-1 6-7 7",
  ),
  Users = icon(
    "M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M1 21v-2q0-4 7-4t7 4v2M16 4q7 3 0 8M18 15q5 1 5 6",
  ),
  Heart = icon("M12 21 3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z"),
  Search = icon("M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M16 16l6 6"),
  ArrowUpRight = icon("M5 19 19 5M6 5h13v13"),
  ChevronLeft = icon("M15 6l-6 6 6 6"),
  ChevronRight = icon("M9 6l6 6-6 6"),
  X = icon("M5 5l14 14M19 5 5 19"),
  Plus = icon("M12 4v16M4 12h16"),
  Check = icon("M3 13l6 6L21 5"),
  Music2 = icon("M10 18a4 3 0 1 1-8 0 4 3 0 1 1 8 0V3l10 4");
