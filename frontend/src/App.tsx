import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Auth
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

// Pages - matching backend routes
import LandingPage from "./pages/LandingPage";
import UserLoginPage from "./pages/UserLoginPage";
import UserRegisterPage from "./pages/UserRegisterPage";
import AppointmentPage from "./pages/AppointmentPage";
import ConfirmationPage from "./pages/ConfirmationPage";
import UserAppointmentsPage from "./pages/UserAppointmentsPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboard from "./pages/AdminDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import BloodBankPage from "./pages/BloodBankPage";
import AmbulancePage from "./pages/AmbulancePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/user_login" element={<UserLoginPage />} />
            <Route path="/user_register" element={<UserRegisterPage />} />
            <Route path="/admin_login" element={<AdminLoginPage />} />
            
            {/* Protected Patient Routes */}
            <Route path="/appointment" element={
              <ProtectedRoute allowedRoles={['PATIENT']}>
                <AppointmentPage />
              </ProtectedRoute>
            } />
            <Route path="/confirmation" element={
              <ProtectedRoute allowedRoles={['PATIENT']}>
                <ConfirmationPage />
              </ProtectedRoute>
            } />
            <Route path="/user_app" element={
              <ProtectedRoute allowedRoles={['PATIENT']}>
                <UserAppointmentsPage />
              </ProtectedRoute>
            } />
            
            {/* Protected Doctor Routes */}
            <Route path="/doctor" element={
              <ProtectedRoute allowedRoles={['DOCTOR']}>
                <DoctorDashboard />
              </ProtectedRoute>
            } />
            
            {/* Protected Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            {/* Public Utility Routes */}
            <Route path="/blood-bank" element={<BloodBankPage />} />
            <Route path="/ambulance" element={<AmbulancePage />} />
            
            {/* Catch-all 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
