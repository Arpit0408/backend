import { Link } from "react-router-dom";
import { BrandLogo } from "../../../../shared/components/BrandLogo.jsx";
import { ThemeSwitcher } from "../../../../shared/components/ThemeSwitcher.jsx";

/**
 * Layer 2 (UI): Two-zone architectural split layout for Login and Register pages.
 */
export function AuthLayout({
  panelHeadline,
  panelBody,
  panelSpecs = [],
  panelFooterLabel,
  title,
  subtitle,
  footerPrompt,
  footerLinkText,
  footerLinkTo,
  children,
}) {
  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 bg-[var(--color-surface)] text-[var(--color-on-surface)] transition-colors duration-state-change ease-state-change">
      {/* Left Editorial Brand Panel */}
      <aside className="lg:col-span-5 bg-[var(--color-surface-container-low)] border-b lg:border-b-0 lg:border-r border-[var(--color-outline-variant)] p-gutter-xl lg:p-section flex flex-col justify-between gap-section">
        <div className="flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <BrandLogo size={28} />
            <span className="font-display text-headline-md text-[var(--color-on-surface)]">
              downbot
            </span>
          </div>
          <span className="font-mono text-mono-sm text-[var(--color-on-surface-variant)]">
            Workspace v1
          </span>
        </div>

        <div className="flex flex-col gap-gutter-xl max-w-md">
          <div className="flex flex-col gap-gutter-md">
            <p className="font-display text-display-lg-mobile sm:text-display-lg text-[var(--color-on-surface)] text-balance">
              {panelHeadline}
            </p>
            <p className="font-body text-body-lg text-[var(--color-on-surface-variant)] text-pretty">
              {panelBody}
            </p>
          </div>

          {panelSpecs.length > 0 ? (
            <div className="flex flex-col border-t border-[var(--color-outline-variant)]">
              {panelSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-gutter-md border-b border-[var(--color-outline-variant)] flex items-center justify-between gap-gutter-md"
                >
                  <span className="font-label text-label-md text-[var(--color-on-surface)]">
                    {spec.label}
                  </span>
                  <span className="font-body text-body-sm text-[var(--color-on-surface-variant)]">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-gutter-sm">
          <span
            className="w-2 h-2 rounded-full bg-[var(--color-link)]"
            aria-hidden="true"
          />
          <span className="font-body text-body-sm text-[var(--color-on-surface-variant)]">
            {panelFooterLabel}
          </span>
        </div>
      </aside>

      {/* Right Form Canvas */}
      <main className="relative lg:col-span-7 bg-[var(--color-surface)] flex flex-col items-center justify-center p-gutter-xl lg:p-section">
        <div className="w-full flex justify-end mb-gutter-lg lg:mb-0 lg:w-auto lg:absolute lg:top-gutter-xl lg:right-gutter-xl">
          <ThemeSwitcher />
        </div>
        <div className="w-full max-w-[440px] flex flex-col gap-gutter-xl">
          <header className="flex flex-col gap-gutter-sm">
            <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-[var(--color-on-surface)]">
              {title}
            </h1>
            <p className="font-body text-body-md text-[var(--color-on-surface-variant)] text-pretty">
              {subtitle}
            </p>
          </header>

          <article className="w-full bg-[var(--color-surface-container-lowest)] border border-[var(--color-outline-variant)] rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            {children}
          </article>

          <footer className="flex items-center justify-between pt-gutter-xs">
            <span className="font-body text-body-md text-[var(--color-on-surface-variant)]">
              {footerPrompt}
            </span>
            <Link
              to={footerLinkTo}
              className="font-label text-label-lg text-[var(--color-link)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-link)] rounded-sm"
            >
              {footerLinkText}
            </Link>
          </footer>
        </div>
      </main>
    </div>
  );
}
