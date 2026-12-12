import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight, FaArrowRight } from "react-icons/fa";

import siteConfig from "../../utils/siteConfig";
import "../../styles/HeroSlider.css";

// Edit this list to change the photos, text and buttons of each slide
const slides = [
  {
    image: "/images/hero/class1.jpg",
    badge: siteConfig.tagline,
    title: "Build Strong Concepts. Score Higher.",
    text: "Expert Mathematics coaching with 22+ years of teaching experience, led by Tayade Sir.",
    primary: { label: "Admission Enquiry", to: "/admission" },
    secondary: { label: "View Courses", to: "/courses" },
  },
  {
    image: "/images/hero/class2.jpg",
    badge: "MHT-CET & JEE Mains",
    title: "Crack Entrance Exams with Confidence",
    text: "Focused preparation for MHT-CET and JEE Mains with regular practice and expert guidance.",
    primary: { label: "Explore Courses", to: "/courses" },
    secondary: { label: "Meet Our Faculty", to: "/faculty" },
  },
  {
    image: "/images/hero/class3.jpg",
    badge: "11th & 12th Board Preparation",
    title: "Small Batches. Personal Attention.",
    text: "Every student gets individual care, weekly tests, doubt-solving sessions and progress reports.",
    primary: { label: "Book Your Seat", to: "/admission" },
    secondary: { label: "About Us", to: "/about" },
  },
  {
    image: "/images/hero/class4.jpg",
    badge: "Two Branches in Amravati",
    title: "Visit Us at Gadge Nagar or Rajapeth",
    text: "Comfortable AC classrooms with CCTV, drinking water and a calm study environment.",
    primary: { label: "Contact Us", to: "/contact" },
    secondary: { label: "See Results", to: "/results" },
  },
];

function HeroSlider() {
  // current = index of the slide being shown (0 is the first slide)
  const [current, setCurrent] = useState(0);
  // paused = true while the mouse is over the slider
  const [paused, setPaused] = useState(false);

  const goNext = () => setCurrent((prev) => (prev + 1) % slides.length);
  const goPrev = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  // Auto-play: move to the next slide every 5 seconds.
  // "current" is in the list so the timer restarts after a manual click.
  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    // Cleanup: stop the old timer before a new one starts
    return () => clearInterval(timer);
  }, [paused, current]);

  return (
    <section
      className="hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.image}
          className={index === current ? "slide active" : "slide"}
          aria-hidden={index !== current}
        >
          {/* Background photo (hidden if the file is missing) */}
          <img
            className="slide-image"
            src={slide.image}
            alt=""
            onError={(e) => (e.target.style.display = "none")}
          />

          {/* Dark overlay so the text is easy to read */}
          <div className="slide-overlay"></div>

          {/* Text and buttons */}
          <div className="container slide-content-wrap">
            <div className="slide-content">
              <span className="slide-badge">{slide.badge}</span>
              <h1>{slide.title}</h1>
              <p>{slide.text}</p>
              <div className="slide-buttons">
                <Link to={slide.primary.to} className="btn-primary-custom">
                  {slide.primary.label} <FaArrowRight />
                </Link>
                <Link to={slide.secondary.to} className="btn-light-custom">
                  {slide.secondary.label}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Previous / Next arrows */}
      <button className="slider-arrow prev" onClick={goPrev} aria-label="Previous slide">
        <FaChevronLeft />
      </button>
      <button className="slider-arrow next" onClick={goNext} aria-label="Next slide">
        <FaChevronRight />
      </button>

      {/* Dots */}
      <div className="slider-dots">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            className={index === current ? "dot active" : "dot"}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroSlider;