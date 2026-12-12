import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaPhoneAlt, FaCheckCircle, FaPaperPlane } from "react-icons/fa";

import PageHeader from "../components/common/PageHeader";
import siteConfig from "../utils/siteConfig";
import coursesData from "../utils/coursesData";
import "../styles/Admission.css";

// Edit this list to match the classes you accept
const classOptions = ["10th", "11th", "12th", "12th pass / Repeater", "Other"];

// Checks the form and returns an object of error messages.
// An empty object means "no errors".
function validate(values) {
  const errors = {};

  if (values.studentName.trim().length < 2) {
    errors.studentName = "Please enter the student's name.";
  }
  if (!values.studentClass) {
    errors.studentClass = "Please select a class.";
  }
  if (!values.course) {
    errors.course = "Please select a course.";
  }
  if (!values.branch) {
    errors.branch = "Please select a branch.";
  }
  if (values.parentName.trim().length < 2) {
    errors.parentName = "Please enter the parent's name.";
  }
  // Indian mobile number: 10 digits starting with 6, 7, 8 or 9
  if (!/^[6-9]\d{9}$/.test(values.phone.trim())) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }
  // Email is optional, but if typed it must look correct
  if (values.email.trim() && !/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
}

function Admission() {
  // Reads ?course=... from the address bar (set by the Enquire Now button)
  const [searchParams] = useSearchParams();
  const courseFromLink = searchParams.get("course") || "";

  // Only pre-select the course if it matches a real course title
  const startCourse = coursesData.some((c) => c.title === courseFromLink)
    ? courseFromLink
    : "";

  const emptyForm = {
    studentName: "",
    studentClass: "",
    course: startCourse,
    branch: "",
    parentName: "",
    phone: "",
    email: "",
    note: "",
  };

  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Runs on every change: updates the matching field
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stops the browser from reloading the page

    const foundErrors = validate(values);
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length === 0) {
      // TEMPORARY: in Phase 5 we send the data to the server here with Axios.
      setSubmitted(true);
      setValues({ ...emptyForm, course: "" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Small helper so every field shows its error the same way
  const fieldClass = (name) => (errors[name] ? "has-error" : "");

  return (
    <>
      <PageHeader
        title="Admission Enquiry"
        subtitle="Share your details and we will get back to you."
      />

      <section className="section">
        <div className="container">
          <div className="row g-4 g-lg-5">
            {/* ===== Form ===== */}
            <div className="col-lg-8 order-2 order-lg-1">
              <div className="adm-form-box">
                <h2>Enquiry Form</h2>
                <p className="adm-note">Fields marked * are required.</p>

                {submitted && (
                  <div className="adm-success" role="status">
                    Your details look good. The form is not connected to the
                    server yet, so nothing was sent. Please call us for now.
                  </div>
                )}

                {/* noValidate: we show our own messages instead of the browser's */}
                <form onSubmit={handleSubmit} noValidate>
                  {/* --- Student --- */}
                  <h3 className="adm-group">Student Details</h3>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="studentName">Student Name *</label>
                      <input
                        id="studentName"
                        name="studentName"
                        type="text"
                        value={values.studentName}
                        onChange={handleChange}
                        className={fieldClass("studentName")}
                      />
                      {errors.studentName && (
                        <span className="field-error">{errors.studentName}</span>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="studentClass">Current Class *</label>
                      <select
                        id="studentClass"
                        name="studentClass"
                        value={values.studentClass}
                        onChange={handleChange}
                        className={fieldClass("studentClass")}
                      >
                        <option value="">Select class</option>
                        {classOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.studentClass && (
                        <span className="field-error">{errors.studentClass}</span>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="course">Course *</label>
                      <select
                        id="course"
                        name="course"
                        value={values.course}
                        onChange={handleChange}
                        className={fieldClass("course")}
                      >
                        <option value="">Select course</option>
                        {coursesData.map((course) => (
                          <option key={course._id} value={course.title}>
                            {course.title}
                          </option>
                        ))}
                      </select>
                      {errors.course && (
                        <span className="field-error">{errors.course}</span>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="branch">Preferred Branch *</label>
                      <select
                        id="branch"
                        name="branch"
                        value={values.branch}
                        onChange={handleChange}
                        className={fieldClass("branch")}
                      >
                        <option value="">Select branch</option>
                        {siteConfig.locations.map((place) => (
                          <option key={place.name} value={place.name}>
                            {place.name}
                          </option>
                        ))}
                      </select>
                      {errors.branch && (
                        <span className="field-error">{errors.branch}</span>
                      )}
                    </div>
                  </div>

                  {/* --- Parent --- */}
                  <h3 className="adm-group">Parent / Guardian Details</h3>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="parentName">Parent's Name *</label>
                      <input
                        id="parentName"
                        name="parentName"
                        type="text"
                        value={values.parentName}
                        onChange={handleChange}
                        className={fieldClass("parentName")}
                      />
                      {errors.parentName && (
                        <span className="field-error">{errors.parentName}</span>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="phone">Mobile Number *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={values.phone}
                        onChange={handleChange}
                        className={fieldClass("phone")}
                        autoComplete="tel"
                      />
                      {errors.phone && (
                        <span className="field-error">{errors.phone}</span>
                      )}
                    </div>

                    <div className="col-12">
                      <label htmlFor="email">Email (optional)</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={handleChange}
                        className={fieldClass("email")}
                        autoComplete="email"
                      />
                      {errors.email && (
                        <span className="field-error">{errors.email}</span>
                      )}
                    </div>

                    <div className="col-12">
                      <label htmlFor="note">Anything else? (optional)</label>
                      <textarea
                        id="note"
                        name="note"
                        rows="4"
                        value={values.note}
                        onChange={handleChange}
                        placeholder="For example: preferred timing, or a question about the batch"
                      />
                    </div>

                    <div className="col-12">
                      <button type="submit" className="btn-primary-custom adm-submit">
                        <FaPaperPlane /> Submit Enquiry
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* ===== Side panel ===== */}
            <div className="col-lg-4 order-1 order-lg-2">
              <aside className="adm-side">
                <h3>Prefer to Call?</h3>
                <p>Speak to us directly about batches, timings and fees.</p>
                {siteConfig.phones.map((phone) => (
                  <a key={phone} href={`tel:+91${phone}`} className="adm-phone">
                    <FaPhoneAlt /> +91 {phone}
                  </a>
                ))}

                <h3 className="adm-side-sub">Why Enquire With Us</h3>
                <ul>
                  {siteConfig.highlights.map((item) => (
                    <li key={item}>
                      <FaCheckCircle /> {item}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Admission;