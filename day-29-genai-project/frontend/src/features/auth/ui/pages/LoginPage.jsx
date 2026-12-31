import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { LuArrowRight } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { AuthLayout } from "../components/AuthLayout.jsx";
import { FeedbackBanner } from "../components/FeedbackBanner.jsx";
import { PasswordInput } from "../components/PasswordInput.jsx";

const LOGIN_SPECS = [
  { label: "Focused interface", value: "Zero clutter" },
  { label: "Session security", value: "Verified access" },
];

/**
 * Layer 2 (UI): Dedicated Login page routed at /login.
 */
export function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, error, fieldErrors, clearError } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState(null);

  useEffect(() => {
    return () => {
      clearError();
    };
  }, [clearError]);

  const fieldErrorMap = useMemo(() => {
    const map = {};
    for (const item of fieldErrors) {
      if (item?.field && !map[item.field]) {
        map[item.field] = item.message;
      }
    }
    return map;
  }, [fieldErrors]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLocalError(null);

    if (!email.trim() || !password) {
      const msg = "Enter both a valid email address and your password.";
      setLocalError(msg);
      toast.error(msg);
      return;
    }

    const result = await login({ email: email.trim(), password });
    if (result.ok) {
      toast.success("Welcome back to downbot");
      navigate("/", { replace: true });
    } else {
      toast.error(result.message || "Unable to sign in");
    }
  };

  const activeError = localError || error;

  return (
    <AuthLayout
      panelHeadline="A quieter place to think."
      panelBody="Thoughtful AI conversation without the visual noise. Sign in to resume your personal workspace."
      panelSpecs={LOGIN_SPECS}
      panelFooterLabel="Authentication & workspace access"
      title="Sign in to downbot"
      subtitle="Welcome back. Enter your credentials to open your workspace."
      footerPrompt="Don't have an account?"
      footerLinkText="Create one"
      footerLinkTo="/register"
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-gutter-lg"
        noValidate
      >
        <label className="flex flex-col gap-gutter-xs w-full">
          <span className="font-label text-label-md text-[var(--color-on-surface)]">
            Email address
          </span>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (localError) setLocalError(null);
              if (error) clearError();
            }}
            placeholder="elena@fieldnotes.org"
            aria-invalid={Boolean(fieldErrorMap.email)}
            className={`auth-input w-full px-gutter-md py-3 rounded border font-body text-body-md focus:outline-none focus:ring-1 transition-colors duration-state-change ease-state-change ${
              fieldErrorMap.email
                ? "border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-[var(--color-error)]"
                : "border-[var(--color-outline-variant)] focus:border-[var(--color-link)] focus:ring-[var(--color-link)]"
            }`}
          />
          {fieldErrorMap.email ? (
            <span className="font-body text-body-sm text-[var(--color-error)]">
              {fieldErrorMap.email}
            </span>
          ) : null}
        </label>

        <PasswordInput
          id="login-password"
          label="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (localError) setLocalError(null);
            if (error) clearError();
          }}
          placeholder="Enter your password"
          autoComplete="current-password"
          error={fieldErrorMap.password}
        />

        <FeedbackBanner
          tone={activeError ? "error" : "info"}
          message={activeError}
          defaultMessage="Inline sign-in feedback will appear here."
        />

        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-[var(--color-primary)] text-[var(--color-on-primary)] font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-[var(--color-primary-container)] hover:text-[var(--color-on-primary-container)] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-link)]"
        >
          <span>{isLoading ? "Signing in..." : "Sign in"}</span>
          <LuArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>
      </form>
    </AuthLayout>
  );
}
