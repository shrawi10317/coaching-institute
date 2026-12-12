import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

// Wraps admin pages: shows them only to a logged-in admin
function ProtectedRoute() {
  const { admin, loading } = useAuth();
  const location = useLocation();

  // Still checking the saved token: show nothing yet (avoids a login flash)
  if (loading) {
    return <p style={{ padding: 40, textAlign: "center" }}>Checking login...</p>;
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  // Outlet = "show the child route here"
  return <Outlet />;
}

export default ProtectedRoute;