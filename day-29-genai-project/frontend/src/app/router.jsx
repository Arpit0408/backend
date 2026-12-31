import { useEffect, useRef } from "react";
import {
  createBrowserRouter,
  Navigate,
  Outlet,
} from "react-router-dom";
import { useAuth } from "../features/auth/hooks/useAuth.js";
import { LoginPage } from "../features/auth/ui/pages/LoginPage.jsx";
import { RegisterPage } from "../features/auth/ui/pages/RegisterPage.jsx";
import { WorkspacePage } from "../features/auth/ui/pages/WorkspacePage.jsx";
import { BrandLogo } from "../shared/components/BrandLogo.jsx";

/**
 * Root data-router layout that hydrates the user's session via refresh cookie on initial load.
 */
function RootLayout() {
  const { isInitializing, initializeAuth } = useAuth();
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      initializeAuth();
    }
  }, [initializeAuth]);

  if (isInitializing) {
    return (
      <main className="min-h-screen w-full bg-[var(--color-surface)] flex flex-col items-center justify-center gap-gutter-md px-page-margin">
        <div className="flex items-center gap-gutter-sm">
          <BrandLogo size={28} />
          <span className="font-display text-headline-lg text-[var(--color-on-surface)]">
            downbot
          </span>
        </div>
        <p className="font-body text-body-md text-[var(--color-on-surface-variant)]">
          Restoring workspace session...
        </p>
      </main>
    );
  }

  return <Outlet />;
}

/**
 * Route guard for unauthenticated-only pages (/login, /register).
 */
function GuestRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/" replace /> : <Outlet />;
}

/**
 * Route guard for authenticated workspace routes (/).
 */
function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        element: <GuestRoute />,
        children: [
          {
            path: "login",
            element: <LoginPage />,
          },
          {
            path: "register",
            element: <RegisterPage />,
          },
        ],
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            index: true,
            element: <WorkspacePage />,
          },
        ],
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);
