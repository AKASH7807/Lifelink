import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AuthProvider } from "@/hooks/useAuth";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import DonorPortal from "./pages/DonorPortal";
import HospitalPortal from "./pages/HospitalPortal";
import DonorList from "./pages/DonorList";
import DonorProfileDetails from "./pages/DonorProfileDetails";
import About from "./pages/About";
import Policy from "./pages/Policy";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="light" storageKey="lifelink-ui-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {/* Add basename for GitHub Pages */}
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/donors" element={<DonorList />} />
              <Route path="/donor/:id" element={<DonorProfileDetails />} />
              <Route
                path="/donor-portal"
                element={
                  <ProtectedRoute requiredType="donor">
                    <DonorPortal />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/hospital-portal"
                element={
                  <ProtectedRoute requiredType="hospital">
                    <HospitalPortal />
                  </ProtectedRoute>
                }
              />
              <Route path="/about" element={<About />} />
              <Route path="/policy" element={<Policy />} />
              {/* Catch-all for 404s */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
