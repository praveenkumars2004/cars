import React, { useState } from 'react';
import axios from 'axios';
import './contactform.css';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    age: '',
    message: ''
  });

  const [errors, setErrors] = useState({ age: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Age validation
    if (name === "age") {
      if (value === "" || isNaN(value)) {
        setErrors((prev) => ({ ...prev, age: 'Invalid age! Must be a number.' }));
      } else {
        setErrors((prev) => ({ ...prev, age: '' }));
      }
    }

    // Email validation
    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        setErrors((prev) => ({ ...prev, email: 'Invalid email address!' }));
      } else {
        setErrors((prev) => ({ ...prev, email: '' }));
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // **Updated handleSubmit with Axios**
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (errors.age || errors.email || formData.age === "") {
      alert("Please fix errors before submitting!");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/contact", formData); // backend endpoint (change if needed)
      setSubmitted(true);
    } catch (err) {
      alert("Oops!  Try again.");
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      mobile: '',
      email: '',
      age: '',
      message: ''
    });
    setErrors({ age: '', email: '' });
    setSubmitted(false);
  };

  return (
    <div className="contact-form-container" id="contact">
      <h2>Contact Us</h2>
      {!submitted ? (
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="mobile"
            placeholder="Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          {errors.email && <p className="error">{errors.email}</p>}
          <input
            type="text"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            required
          />
          {errors.age && <p className="error">{errors.age}</p>}
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <div className="form-buttons">
            <button type="submit">Send Message</button>
            <button type="button" onClick={handleReset} className="reset-btn">
              Reset
            </button>
          </div>
        </form>
      ) : (
        <div className="thank-you-msg">
          <h3>✅ Hello {formData.name}!</h3>
          <p>Your message has been <strong>successfully submitted</strong>.</p>
          <p>We’ll get back to you soon.</p>
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <button onClick={handleReset} className="reset-btn">
              Send Another Message
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ContactForm;
