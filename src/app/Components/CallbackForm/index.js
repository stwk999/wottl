import React, { useState } from "react";
import "./CallbackForm.css";

const CallbackForm = ({ setCallbackForm }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [projectDescription, setProjectDescription] = useState("");

  // States for submission status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const interestOptions = [
    "Content Creation",
    "Performance Marketing",
    "SEO and Organic Growth",
    "Brand Identity & Design",
    "Social Media Management",
  ];

  // Toggle interest helper
  const toggleInterest = (interest) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((item) => item !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    // Use FormData to gather inputs
    const formData = new FormData(e.target);

    try {
      const response = await fetch("https://formspree.io/f/xeoelypg", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        console.log("Form submitted successfully");
        setSubmitted(true);
      } else {
        const data = await response.json();
        console.error("Form error:", data.errors);
        setErrorMessage("There was an error submitting the form. Please try again.");
      }
    } catch (err) {
      console.error("Network error:", err);
      setErrorMessage("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // If the form has been submitted successfully, show a success message
  if (submitted) {
    return (
      <div className="callback-form-container">
        <div className="success-message">
          <div className="success-header">
            <h2>Thank You!</h2>
            <div className="close-icon" onClick={() => setCallbackForm(false)}>
              &#10005;
            </div>
          </div>
          <p>Your response has been recorded successfully.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="callback-form-container">
      <form className="callback-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <div className="Form-title">
            Hey! Tell us
            <br />
            all the things
          </div>
          <div className="close-icon" onClick={() => setCallbackForm(false)}>
            &#10005;
          </div>
        </div>

        {/* Name & Email Fields */}
        <div className="name-and-email">
          <div className="input-field">
            <label className="callback-form-labels" htmlFor="name">
              Name:
            </label>
            <input
              type="text"
              className="text-input"
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              required
            />
          </div>
          <div className="input-field">
            <label className="callback-form-labels" htmlFor="email">
              Email:
            </label>
            <input
              type="email"
              className="text-input"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email"
              required
            />
          </div>
        </div>

        {/* Interests */}
        <div className="interested-in-section">
          <label className="callback-form-labels">I&apos;m interested in:</label>
          <div className="tiles">
            {interestOptions.map((interest, index) => (
              <div
                key={index}
                className={`tile ${
                  selectedInterests.includes(interest) ? "selected" : ""
                }`}
                onClick={() => toggleInterest(interest)}
              >
                {interest}
              </div>
            ))}
          </div>

          {/* Hidden inputs for selected interests */}
          {selectedInterests.map((interest, index) => (
            <input
              key={index}
              type="hidden"
              name="interestedIn[]"
              value={interest}
            />
          ))}
        </div>

        {/* Project Description */}
        <div className="about-your-project-input">
          <label className="callback-form-labels" htmlFor="projectDescription">
            Tell us about your project:
          </label>
          <textarea
            id="projectDescription"
            className="description-text-input"
            name="projectDescription"
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
            placeholder="Hello! Describe what you're looking for?"
            rows="5"
          />
        </div>

        {/* Display error message if submission fails */}
        {errorMessage && (
          <div className="error-message" style={{ color: "red" }}>
            {errorMessage}
          </div>
        )}

        {/* Submit / Close Buttons */}
        <div className="form-buttons">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CallbackForm;
