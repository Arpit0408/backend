import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { LuArrowRight } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { AuthLayout } from "../components/AuthLayout.jsx";
import { FeedbackBanner } from "../components/FeedbackBanner.jsx";
import { PasswordInput } from "../components/PasswordInput.jsx";

const REGISTER_SPECS = [
  { label: "Account setup", value: "Under one minute" },
  { label: "Workspace access", value: "Immediate" },
];

/**
 * Layer 2 (UI): Dedicated Register page routed at /register.
 */
export function RegisterPage() {
  const navigate = useNavigate();
  const { register, isLoading, error, fieldErrors, clearError } = useAuth();

  const [name, setName] = useState("");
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

    if (!name.trim() || !email.trim() || !password) {
      const msg = "Please complete all required fields.";
      setLocalError(msg);
      toast.error(msg);
      return;
    }

    const result = await register({
      name: name.trim(),
      email: email.trim(),
      password,
    });

    if (result.ok) {
      toast.success("Account created");
      navigate("/", { replace: true });
    } else {
      toast.error(result.message || "Unable to create account");
    }
  };

  const activeError = localError || error;

  return (
    <AuthLayout
      panelHeadline="Set up your personal space."
      panelBody="Create an account to access your calm, distraction-free AI chat workspace."
      panelSpecs={REGISTER_SPECS}
      panelFooterLabel="Private account registration"
      title="Create your account"
      subtitle="Enter your details below to get started with downbot."
      footerPrompt="Already have an account?"
      footerLinkText="Sign in"
      footerLinkTo="/login"
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-gutter-lg"
        noValidate
      >
        <label className="flex flex-col gap-gutter-xs w-full">
          <span className="font-label text-label-md text-[var(--color-on-surface)]">
            Full name
          </span>
          <input
            id="register-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (localError) setLocalError(null);
              if (error) clearError();
            }}
            placeholder="Elena Rostova"
            aria-invalid={Boolean(fieldErrorMap.name)}
            className={`auth-input w-full px-gutter-md py-3 rounded border font-body text-body-md focus:outline-none focus:ring-1 transition-colors duration-state-change ease-state-change ${
              fieldErrorMap.name
                ? "border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-[var(--color-error)]"
                : "border-[var(--color-outline-variant)] focus:border-[var(--color-link)] focus:ring-[var(--color-link)]"
            }`}
          />
          {fieldErrorMap.name ? (
            <span className="font-body text-body-sm text-[var(--color-error)]">
              {fieldErrorMap.name}
            </span>
          ) : null}
        </label>

        <label className="flex flex-col gap-gutter-xs w-full">
          <span className="font-label text-label-md text-[var(--color-on-surface)]">
            Email address
          </span>
          <input
            id="register-email"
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
          id="register-password"
          label="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (localError) setLocalError(null);
            if (error) clearError();
          }}
          placeholder="Create a password"
          autoComplete="new-password"
          hint="At least 8 characters including a letter and a number."
          error={fieldErrorMap.password}
        />

        {activeError ? (
          <FeedbackBanner tone="error" message={activeError} />
        ) : null}

        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-[var(--color-primary)] text-[var(--color-on-primary)] font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-[var(--color-primary-container)] hover:text-[var(--color-on-primary-container)] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-link)]"
        >
          <span>{isLoading ? "Creating account..." : "Create account"}</span>
          <LuArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>
      </form>
    </AuthLayout>
  );
}
