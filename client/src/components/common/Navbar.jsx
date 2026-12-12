import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaGraduationCap,
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

import siteConfig from "../../utils/siteConfig";
import "../../styles/Navbar.css";

// All menu links in one list. To add a page later, add one line here.
const navLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Courses", path: "/courses" },
  { label: "Faculty", path: "/faculty" },
  { label: "Results", path: "/results" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact Us", path: "/contact" },
];

function Navbar() {
  // isOpen remembers whether the mobile menu is open (true) or closed (false)
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      {/* Thin top bar with contact info (hidden on small phones) */}
      <div className="top-bar">
        <div className="container top-bar-content">
          {siteConfig.phones.map((phone) => (
            <a key={phone} href={`tel:+91${phone}`}>
              <FaPhoneAlt /> +91 {phone}
            </a>
          ))}
          {siteConfig.email && (
            <a href={`mailto:${siteConfig.email}`}>
              <FaEnvelope /> {siteConfig.email}
            </a>
          )}
        </div>
      </div>

      {/* Main navigation bar */}
      <nav className="main-nav">
        <div className="container nav-content">
          {/* Logo */}
          <Link to="/" className="nav-logo" onClick={closeMenu}>
            <FaGraduationCap className="logo-icon" />
            <span>{siteConfig.name}</span>
          </Link>

          {/* Hamburger button (only visible on mobile) */}
          <button
            className="menu-toggle"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* Menu links */}
          <ul className={isOpen ? "nav-links open" : "nav-links"}>
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    isActive ? "nav-link-item active" : "nav-link-item"
                  }
                  onClick={closeMenu}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link
                to="/admission"
                className="btn-primary-custom nav-cta"
                onClick={closeMenu}
              >
                Admission Enquiry
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;