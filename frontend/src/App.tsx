// src/App.tsx

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Create a client for TanStack Query to manage server state.
const queryClient = new QueryClient();

/**
 * The root component of the application.
 *
 * It sets up all the global providers:
 * - QueryClientProvider: For data fetching and state management via TanStack Query.
 * - TooltipProvider: Enables tooltips throughout the app (from shadcn-ui).
 * - Toaster/Sonner: Context for displaying notifications.
 * - BrowserRouter: Enables client-side routing.
 */
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner richColors position="top-right" />
      <BrowserRouter>
        <Routes>
          {/* Main route that renders our primary application page */}
          <Route path="/" element={<Index />} />

          {/* A catch-all route for any undefined paths */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;