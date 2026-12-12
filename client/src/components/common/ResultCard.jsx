import { FaUserGraduate, FaTrophy } from "react-icons/fa";

import "../../styles/ResultCard.css";

// "result" is a prop: one result object from the list
function ResultCard({ result }) {
  return (
    <article className="result-card">
      {result.isSample && <span className="result-sample">Sample</span>}

      {/* Round photo, or a placeholder when there is no image */}
      <div className="result-photo">
        {result.image ? (
          <img
            src={result.image}
            alt={result.studentName}
            onError={(e) => (e.target.style.display = "none")}
          />
        ) : (
          <FaUserGraduate />
        )}
      </div>

      <h3>{result.studentName}</h3>
      <p className="result-exam">{result.exam}</p>

      <div className="result-score">
        <FaTrophy />
        <strong>{result.score}</strong>
      </div>

      <p className="result-year">Batch of {result.year}</p>
    </article>
  );
}

export default ResultCard;