import siteConfig from "../../utils/siteConfig";
import "../../styles/StatsStrip.css";

// Edit these numbers anytime. Only use figures that are true for the institute.
const stats = [
  { value: "22+", label: "Years of Experience" },
  { value: siteConfig.locations.length, label: "Branches in Amravati" },
  { value: "Small", label: "Batch Sizes" },
  { value: "Weekly", label: "Tests and Reports" },
];

function StatsStrip() {
  return (
    <section className="stats-strip">
      <div className="container">
        <div className="row g-3">
          {stats.map((item) => (
            <div key={item.label} className="col-6 col-lg-3">
              <div className="stat-item">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsStrip;