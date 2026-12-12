import { useState } from "react";

import PageHeader from "../components/common/PageHeader";
import CourseCard from "../components/common/CourseCard";
import CtaBanner from "../components/common/CtaBanner";
import coursesData from "../utils/coursesData";
import "../styles/Courses.css";

function Courses() {
  // selected remembers which filter button is active
  const [selected, setSelected] = useState("All");

  // Build the button list from the data: "All" plus each unique category
  const categories = ["All", ...new Set(coursesData.map((c) => c.category))];

  // Keep only the courses that match the selected button
  const visibleCourses =
    selected === "All"
      ? coursesData
      : coursesData.filter((course) => course.category === selected);

  return (
    <>
      <PageHeader
        title="Our Courses"
        subtitle="Board and entrance exam preparation in Mathematics."
      />

      <section className="section">
        <div className="container">
          {/* Filter buttons */}
          <div className="course-filters" role="group" aria-label="Filter courses">
            {categories.map((category) => (
              <button
                key={category}
                className={category === selected ? "filter-btn active" : "filter-btn"}
                onClick={() => setSelected(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Course cards */}
          <div className="row g-4">
            {visibleCourses.map((course) => (
               <div key={course._id} className="col-12 col-md-6 col-xl-3">
                <CourseCard course={course} />
              </div>
            ))}
          </div>

          {visibleCourses.length === 0 && (
            <p className="text-center text-muted">No courses found.</p>
          )}
        </div>
      </section>

      <CtaBanner
        title="Not Sure Which Course Is Right for You?"
        text="Talk to us and we will guide you to the right batch."
      />
    </>
  );
}

export default Courses;