import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBook,
  FaChalkboardTeacher,
  FaTrophy,
  FaImages,
  FaEnvelopeOpenText,
} from "react-icons/fa";

import api from "../../services/api";

function Dashboard() {
  const [counts, setCounts] = useState(null);
  const [enquiryStats, setEnquiryStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    // Run all requests at the same time and wait for all of them
    Promise.all([
      api.get("/courses"),
      api.get("/faculty"),
      api.get("/results"),
      api.get("/gallery"),
      api.get("/enquiries/stats"),
    ])
      .then(([courses, faculty, results, gallery, enquiries]) => {
        setCounts({
          courses: courses.data.count,
          faculty: faculty.data.count,
          results: results.data.count,
          gallery: gallery.data.count,
        });
        setEnquiryStats(enquiries.data.data);
      })
      .catch(() => setError("Could not load dashboard data."));
  }, []);

  if (error) return <div className="admin-error">{error}</div>;
  if (!counts || !enquiryStats) return <p className="admin-muted">Loading...</p>;

  const cards = [
    { label: "Courses", value: counts.courses, icon: <FaBook />, to: "/admin/courses" },
    { label: "Faculty", value: counts.faculty, icon: <FaChalkboardTeacher />, to: "/admin/faculty" },
    { label: "Results", value: counts.results, icon: <FaTrophy />, to: "/admin/results" },
    { label: "Gallery Items", value: counts.gallery, icon: <FaImages />, to: "/admin/gallery" },
    { label: "Enquiries", value: enquiryStats.total, icon: <FaEnvelopeOpenText />, to: "/admin/enquiries" },
  ];

  return (
    <>
      <h1 className="admin-title">Dashboard</h1>

      <div className="stat-grid">
        {cards.map((c) => (
          <Link key={c.label} to={c.to} className="stat-card">
            <div className="stat-icon">{c.icon}</div>
            <div>
              <strong>{c.value}</strong>
              <span>{c.label}</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="admin-card">
        <h2>Enquiry Status</h2>
        <div className="status-row">
          <span className="badge badge-pending">Pending: {enquiryStats.Pending}</span>
          <span className="badge badge-contacted">Contacted: {enquiryStats.Contacted}</span>
          <span className="badge badge-admitted">Admitted: {enquiryStats.Admitted}</span>
          <span className="badge badge-rejected">Rejected: {enquiryStats.Rejected}</span>
        </div>
      </div>
    </>
  );
}

export default Dashboard;