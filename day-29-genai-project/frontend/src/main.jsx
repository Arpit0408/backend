import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
import { router } from "./app/router.jsx";
import { store } from "./app/store.js";
import "./index.css";
import { ThemedToaster } from "./shared/components/ThemedToaster.jsx";
import { ThemeProvider } from "./shared/theme/ThemeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <RouterProvider router={router} />
        <ThemedToaster />
      </ThemeProvider>
    </Provider>
  </StrictMode>
);
