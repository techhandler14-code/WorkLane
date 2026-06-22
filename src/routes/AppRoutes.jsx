import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import FreelancerLayout from "../components/layout/FreelancerLayout";
import LandingLayout from "../components/layout/LandingLayout";
import ProtectedRoute from "../components/layout/ProtectedRoute";

// Lazy load all pages
const LoginPage = lazy(() => import("../pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("../pages/auth/RegisterPage"));
const DashboardPage = lazy(() => import("../pages/freelancer/Dashboard"));
const ProjectPage = lazy(() => import("../pages/freelancer/ProjectPage"));
const DeliverablePage = lazy(() => import("../pages/freelancer/DeliverablePage"));
const SettingsPage = lazy(() => import("../pages/freelancer/SettingsPage"));
const ClientPortalPage = lazy(() => import("../pages/client/ClientPortalPage"));
const HomePage = lazy(() => import("../pages/landing/HomePage"));
const AboutPage = lazy(() => import("../pages/landing/AboutPage"));
const ContactPage = lazy(() => import("../pages/landing/ContactPage"));

// Loading fallback
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
  </div>
);

const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public landing routes */}
        <Route element={<LandingLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        {/* Auth routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/share/:shareToken" element={<ClientPortalPage />} />

        {/* Protected freelancer routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <FreelancerLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="projects/:projectId" element={<ProjectPage />} />
          <Route
            path="projects/:projectId/deliverables/:deliverableId"
            element={<DeliverablePage />}
          />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;