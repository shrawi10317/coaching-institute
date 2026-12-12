import {
  FaBookOpen,
  FaClock,
  FaUserGraduate,
  FaAward,
  FaPhoneAlt,
  FaUserTie,
} from "react-icons/fa";

import siteConfig from "../../utils/siteConfig";
import "../../styles/FacultyCard.css";

// "teacher" is a prop: one faculty object from the list
function FacultyCard({ teacher }) {
  return (
    <article className="faculty-card">
      <div className="faculty-photo">
        {teacher.image ? (
          <img
            src={teacher.image}
            alt={teacher.name}
            onError={(e) => (e.target.style.display = "none")}
          />
        ) : (
          <div className="faculty-placeholder">
            <FaUserTie />
            <span>{teacher.initials}</span>
          </div>
        )}
      </div>

      <div className="faculty-body">
        <h3>{teacher.name}</h3>
        <p className="faculty-role">{teacher.designation}</p>

        <dl className="faculty-info">
          <div>
            <dt>
              <FaBookOpen /> Subject
            </dt>
            <dd>{teacher.subject}</dd>
          </div>
          <div>
            <dt>
              <FaClock /> Experience
            </dt>
            <dd>{teacher.experience}</dd>
          </div>
          <div>
            <dt>
              <FaUserGraduate /> Classes
            </dt>
            <dd>{teacher.classes}</dd>
          </div>
          {teacher.qualification && (
            <div>
              <dt>
                <FaAward /> Qualification
              </dt>
              <dd>{teacher.qualification}</dd>
            </div>
          )}
        </dl>

        <p className="faculty-bio">{teacher.bio}</p>

        <a
          href={`tel:+91${siteConfig.phones[0]}`}
          className="btn-outline-custom faculty-call"
        >
          <FaPhoneAlt /> Call the Institute
        </a>
      </div>
    </article>
  );
}

export default FacultyCard;