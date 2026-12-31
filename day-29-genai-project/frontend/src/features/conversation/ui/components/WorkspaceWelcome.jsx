import { BrandLogo } from "../../../../shared/components/BrandLogo.jsx";

/**
 * Layer 2 (UI): Calm empty-state introduction for the downbot AI chat workspace stage.
 */
export function WorkspaceWelcome({ userName }) {
  return (
    <div className="w-full max-w-[560px] flex flex-col items-center text-center gap-gutter-xl">
      <div className="w-14 h-14 rounded-lg bg-[var(--color-surface-container-lowest)] border border-[var(--color-outline-variant)] flex items-center justify-center">
        <BrandLogo size={28} />
      </div>

      <section className="flex flex-col items-center gap-gutter-md">
        <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-[var(--color-on-surface)] text-balance">
          Welcome to downbot
        </h1>
        <p className="font-body text-body-lg text-[var(--color-on-surface-variant)] text-pretty max-w-prose">
          Your workspace is authenticated and ready. Future AI conversations and
          threads will open here in a quiet, distraction-free environment.
        </p>
      </section>

      <div className="px-gutter-md py-gutter-sm rounded-full bg-[var(--color-surface-container-low)] border border-[var(--color-outline-variant)] inline-flex items-center gap-gutter-sm">
        <span
          className="w-2 h-2 rounded-full bg-[var(--color-success)]"
          aria-hidden="true"
        />
        <span className="font-body text-body-sm text-[var(--color-on-surface-variant)]">
          Signed in as {userName} · Ready for conversations
        </span>
      </div>
    </div>
  );
}
