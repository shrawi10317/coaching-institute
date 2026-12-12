import { Link } from "react-router-dom";
import {
  FaSquareRootAlt,
  FaBookOpen,
  FaPencilAlt,
  FaRocket,
  FaArrowRight,
} from "react-icons/fa";

import "../../styles/FocusAreas.css";

// Edit the text freely. Later, these cards will load from the database.
const areas = [
  {
    icon: <FaSquareRootAlt />,
    title: "Mathematics",
    text: "Concept-based teaching that builds strong fundamentals and problem-solving speed.",
  },
  {
    icon: <FaBookOpen />,
    title: "11th & 12th Boards",
    text: "Complete board syllabus coverage with regular tests and revision.",
  },
  {
    icon: <FaPencilAlt />,
    title: "MHT-CET",
    text: "Focused practice and exam strategy for the Maharashtra entrance exam.",
  },
  {
    icon: <FaRocket />,
    title: "JEE Mains",
    text: "Advanced problem solving and doubt-clearing sessions for JEE aspirants.",
  },
];

function FocusAreas() {
  return (
    <section className="section section-soft">
      <div className="container">
        <div className="section-title">
          <h2>What We Teach</h2>
          <p>Focused coaching for board exams and entrance exams.</p>
        </div>

        <div className="row g-4">
          {areas.map((area) => (
            <div key={area.title} className="col-12 col-sm-6 col-lg-3">
              <div className="area-card">
                <div className="area-icon">{area.icon}</div>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
                <Link to="/courses" className="area-link">
                  Learn more <FaArrowRight />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FocusAreas;