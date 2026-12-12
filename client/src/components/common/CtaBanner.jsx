import { Link } from "react-router-dom";
import { FaPhoneAlt } from "react-icons/fa";

import siteConfig from "../../utils/siteConfig";
import "../../styles/CtaBanner.css";

// title and text are props, so each page can show its own message
function CtaBanner({
  title = "Ready to Start Your Preparation?",
  text = "Book your seat today and take the first step towards better marks.",
}) {
  return (
    <section className="cta-banner">
      <div className="container cta-content">
        <div className="cta-text">
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <Link to="/admission" className="btn-primary-custom cta-btn-gold">
            Admission Enquiry
          </Link>
          <a href={`tel:+91${siteConfig.phones[0]}`} className="btn-light-custom">
            <FaPhoneAlt /> Call {siteConfig.phones[0]}
          </a>
        </div>
      </div>
    </section>
  );
}

export default CtaBanner;