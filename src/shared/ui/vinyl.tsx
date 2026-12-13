/** The RESONANCE record: grooves, a label and a small sound wave. Decorative. */
export function Vinyl({ className = "", labelClassName = "fill-wine" }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle cx="50" cy="50" r="49" className="fill-ground stroke-ink/25" />
      {[42, 36, 30].map((radius) => (
        <circle key={radius} cx="50" cy="50" r={radius} className="fill-none stroke-ink/15" />
      ))}
      <circle cx="50" cy="50" r="22" className={labelClassName} />
      <path
        d="M35 50h4l3-8 5 16 5-20 4 18 3-6h6"
        className="fill-none stroke-ground"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
