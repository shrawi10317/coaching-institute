import {
  FaCheckCircle,
  FaBullseye,
  FaEye,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaDirections,
  FaUserTie,
} from "react-icons/fa";

import PageHeader from "../components/common/PageHeader";
import CtaBanner from "../components/common/CtaBanner";
import siteConfig from "../utils/siteConfig";
import { directionsLink } from "../utils/mapLinks";
import "../styles/About.css";

// Leave "" to show the placeholder.
// When you have a photo, use a path like "/images/about/tayade-sir.jpg"
const teacherPhoto = "";

// // Builds a Google Maps search link from an address
// const mapLink = (address) =>
//   `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
//     `${siteConfig.name} ${address}`
//   )}`;

function About() {
  return (
    <>
      <PageHeader
        title="About Us"
        subtitle="Strong concepts, regular practice and personal attention."
      />

      {/* ===== Our Story ===== */}
      <section className="section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-7">
              <h2 className="about-heading">Our Story</h2>
              <p>
                {siteConfig.name} helps students of Mathematics, 11th and 12th
                boards, MHT-CET and JEE Mains build strong concepts and the
                confidence to use them in exams.
              </p>
              <p>
                Led by Tayade Sir, who has over 22 years of teaching
                experience, we keep our batches small so that every student
                gets attention. Regular tests, doubt-solving sessions and
                progress reports show students and parents exactly where they
                stand.
              </p>
            </div>

            <div className="col-lg-5">
              <div className="about-points">
                <h3>What You Can Expect</h3>
                <ul>
                  {siteConfig.highlights.map((item) => (
                    <li key={item}>
                      <FaCheckCircle /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Mission and Vision ===== */}
      <section className="section section-soft">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="mv-card">
                <div className="mv-icon">
                  <FaBullseye />
                </div>
                <h3>Our Mission</h3>
                <p>
                  To teach every concept clearly, give students regular
                  practice and personal guidance, and help them score their
                  best in board and entrance exams.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="mv-card">
                <div className="mv-icon">
                  <FaEye />
                </div>
                <h3>Our Vision</h3>
                <p>
                  To be a trusted place in Amravati where students learn with
                  understanding, not just memorising, and grow into confident
                  problem solvers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Meet the teacher ===== */}
      <section className="section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-md-5 col-lg-4">
              <div className="teacher-photo">
                {teacherPhoto ? (
                  <img src={teacherPhoto} alt="Tayade Sir" />
                ) : (
                  <div className="teacher-placeholder">
                    <FaUserTie />
                    <span>TS</span>
                  </div>
                )}
              </div>
            </div>

            <div className="col-md-7 col-lg-8">
              <span className="about-label">Meet Your Teacher</span>
              <h2 className="about-heading">Tayade Sir</h2>
              <p className="teacher-role">
                Mathematics Faculty, 22+ years of experience
              </p>
              <p>
                Tayade Sir focuses on clear concepts first, then practice. His
                classes cover 11th and 12th board Mathematics, MHT-CET and JEE
                Mains, with regular tests and doubt-solving so no topic is left
                behind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Branches ===== */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-title">
            <h2>Our Branches</h2>
            <p>Two convenient locations in Amravati.</p>
          </div>

          <div className="row g-4 justify-content-center">
            {siteConfig.locations.map((place) => (
              <div key={place.name} className="col-md-6">
                <div className="branch-card">
                  <h3>
                    <FaMapMarkerAlt /> {place.name}
                  </h3>
                  <p>{place.address}</p>

                  {/* Amenities were given for the Gadge Nagar branch only */}
                  {place.name === "Gadge Nagar" && (
                    <div className="branch-tags">
                      {siteConfig.amenities.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  )}

                  <div className="branch-actions">
                    <a
                     href={directionsLink(place)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-custom"
                    >
                      <FaDirections /> Get Directions
                    </a>
                    <a
                      href={`tel:+91${siteConfig.phones[0]}`}
                      className="btn-outline-custom"
                    >
                      <FaPhoneAlt /> Call
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

export default About;