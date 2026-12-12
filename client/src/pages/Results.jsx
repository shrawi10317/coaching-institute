import PageHeader from "../components/common/PageHeader";
import ResultCard from "../components/common/ResultCard";
import CtaBanner from "../components/common/CtaBanner";
import resultsData from "../utils/resultsData";
import "../styles/Results.css";

function Results() {
  return (
    <>
      <PageHeader
        title="Our Results"
        subtitle="Proud moments of our students."
      />

      <section className="section">
        <div className="container">
          {/* justify-content-center keeps a single card in the middle */}
          <div className="row g-4 justify-content-center">
            {resultsData.map((result) => (
              <div key={result._id} className="col-12 col-sm-6 col-lg-4 col-xl-3">
                <ResultCard result={result} />
              </div>
            ))}
          </div>

          {resultsData.length === 0 && (
            <p className="text-center text-muted">Results coming soon.</p>
          )}
        </div>
      </section>

      <CtaBanner
        title="Be Our Next Success Story"
        text="Join a batch and prepare with regular tests and personal guidance."
      />
    </>
  );
}

export default Results;