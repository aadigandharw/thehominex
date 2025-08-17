import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const scriptURL =
    "https://script.google.com/macros/s/AKfycbyd651SUGikU7XqYn0a9VGgaEzkOBl8IUVWDytc7zfgQ_sDW4W4CUBn9O9vhWMbNbWR/exec"; // Google Sheet Script

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" })); // remove error on change
  };

  const validate = () => {
    let temp = {};
    temp.name = formData.name.trim() ? "" : "Name is required";
    temp.email = /\S+@\S+\.\S+/.test(formData.email) ? "" : "Valid email required";
    temp.city = formData.city.trim() ? "" : "City is required";
    temp.message = formData.message.trim() ? "" : "Message is required";
    setErrors(temp);
    return Object.values(temp).every((x) => x === "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    try {
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) => form.append(key, value));

      const response = await fetch(scriptURL, {
        method: "POST",
        body: form,
      });

      if (response.ok) {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", city: "", message: "" });
        setErrors({});
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      alert("Error submitting form. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact">
      <h2>
        Get in Touch with <span>Hominex</span>
      </h2>
      <p>We’d love to hear from you. Fill the form below and we’ll get back!</p>

      <div className="contact-content">
        <div className="contact-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.5017015745098!2d81.60810437495678!3d21.25159948008811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dd860cf3c217%3A0x493efc4d076691fb!2sYashviTech%20IT%20Solution!5e0!3m2!1sen!2sin!4v1753686810483!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="map"
          ></iframe>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          {errors.name && <span className="error">{errors.name}</span>}

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          {errors.email && <span className="error">{errors.email}</span>}

          <input
            type="text"
            name="city"
            placeholder="Your City"
            value={formData.city}
            onChange={handleChange}
            required
          />
          {errors.city && <span className="error">{errors.city}</span>}

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          {errors.message && <span className="error">{errors.message}</span>}

          <button type="submit" disabled={submitting}>
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>

      <div className="socials">
        <a href="https://www.linkedin.com/company/108126959/admin/dashboard/" target="_blank" rel="noreferrer">
          <i className="fab fa-linkedin-in"></i>
        </a>
        <a href="https://www.instagram.com/thehominex/" target="_blank" rel="noreferrer">
          <i className="fab fa-instagram"></i>
        </a>
        <a href="https://x.com/thehominex" target="_blank" rel="noreferrer">
          <i className="fab fa-x"></i>
        </a>
      </div>
    </div>
  );
};

export default Contact;
