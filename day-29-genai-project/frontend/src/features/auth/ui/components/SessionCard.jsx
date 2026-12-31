import { LuRefreshCw } from "react-icons/lu";

/**
 * Derives up to two uppercase initials from a user's display name.
 *
 * @param {string | undefined} name
 * @returns {string}
 */
function getInitials(name) {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Layer 2 (UI): Compact signed-in user identity & session card inside the left workspace rail.
 */
export function SessionCard({ user, lastRefreshedAt, isLoading, onRefresh }) {
  const formattedTime = lastRefreshedAt
    ? new Date(lastRefreshedAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Just now";

  return (
    <article className="w-full bg-[var(--color-surface-container-lowest)] border border-[var(--color-outline-variant)] rounded-md p-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex items-center gap-gutter-md">
        <div className="w-10 h-10 rounded-full bg-[var(--color-primary-container)] text-[var(--color-on-primary-container)] flex items-center justify-center shrink-0">
          <span className="font-label text-label-lg">
            {getInitials(user?.name)}
          </span>
        </div>
        <div className="flex flex-col min-w-0">
          <h2 className="font-title text-title-md text-[var(--color-on-surface)] truncate">
            {user?.name}
          </h2>
          <p className="font-body text-body-sm text-[var(--color-on-surface-variant)] truncate">
            {user?.email}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xs pt-gutter-md border-t border-[var(--color-outline-variant)]">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-[var(--color-on-surface-variant)]">
            Last verified
          </span>
          <span className="font-mono text-mono-sm text-[var(--color-on-surface)] tabular-nums">
            {formattedTime}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onRefresh}
        disabled={isLoading}
        className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-[var(--color-surface-container)] text-[var(--color-on-surface)] border border-[var(--color-outline-variant)] font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-[var(--color-surface-container-high)] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-link)]"
      >
        <LuRefreshCw
          className="w-4 h-4 text-[var(--color-on-surface-variant)]"
          aria-hidden="true"
        />
        <span>{isLoading ? "Refreshing..." : "Refresh session"}</span>
      </button>
    </article>
  );
}
