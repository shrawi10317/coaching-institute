import { Link } from "react-router-dom";
import {
  FaGraduationCap,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

import siteConfig from "../../utils/siteConfig";
import "../../styles/Footer.css";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Faculty", path: "/faculty" },
  { label: "Results", path: "/results" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact Us", path: "/contact" },
];

function Footer() {
  // Gets the current year automatically, so we never edit it by hand
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row footer-main">
          {/* Column 1: About */}
          <div className="col-lg-4 col-md-6 footer-col">
            <Link to="/" className="footer-logo">
              <FaGraduationCap className="footer-logo-icon" />
              <span>{siteConfig.name}</span>
            </Link>
            <p className="footer-about">{siteConfig.about}</p>
            <div className="footer-social">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Column 2: Quick links */}
          <div className="col-lg-2 col-md-6 col-6 footer-col">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-list">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Focus areas */}
          <div className="col-lg-2 col-md-6 col-6 footer-col">
            <h5 className="footer-heading">We Teach</h5>
            <ul className="footer-list">
              {siteConfig.focusAreas.map((area) => (
                <li key={area}>
                  <Link to="/courses">{area}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="col-lg-4 col-md-6 footer-col">
            <h5 className="footer-heading">Contact Us</h5>
            <ul className="footer-contact">
              {siteConfig.locations.map((place) => (
                <li key={place.name}>
                  <FaMapMarkerAlt />
                  <span>
                    <strong>{place.name}:</strong> {place.address}
                  </span>
                </li>
              ))}
              <li>
                <FaPhoneAlt />
                <span>
                  {siteConfig.phones.map((phone, index) => (
                    <span key={phone}>
                      <a href={`tel:+91${phone}`}>{phone}</a>
                      {index < siteConfig.phones.length - 1 && " / "}
                    </span>
                  ))}
                </span>
              </li>
              {siteConfig.email && (
                <li>
                  <FaEnvelope />
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <Link to="/admission">Admission Enquiry</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;