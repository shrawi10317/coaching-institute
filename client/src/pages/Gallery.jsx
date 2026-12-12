import { useState, useCallback } from "react";
import { FaImage, FaSearchPlus } from "react-icons/fa";

import PageHeader from "../components/common/PageHeader";
import Lightbox from "../components/common/Lightbox";
import CtaBanner from "../components/common/CtaBanner";
import galleryData from "../utils/galleryData";
import "../styles/Gallery.css";

function Gallery() {
  // selected = active filter button
  const [selected, setSelected] = useState("All");
  // activeIndex = which photo is open in the viewer (null means closed)
  const [activeIndex, setActiveIndex] = useState(null);

  const categories = ["All", ...new Set(galleryData.map((g) => g.category))];

  const visibleItems =
    selected === "All"
      ? galleryData
      : galleryData.filter((item) => item.category === selected);

  // useCallback keeps these functions stable, so the viewer's keyboard
  // listener is not re-created on every render
  const closeViewer = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(
    () =>
      setActiveIndex((i) => (i - 1 + visibleItems.length) % visibleItems.length),
    [visibleItems.length]
  );

  const showNext = useCallback(
    () => setActiveIndex((i) => (i + 1) % visibleItems.length),
    [visibleItems.length]
  );

  const changeFilter = (category) => {
    setSelected(category);
    setActiveIndex(null);
  };

  return (
    <>
      <PageHeader
        title="Gallery"
        subtitle="A look at life at our institute."
      />

      <section className="section">
        <div className="container">
          {/* Filter buttons */}
          <div className="gallery-filters" role="group" aria-label="Filter photos">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  category === selected
                    ? "gallery-filter-btn active"
                    : "gallery-filter-btn"
                }
                onClick={() => changeFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Photo tiles */}
          <div className="row g-3 g-md-4">
            {visibleItems.map((item, index) => (
              <div key={item._id} className="col-6 col-md-4 col-lg-3">
                <button
                  className="gallery-tile"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Open ${item.title}`}
                >
                  {item.image ? (
                    <img src={item.image} alt={item.title} loading="lazy" />
                  ) : (
                    <div className="gallery-placeholder">
                      <FaImage />
                      <span className="gallery-sample">Sample</span>
                    </div>
                  )}

                  <div className="gallery-hover">
                    <FaSearchPlus />
                  </div>
                  <div className="gallery-caption">{item.title}</div>
                </button>
              </div>
            ))}
          </div>

          {visibleItems.length === 0 && (
            <p className="text-center text-muted">Photos coming soon.</p>
          )}
        </div>
      </section>

      <CtaBanner
        title="Come and See Us in Person"
        text="Visit a branch to meet the teacher and see our classrooms."
      />

      {/* The viewer is drawn only while a photo is open */}
      {activeIndex !== null && visibleItems[activeIndex] && (
        <Lightbox
          item={visibleItems[activeIndex]}
          position={`${activeIndex + 1} / ${visibleItems.length}`}
          onClose={closeViewer}
          onPrev={showPrev}
          onNext={showNext}
        />
      )}
    </>
  );
}

export default Gallery;