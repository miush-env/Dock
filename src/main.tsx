import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { ClerkProvider, SignIn } from "@clerk/react";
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

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ClerkProvider
      publishableKey={PUBLISHABLE_KEY || ""}
      localization={esES}
      appearance={{ theme: shadcn }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route
            path="/login"
            element={
              <main className="flex items-center justify-center h-screen">
                <SignIn />
              </main>
            }
          />
          <Route
            path="/index"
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
      </BrowserRouter>
    </ClerkProvider>
  </StrictMode>,
);
