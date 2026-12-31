import { useState } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";

/**
 * Layer 2 (UI): Password input field with accessible visibility toggle.
 */
export function PasswordInput({
  id,
  label = "Password",
  value,
  onChange,
  placeholder,
  autoComplete,
  hint,
  error,
}) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="flex flex-col gap-gutter-xs w-full">
      <label
        htmlFor={id}
        className="font-label text-label-md text-[var(--color-on-surface)]"
      >
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          type={isVisible ? "text" : "password"}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className={`auth-input w-full pl-gutter-md pr-11 py-3 rounded border font-body text-body-md focus:outline-none focus:ring-1 transition-colors duration-state-change ease-state-change ${
            error
              ? "border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-[var(--color-error)]"
              : "border-[var(--color-outline-variant)] focus:border-[var(--color-link)] focus:ring-[var(--color-link)]"
          }`}
        />
        <button
          type="button"
          onClick={() => setIsVisible((prev) => !prev)}
          aria-label={isVisible ? "Hide password" : "Show password"}
          className="absolute right-1.5 inline-flex items-center justify-center w-9 h-9 rounded text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container-high)] hover:text-[var(--color-on-surface)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-link)] transition-colors duration-state-change ease-state-change"
        >
          {isVisible ? (
            <LuEyeOff className="w-5 h-5" aria-hidden="true" />
          ) : (
            <LuEye className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>
      {error ? (
        <span className="font-body text-body-sm text-[var(--color-error)]">
          {error}
        </span>
      ) : hint ? (
        <span
          id={`${id}-hint`}
          className="font-body text-body-sm text-[var(--color-on-surface-variant)]"
        >
          {hint}
        </span>
      ) : null}
    </div>
  );
}
