import { Link } from "react-router-dom";
import {
  FaUserGraduate,
  FaUsers,
  FaClipboardCheck,
  FaQuestionCircle,
  FaPhoneAlt,
  FaArrowRight,
} from "react-icons/fa";

import siteConfig from "../../utils/siteConfig";
import "../../styles/CourseCard.css";

function CourseCard({ course }) {
  return (
    <article className="course-card">
      {/* Banner: big class label, or a real photo if the course has one */}
      <div className="course-banner">
        <span className="course-label">{course.label}</span>
        {course.image && (
          <img
            src={course.image}
            alt=""
            onError={(e) => (e.target.style.display = "none")}
          />
        )}
        <span className="course-tag">{course.category}</span>
      </div>

      <div className="course-body">
        <h3>{course.title}</h3>
        <p className="course-desc">{course.description}</p>

        {/* Info table */}
        <dl className="course-info">
          <div>
            <dt>
              <FaUserGraduate /> Class
            </dt>
            <dd>{course.level}</dd>
          </div>
          <div>
            <dt>
              <FaUsers /> Batch
            </dt>
            <dd>{course.batch}</dd>
          </div>
          <div>
            <dt>
              <FaClipboardCheck /> Tests
            </dt>
            <dd>{course.tests}</dd>
          </div>
          <div>
            <dt>
              <FaQuestionCircle /> Doubts
            </dt>
            <dd>Doubt-solving</dd>
          </div>
        </dl>

        {/* Syllabus */}
        <h4 className="course-subhead">Topics Covered</h4>
        <ul className="course-topics">
          {course.topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>

        {/* Actions */}
        <div className="course-actions">
          <Link
            to={`/admission?course=${encodeURIComponent(course.title)}`}
            className="btn-primary-custom course-enquire"
          >
            Enquire Now <FaArrowRight />
          </Link>
          <a
            href={`tel:+91${siteConfig.phones[0]}`}
            className="course-call"
            aria-label="Call the institute"
          >
            <FaPhoneAlt />
          </a>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;