import {
  FaUserTie,
  FaUsers,
  FaClipboardCheck,
  FaQuestionCircle,
  FaChartLine,
  FaSnowflake,
} from "react-icons/fa";

import "../../styles/WhyChooseUs.css";

const reasons = [
  {
    icon: <FaUserTie />,
    title: "22+ Years of Experience",
    text: "Learn from Tayade Sir, who has taught Mathematics for over two decades.",
  },
  {
    icon: <FaUsers />,
    title: "Small Batches",
    text: "Fewer students per batch means more personal attention for everyone.",
  },
  {
    icon: <FaClipboardCheck />,
    title: "Regular Tests",
    text: "Weekly and regular tests keep preparation on track.",
  },
  {
    icon: <FaQuestionCircle />,
    title: "Doubt-Solving Sessions",
    text: "No question is left unanswered before the next lesson.",
  },
  {
    icon: <FaChartLine />,
    title: "Progress Reports",
    text: "Clear reports help students and parents see real improvement.",
  },
  {
    icon: <FaSnowflake />,
    title: "Comfortable Classrooms",
    text: "AC rooms, drinking water, washroom and CCTV at the Gadge Nagar branch.",
  },
];

function WhyChooseUs() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <h2>Why Choose Us</h2>
          <p>Everything a student needs to learn well and score well.</p>
        </div>

        <div className="row g-4">
          {reasons.map((item) => (
            <div key={item.title} className="col-12 col-md-6 col-lg-4">
              <div className="reason-card">
                <div className="reason-icon">{item.icon}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;