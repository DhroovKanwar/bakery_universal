/**
 * The site's signature mark: a hand-piped icing squiggle.
 * Used beneath eyebrows and headings across the site as a consistent
 * "piped by hand" motif — echoes the piping bag work seen on the cakes.
 */
export default function Squiggle({ className = '', color = '#C68A2E' }) {
  return (
    <svg
      className={`squiggle ${className}`}
      viewBox="0 0 72 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 8C8 2 14 2 18 6C22 10 28 10 32 6C36 2 42 2 46 6C50 10 56 10 60 6C63 3 66 3 70 5"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
