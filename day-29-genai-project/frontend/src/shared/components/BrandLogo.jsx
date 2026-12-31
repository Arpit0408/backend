/**
 * Shared downbot geometric mark synced with the active light/dark theme tokens.
 */
export function BrandLogo({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <rect width="28" height="28" rx="6" fill="var(--color-brand-mark)" />
      <path
        d="M9 11L14 16L19 11"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 18H19"
        stroke="var(--color-brand-accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
