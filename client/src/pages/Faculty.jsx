import PageHeader from "../components/common/PageHeader";
import FacultyCard from "../components/common/FacultyCard";
import CtaBanner from "../components/common/CtaBanner";
import facultyData from "../utils/facultyData";
import "../styles/Faculty.css";

function Faculty() {
  return (
    <>
      <PageHeader
        title="Our Faculty"
        subtitle="Experienced teaching, personal attention."
      />

      <section className="section">
        <div className="container">
          {/* justify-content-center keeps a single card in the middle */}
          <div className="row g-4 justify-content-center">
            {facultyData.map((teacher) => (
              <div
                key={teacher._id}
                className="col-12 col-sm-8 col-md-6 col-lg-4"
              >
                <FacultyCard teacher={teacher} />
              </div>
            ))}
          </div>

          {facultyData.length === 0 && (
            <p className="text-center text-muted">
              Faculty details coming soon.
            </p>
          )}
        </div>
      </section>

      <CtaBanner
        title="Learn From Experienced Teachers"
        text="Visit a branch or call us to know more about batches and timings."
      />
    </>
  );
}

export default Faculty;