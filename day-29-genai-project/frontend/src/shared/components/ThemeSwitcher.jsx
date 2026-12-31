import { LuMonitor, LuMoon, LuSun } from "react-icons/lu";
import { useTheme } from "../theme/useTheme.js";

const OPTIONS = [
  { id: "light", label: "Light theme", Icon: LuSun },
  { id: "dark", label: "Dark theme", Icon: LuMoon },
  { id: "system", label: "System theme", Icon: LuMonitor },
];

/**
 * Minimal segmented icon switcher supporting Light, Dark, and System modes.
 */
export function ThemeSwitcher() {
  const { themeMode, setThemeMode } = useTheme();

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="inline-flex items-center gap-0.5 p-1 rounded bg-surface-container-low bg-[var(--color-surface-container-low)] border border-outline-variant border-[var(--color-outline-variant)]"
    >
      {OPTIONS.map(({ id, label, Icon }) => {
        const isActive = themeMode === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setThemeMode(id)}
            aria-label={label}
            aria-pressed={isActive}
            title={label}
            className={`inline-flex items-center justify-center w-8 h-7 rounded-sm transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary ${
              isActive
                ? "bg-surface-container-lowest bg-[var(--color-surface-container-lowest)] text-on-surface text-[var(--color-on-surface)] border border-outline-variant border-[var(--color-outline-variant)]"
                : "text-on-surface-variant text-[var(--color-on-surface-variant)] hover:text-on-surface hover:text-[var(--color-on-surface)] border border-transparent"
            }`}
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
