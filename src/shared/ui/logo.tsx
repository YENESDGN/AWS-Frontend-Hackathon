/** The stitched RESONANCE label, as on the landing page. */
export const LOGO_CLASS =
  "stitched flex -rotate-3 items-center gap-2 rounded-[3px] bg-[#141414] px-4 py-2 font-display text-xl font-bold tracking-tight text-tape shadow-[0_0_0_2px_#171412,2px_4px_0_#080605]";

export function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-8 -rotate-20 fill-none stroke-acid" strokeWidth="2">
      {[14, 10.5, 7, 3.5].map((radius) => (
        <ellipse key={radius} cx="16" cy="16" rx={radius} ry={radius * 0.82} />
      ))}
    </svg>
  );
}
