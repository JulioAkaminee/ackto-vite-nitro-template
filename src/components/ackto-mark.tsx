/**
 * The Ackto mark.
 *
 * Inline rather than an asset in /public: it has to survive being copied into
 * a fresh app, and a missing file would show up as a broken image on the very
 * first screen the user sees. The sapphire tile is fixed in both themes — only
 * the wordmark beside it changes colour — so the tile is not `currentColor`.
 */
export const AcktoMark = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 512 512"
    className={className}
    role="img"
    aria-label="Ackto"
    focusable="false"
  >
    <rect width="512" height="512" rx="114" fill="#266DD3" />
    <g
      stroke="#FFFFFF"
      strokeWidth="76"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d="M112 266 L256 122 L400 266" />
      <path d="M110 352 L192 352 L256 288 L320 352 L402 352" />
    </g>
  </svg>
);
