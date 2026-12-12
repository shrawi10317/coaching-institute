import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { FaGraduationCap, FaSignInAlt } from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";
import siteConfig from "../../utils/siteConfig";
import "../../styles/AdminLogin.css";

function AdminLogin() {
  const { admin, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Go back to the page the admin tried to open, or the dashboard
  const redirectTo = location.state?.from?.pathname || "/admin";

  // Already logged in: skip the form
  if (admin) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      // Show the server's message, or a friendly one if the server is off
      setError(
        err.response?.data?.message ||
          "Cannot reach the server. Check that it is running."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <FaGraduationCap />
        </div>
        <h1>Admin Login</h1>
        <p className="login-sub">{siteConfig.name}</p>

        {error && (
          <div className="login-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />

          <button
            type="submit"
            className="btn-primary-custom login-btn"
            disabled={submitting}
          >
            <FaSignInAlt /> {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;