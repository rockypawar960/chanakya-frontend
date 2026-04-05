import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

import PublicLayout from "./layouts/PublicLayout";
import StudentLayout from "./layouts/StudentLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import HowItWorks from "./pages/HowItWorks";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

import Dashboard from "./pages/student/Dashboard";
import Assessment from "./pages/student/Assessment";
import Recommendation from "./pages/student/Recommendation";
import Roadmap from "./pages/student/Roadmap";
import Resources from "./pages/student/Resources";
import Profile from "./pages/student/Profile";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminQuestions from "./pages/admin/AdminQuestions";
import AdminCareers from "./pages/admin/AdminCareers";
import AdminPaths from "./pages/admin/AdminPaths";
import AdminResources from "./pages/admin/AdminResources";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>

            {/* Student Dashboard - Protected */}
            <Route element={<ProtectedRoute />}>
              <Route element={<StudentLayout />}>
                {/* Yahan maine paths ko flat kar diya hai taaki navigation easy ho */}
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/assessment" element={<Assessment />} />
                <Route path="/recommendation" element={<Recommendation />} />
                <Route path="/roadmap" element={<Roadmap />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/profile" element={<Profile />} />
                
                {/* Agar koi galti se /dashboard/assessment likhe toh redirect karega */}
                <Route path="/dashboard/assessment" element={<Navigate to="/assessment" replace />} />
              </Route>
            </Route>

            {/* Admin Routes - Protected (ADMIN role) */}
            <Route element={<ProtectedRoute requiredRole="ADMIN" />}>
              <Route element={<AdminLayout />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/questions" element={<AdminQuestions />} />
                <Route path="/admin/careers" element={<AdminCareers />} />
                <Route path="/admin/paths" element={<AdminPaths />} />
                <Route path="/admin/resources" element={<AdminResources />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;