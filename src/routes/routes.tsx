import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import Home from "../pages/Home/Home";
import Members from "../pages/Members/Members";
import MemberDetail from "../pages/Members/MemberDetail";
import Events from "../pages/Events/Events";
import Gallery from "../pages/Gallery/Gallery";
import Sponsors from "../pages/Sponsors/Sponsors";
import Dashboard from "../pages/Dashboard/Dashboard";
import Membership from "../pages/Membership/Membership";
import Login from "../pages/Login/Login";
import AboutUs from "../pages/AboutUs/AboutUs";
import Contact from "../pages/Contact/Contact";

// Protected Route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("admin_token");
  if (!token) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <MainLayout>
        <Home />
      </MainLayout>
    ),
  },
  {
    path: "/about",
    element: (
      <MainLayout>
        <AboutUs />
      </MainLayout>
    ),
  },
  {
    path: "/members",
    element: (
      <MainLayout>
        <Members />
      </MainLayout>
    ),
  },
  {
    path: "/members/:id",
    element: (
      <MainLayout>
        <MemberDetail />
      </MainLayout>
    ),
  },
  {
    path: "/events",
    element: (
      <MainLayout>
        <Events />
      </MainLayout>
    ),
  },
  {
    path: "/gallery",
    element: (
      <MainLayout>
        <Gallery />
      </MainLayout>
    ),
  },
  {
    path: "/sponsors",
    element: (
      <MainLayout>
        <Sponsors />
      </MainLayout>
    ),
  },
  {
    path: "/contact",
    element: (
      <MainLayout>
        <Contact />
      </MainLayout>
    ),
  },
  {
    path: "/membership",
    element: (
      <MainLayout>
        <Membership />
      </MainLayout>
    ),
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/login",
    element: <Login />,
  },
]);

export default router;
