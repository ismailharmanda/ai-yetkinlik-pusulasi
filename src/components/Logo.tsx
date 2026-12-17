/** Pusula: ibresi hep hafifçe salınır. */
export function Logo({ size = 46 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#f2fbf4" />
      <circle cx="24" cy="24" r="17.5" fill="none" stroke="#14503a" strokeWidth="1.5" strokeDasharray="1.5 7.66" />
      <g className="needle">
        <path d="M24 7.5 29 24H19Z" fill="#ff6a2b" />
        <path d="M24 40.5 19 24H29Z" fill="#14503a" />
      </g>
      <circle cx="24" cy="24" r="2.6" fill="#f2fbf4" />
    </svg>
  );
}
