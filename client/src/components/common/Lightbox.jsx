import { useEffect } from "react";
import { FaTimes, FaChevronLeft, FaChevronRight, FaImage } from "react-icons/fa";

import "../../styles/Lightbox.css";

// Props:
//   item    = the photo being shown
//   onClose, onPrev, onNext = functions given by the page
//   position = text like "3 / 8"
function Lightbox({ item, position, onClose, onPrev, onNext }) {
  // Keyboard support + stop the page behind from scrolling
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    // Cleanup: runs when the viewer closes
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <button className="lightbox-close" onClick={onClose} aria-label="Close">
        <FaTimes />
      </button>

      <button
        className="lightbox-arrow prev"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous photo"
      >
        <FaChevronLeft />
      </button>

      {/* stopPropagation: clicking the photo itself must not close the viewer */}
      <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
        {item.image ? (
          <img src={item.image} alt={item.title} />
        ) : (
          <div className="lightbox-placeholder">
            <FaImage />
            <span>Photo coming soon</span>
          </div>
        )}
        <figcaption>
          {item.title} <span>{position}</span>
        </figcaption>
      </figure>

      <button
        className="lightbox-arrow next"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next photo"
      >
        <FaChevronRight />
      </button>
    </div>
  );
}

export default Lightbox;