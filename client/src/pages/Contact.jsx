import { useState } from "react";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaDirections,
  FaPaperPlane,
} from "react-icons/fa";

import PageHeader from "../components/common/PageHeader";
import { directionsLink, embedLink } from "../utils/mapLinks";
import CtaBanner from "../components/common/CtaBanner";
import siteConfig from "../utils/siteConfig";
import "../styles/Contact.css";

// Starting values of the form
const emptyForm = { name: "", phone: "", email: "", message: "" };

// Checks the form and returns an object of error messages.
// An empty object means "no errors".
function validate(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  // Indian mobile number: 10 digits starting with 6, 7, 8 or 9
  if (!/^[6-9]\d{9}$/.test(values.phone.trim())) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }

  // Email is optional, but if typed it must look correct
  if (values.email.trim() && !/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please write at least 10 characters.";
  }

  return errors;
}

// Builds Google Maps links from an address
// const mapQuery = (place) => encodeURIComponent(`${siteConfig.name} ${place.address}`);
// const directionsLink = (place) =>
//   `https://www.google.com/maps/search/?api=1&query=${mapQuery(place)}`;
// const embedLink = (place) =>
//   `https://www.google.com/maps?q=${mapQuery(place)}&output=embed`;

function Contact() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  // Which branch the map is showing (0 = first branch)
  const [mapIndex, setMapIndex] = useState(0);

  // Runs on every keystroke: updates the matching field
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear that field's error as soon as the user edits it
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stops the browser from reloading the page

    const foundErrors = validate(values);
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length === 0) {
      // TEMPORARY: in Phase 5 we send the data to the server here with Axios.
      setSubmitted(true);
      setValues(emptyForm);
    }
  };

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Call us, visit a branch or send a message."
      />

      {/* ===== Contact details + form ===== */}
      <section className="section">
        <div className="container">
          <div className="row g-4 g-lg-5">
            {/* Left: contact cards */}
            <div className="col-lg-5">
              <div className="contact-card">
                <div className="contact-icon">
                  <FaPhoneAlt />
                </div>
                <div className="contact-info">
                  <h3>Call Us</h3>
                  {siteConfig.phones.map((phone) => (
                    <a key={phone} href={`tel:+91${phone}`}>
                      +91 {phone}
                    </a>
                  ))}
                </div>
              </div>

              {siteConfig.email && (
                <div className="contact-card">
                  <div className="contact-icon">
                    <FaEnvelope />
                  </div>
                  <div className="contact-info">
                    <h3>Email Us</h3>
                    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                  </div>
                </div>
              )}

              {siteConfig.locations.map((place) => (
                <div key={place.name} className="contact-card">
                  <div className="contact-icon">
                    <FaMapMarkerAlt />
                  </div>
                  <div className="contact-info">
                    <h3>{place.name} Branch</h3>
                    <p>{place.address}</p>
                    <a
                      href={directionsLink(place)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-directions"
                    >
                      <FaDirections /> Get Directions
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: form */}
            <div className="col-lg-7">
              <div className="contact-form-box">
                <h2>Send Us a Message</h2>
                <p className="contact-form-note">
                  Fields marked * are required.
                </p>

                {submitted && (
                  <div className="form-success" role="status">
                    Your details look good. The form is not connected to the
                    server yet, so nothing was sent. Please call us for now.
                  </div>
                )}

                {/* noValidate: we show our own messages instead of the browser's */}
                <form onSubmit={handleSubmit} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="name">Your Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={values.name}
                        onChange={handleChange}
                        className={errors.name ? "has-error" : ""}
                        autoComplete="name"
                      />
                      {errors.name && <span className="field-error">{errors.name}</span>}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="phone">Mobile Number *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={values.phone}
                        onChange={handleChange}
                        className={errors.phone ? "has-error" : ""}
                        autoComplete="tel"
                      />
                      {errors.phone && <span className="field-error">{errors.phone}</span>}
                    </div>

                    <div className="col-12">
                      <label htmlFor="email">Email (optional)</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={handleChange}
                        className={errors.email ? "has-error" : ""}
                        autoComplete="email"
                      />
                      {errors.email && <span className="field-error">{errors.email}</span>}
                    </div>

                    <div className="col-12">
                      <label htmlFor="message">Message *</label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        value={values.message}
                        onChange={handleChange}
                        className={errors.message ? "has-error" : ""}
                      />
                      {errors.message && <span className="field-error">{errors.message}</span>}
                    </div>

                    <div className="col-12">
                      <button type="submit" className="btn-primary-custom contact-submit">
                        <FaPaperPlane /> Send Message
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Map ===== */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-title">
            <h2>Find Us on the Map</h2>
            <p>Choose a branch to see its location.</p>
          </div>

          <div className="map-tabs" role="group" aria-label="Choose a branch">
            {siteConfig.locations.map((place, index) => (
              <button
                key={place.name}
                className={index === mapIndex ? "map-tab active" : "map-tab"}
                onClick={() => setMapIndex(index)}
              >
                {place.name}
              </button>
            ))}
          </div>

          <div className="map-frame">
            <iframe
              key={mapIndex}
              title={`Map of ${siteConfig.locations[mapIndex].name} branch`}
              src={embedLink(siteConfig.locations[mapIndex])}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Prefer to Talk?"
        text="Call us and we will answer your questions about batches and admission."
      />
    </>
  );
}

export default Contact;