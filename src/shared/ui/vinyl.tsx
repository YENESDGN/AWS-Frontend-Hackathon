/** The record of the landing page: black grooves with a sheen and a printed label. Decorative. */
export function Vinyl({ className = "", labelClassName = "fill-ember" }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle cx="50" cy="50" r="49" className="fill-[#0b090d] stroke-[#6f6a70]" strokeWidth="0.8" />
      <path d="M50 50 69 5A49 49 0 0 1 88 19ZM50 50 31 95A49 49 0 0 1 12 81Z" className="fill-white/16" />
      {[44, 39, 34, 29].map((radius, index) => (
        <circle
          key={radius}
          cx="50"
          cy="50"
          r={radius}
          className={`fill-none ${index % 2 ? "stroke-acid/30" : "stroke-ink/25"}`}
          strokeWidth="0.7"
        />
      ))}
      <circle cx="50" cy="50" r="23" className="fill-[#ff4455]" />
      <circle cx="50" cy="50" r="16" className={labelClassName} />
      <path d="M38 42h24" className="stroke-ground/60" strokeWidth="2" />
      <circle cx="50" cy="50" r="2.5" className="fill-ground" />
    </svg>
  );
}
