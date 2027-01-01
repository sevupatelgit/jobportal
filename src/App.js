
import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate
} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Jobs from "./Job";
import About from "./pages/About";
import Reviews from "./pages/Review";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup  from "./pages/Signup";

import AdminLogin from "./admin/AdminLogin";
import CompanyAdminLogin from "./admin/CompanyAdminLogin";
import AdminDashboard from "./admin/Admindashboard";
import ManageClients from "./admin/Manageclients";
import ManageCompanies from "./admin/Managecompanies";
import ManageJobs from "./admin/Managejob";
import ManageApplications from "./admin/Manageapplications";
import AdminLayout from "./admin/AdminLayout";


import "./App.css";
import "./redesign.css";

// Admin Protected Route
function AdminProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem(
    "jobconnect-admin-authenticated"
  );
  const isCompanyAdmin =
    localStorage.getItem("jobconnect-admin-role") === "Company Admin";

  return isAuthenticated === "true" && !isCompanyAdmin
    ? children
    : <Navigate to="/admin/login" replace />;
}

function CompaniesProtectedRoute({ children }) {
  const isAuthenticated =
    localStorage.getItem("jobconnect-admin-authenticated") === "true";

  return isAuthenticated
    ? children
    : <Navigate to="/company/login" replace />;
}

// Application Routes
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <main
      className="page-transition"
      key={location.pathname}
    >
      <Routes>

        {/* User Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/about" element={<About />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/admin/clients"
          element={
            <AdminProtectedRoute>
              <AdminLayout>
                <ManageClients />
              </AdminLayout>
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/companies"
          element={
            <CompaniesProtectedRoute>
              <AdminLayout>
                <ManageCompanies />
              </AdminLayout>
            </CompaniesProtectedRoute>
          }
        />

        <Route
          path="/admin/jobs"
          element={
            <AdminProtectedRoute>
              <AdminLayout>
                <ManageJobs />
              </AdminLayout>
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/applications"
          element={
            <CompaniesProtectedRoute>
              <AdminLayout>
                <ManageApplications />
              </AdminLayout>
            </CompaniesProtectedRoute>
          }
        />

        {/* Admin Login */}
        <Route
          path="/admin"
          element={<Navigate to="/admin/login" replace />}
        />

        <Route
          path="/adminLogin"
          element={<Navigate to="/admin/login" replace />}
        />

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route path="/company/login" element={<CompanyAdminLogin />} />

        {/* Protected Admin Dashboard */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            </AdminProtectedRoute>
          }
        />

        {/* Invalid URL */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </main>
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

// Header and Footer Layout
function AppLayout() {
  const { pathname } = useLocation();

  const isAdminPage = pathname.startsWith("/admin") ||
    pathname.startsWith("/company") ||
    pathname === "/adminLogin";

  return (
    <>
      {!isAdminPage && <Header />}

      <AnimatedRoutes />

      {!isAdminPage && <Footer />}
    </>
  );
}

export default App;
