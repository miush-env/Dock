import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router";
import { ClerkProvider, SignIn, SignUp } from "@clerk/react";
import { esES } from "@clerk/localizations";
import { shadcn } from "@clerk/ui/themes";
import { ProtectedRoute } from "@components/ProtectedRoute.tsx";

import "./index.css";
import App from "./App.tsx";
import Room from "./Room.tsx";
import Index from "./pages/Index.tsx";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  console.warn(
    "Clerk Publishable Key no encontrada en variables de entorno (VITE_CLERK_PUBLISHABLE_KEY)",
  );
}

function ClerkProviderWithRoutes() {
  const navigate = useNavigate();

  const handleRouterPush = (to: string) => {
    try {
      const parsed = new URL(to, window.location.origin);
      if (parsed.origin === window.location.origin) {
        navigate(`${parsed.pathname}${parsed.search}${parsed.hash}`);
        return;
      }
    } catch {
      navigate(to);
      return;
    }
    window.location.href = to;
  };

  const handleRouterReplace = (to: string) => {
    try {
      const parsed = new URL(to, window.location.origin);
      if (parsed.origin === window.location.origin) {
        navigate(`${parsed.pathname}${parsed.search}${parsed.hash}`, {
          replace: true,
        });
        return;
      }
    } catch {
      navigate(to, { replace: true });
      return;
    }
    window.location.replace(to);
  };

  return (
    <ClerkProvider
      publishableKey={PUBLISHABLE_KEY || ""}
      localization={esES}
      appearance={{ theme: shadcn }}
      routerPush={handleRouterPush}
      routerReplace={handleRouterReplace}
      signInUrl="/login"
      signUpUrl="/sign-up"
      signInFallbackRedirectUrl="/home"
      signUpFallbackRedirectUrl="/home"
      afterSignOutUrl="/"
    >
      <Routes>
        <Route path="/" element={<Index />} />
        <Route
          path="/login/*"
          element={
            <main className="flex items-center justify-center min-h-dvh p-4">
              <SignIn
                path="/login"
                routing="path"
                signUpUrl="/sign-up"
                fallbackRedirectUrl="/home"
              />
            </main>
          }
        />
        <Route
          path="/sign-up/*"
          element={
            <main className="flex items-center justify-center min-h-dvh p-4">
              <SignUp
                path="/sign-up"
                routing="path"
                signInUrl="/login"
                fallbackRedirectUrl="/home"
              />
            </main>
          }
        />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <App />
            </ProtectedRoute>
          }
        />

        <Route
          path="/room/:roomId"
          element={
            <ProtectedRoute>
              <Room />
            </ProtectedRoute>
          }
        />
      </Routes>
    </ClerkProvider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ClerkProviderWithRoutes />
    </BrowserRouter>
  </StrictMode>,
);
