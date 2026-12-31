import { useState } from "react";
import toast from "react-hot-toast";
import { LuLogOut } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { BrandLogo } from "../../../../shared/components/BrandLogo.jsx";
import { ThemeSwitcher } from "../../../../shared/components/ThemeSwitcher.jsx";
import { WorkspaceWelcome } from "../../../conversation/ui/components/WorkspaceWelcome.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { FeedbackBanner } from "../components/FeedbackBanner.jsx";
import { SessionCard } from "../components/SessionCard.jsx";

/**
 * Layer 2 (UI): Protected workspace page with left identity rail and spacious main stage.
 */
export function WorkspacePage() {
  const navigate = useNavigate();
  const {
    user,
    lastRefreshedAt,
    isLoading,
    refreshSession,
    logout,
  } = useAuth();
  const [notice, setNotice] = useState(null);

  const handleRefresh = async () => {
    setNotice(null);
    const result = await refreshSession();
    if (result.ok) {
      setNotice({ tone: "success", message: "Session token rotated." });
      toast.success("Session refreshed");
    } else {
      toast.error(result.message || "Session expired");
      navigate("/login", { replace: true });
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success("Signed out");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[var(--color-surface)] text-[var(--color-on-surface)] transition-colors duration-state-change ease-state-change">
      {/* Left Identity & Session Rail */}
      <aside className="w-full lg:w-[320px] shrink-0 bg-[var(--color-surface-container-low)] border-b lg:border-b-0 lg:border-r border-[var(--color-outline-variant)] p-gutter-xl flex flex-col justify-between gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xl">
          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <BrandLogo size={26} />
              <span className="font-headline text-headline-md text-[var(--color-on-surface)]">
                downbot
              </span>
            </div>
            <span
              role="status"
              className="inline-flex items-center gap-gutter-xs px-2.5 py-1 rounded-full bg-[var(--color-success-container)] text-[var(--color-on-success-container)] border border-[var(--color-success-border)] font-label text-label-sm shrink-0"
            >
              <span
                className="w-2 h-2 rounded-full bg-[var(--color-success)]"
                aria-hidden="true"
              />
              <span>Active session</span>
            </span>
          </div>

          <SessionCard
            user={user}
            lastRefreshedAt={lastRefreshedAt}
            isLoading={isLoading}
            onRefresh={handleRefresh}
          />

          {notice ? (
            <FeedbackBanner tone={notice.tone} message={notice.message} />
          ) : null}
        </div>

        <div className="pt-gutter-md border-t border-[var(--color-outline-variant)]">
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoading}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-[var(--color-surface-container-lowest)] text-[var(--color-on-surface)] border border-[var(--color-outline-variant)] font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-[var(--color-surface-container-high)] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-link)]"
          >
            <LuLogOut
              className="w-4 h-4 text-[var(--color-on-surface-variant)]"
              aria-hidden="true"
            />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Right Spacious Workspace Stage */}
      <div className="flex-1 flex flex-col bg-[var(--color-surface)]">
        <header className="w-full h-16 px-page-margin border-b border-[var(--color-outline-variant)] flex items-center justify-between gap-gutter-md">
          <span className="font-label text-label-lg text-[var(--color-on-surface)]">
            Workspace
          </span>
          <div className="flex items-center gap-gutter-md">
            <span className="hidden sm:inline font-mono text-mono-sm text-[var(--color-on-surface-variant)]">
              downbot.app
            </span>
            <ThemeSwitcher />
          </div>
        </header>

        <main className="flex-1 w-full flex flex-col items-center justify-center px-gutter-xl lg:px-section py-section">
          <WorkspaceWelcome userName={user?.name || "User"} />
        </main>
      </div>
    </div>
  );
}
