import { LuCircleAlert, LuCircleCheck, LuInfo } from "react-icons/lu";

/**
 * Layer 2 (UI): Solid-surface inline status and error feedback banner.
 */
export function FeedbackBanner({ tone = "info", message, defaultMessage }) {
  const displayMessage = message || defaultMessage;
  if (!displayMessage) {
    return null;
  }

  const toneStyles = {
    info: "bg-[var(--color-surface-container-low)] text-[var(--color-on-surface-variant)] border-[var(--color-outline-variant)]",
    error:
      "bg-[var(--color-error-container)] text-[var(--color-on-error-container)] border-[var(--color-error-border)]",
    success:
      "bg-[var(--color-success-container)] text-[var(--color-on-success-container)] border-[var(--color-success-border)]",
  };

  const Icon =
    tone === "error"
      ? LuCircleAlert
      : tone === "success"
        ? LuCircleCheck
        : LuInfo;

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`w-full min-h-[40px] flex items-center gap-gutter-sm px-gutter-sm py-2 rounded border ${
        toneStyles[tone] || toneStyles.info
      }`}
    >
      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span className="font-body text-body-sm">{displayMessage}</span>
    </div>
  );
}
