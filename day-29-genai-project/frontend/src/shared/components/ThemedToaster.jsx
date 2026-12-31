import { Toaster } from "react-hot-toast";
import { useTheme } from "../theme/ThemeContext.jsx";

/**
 * Renders react-hot-toast notifications styled dynamically for the active Light/Dark theme.
 */
export function ThemedToaster() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <Toaster
      position="bottom-right"
      gutter={10}
      toastOptions={{
        duration: 3500,
        style: {
          background: isDark ? "#181C26" : "#FFFFFF",
          color: isDark ? "#F1F5F9" : "#191C1E",
          border: `1px solid ${isDark ? "#283042" : "#C4C5D7"}`,
          borderRadius: "8px",
          boxShadow: "none",
          padding: "12px 16px",
          fontSize: "14px",
          fontWeight: "500",
          fontFamily: '"Inter", system-ui, sans-serif',
        },
        success: {
          iconTheme: {
            primary: isDark ? "#34D399" : "#1B6B46",
            secondary: isDark ? "#0F291E" : "#FFFFFF",
          },
          style: {
            background: isDark ? "#0F291E" : "#E4F3EA",
            color: isDark ? "#A7F3D0" : "#0E4229",
            border: `1px solid ${isDark ? "#166534" : "#B7DFC8"}`,
          },
        },
        error: {
          iconTheme: {
            primary: isDark ? "#F87171" : "#BA1A1A",
            secondary: isDark ? "#2A1215" : "#FFFFFF",
          },
          style: {
            background: isDark ? "#2A1215" : "#FFDAD6",
            color: isDark ? "#FECACA" : "#93000A",
            border: `1px solid ${isDark ? "#7F1D1D" : "#F2B8B5"}`,
          },
        },
      }}
    />
  );
}
