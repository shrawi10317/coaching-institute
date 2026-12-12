import { useState } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import {
  FaGraduationCap,
  FaTachometerAlt,
  FaBook,
  FaChalkboardTeacher,
  FaTrophy,
  FaImages,
  FaEnvelopeOpenText,
  FaBars,
  FaTimes,
  FaSignOutAlt,
  FaExternalLinkAlt,
} from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";
import "../../styles/Admin.css";

const menu = [
  { label: "Dashboard", path: "/admin", icon: <FaTachometerAlt />, end: true },
  { label: "Courses", path: "/admin/courses", icon: <FaBook /> },
  { label: "Faculty", path: "/admin/faculty", icon: <FaChalkboardTeacher /> },
  { label: "Results", path: "/admin/results", icon: <FaTrophy /> },
  { label: "Gallery", path: "/admin/gallery", icon: <FaImages /> },
  { label: "Enquiries", path: "/admin/enquiries", icon: <FaEnvelopeOpenText /> },
];

function AdminLayout() {
  const { admin, logout } = useAuth();
  // open = whether the sidebar is shown on phones
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <div className="admin-shell">
      {/* Dark backdrop behind the sidebar on phones */}
      {open && <div className="admin-backdrop" onClick={closeMenu}></div>}

      <aside className={open ? "admin-sidebar open" : "admin-sidebar"}>
        <div className="admin-brand">
          <FaGraduationCap />
          <span>Admin Panel</span>
        </div>

        <nav className="admin-nav">
          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "admin-link active" : "admin-link"
              }
            >
              {item.icon} {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="admin-side-bottom">
          <Link to="/" target="_blank" className="admin-link">
            <FaExternalLinkAlt /> View Website
          </Link>
          <button className="admin-link admin-logout" onClick={logout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            className="admin-menu-btn"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
          <span className="admin-welcome">
            Welcome, <strong>{admin.name}</strong>
          </span>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;