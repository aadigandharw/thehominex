import React, { useState } from "react";
import "./Contact.css";
import { Helmet } from "react-helmet";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const scriptURL =
    "https://script.google.com/macros/s/AKfycbyd651SUGikU7XqYn0a9VGgaEzkOBl8IUVWDytc7zfgQ_sDW4W4CUBn9O9vhWMbNbWR/exec";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    let temp = {};
    temp.name = formData.name.trim() ? "" : "Name is required";
    temp.phone = /^[6-9]\d{9}$/.test(formData.phone)
      ? ""
      : "Valid 10-digit phone number required";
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
      Object.entries(formData).forEach(([key, value]) =>
        form.append(key, value)
      );

      const response = await fetch(scriptURL, {
        method: "POST",
        body: form,
      });

      if (response.ok) {
        alert("Thank you! I will personally connect with you soon.");
        setFormData({ name: "", phone: "", message: "" });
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

      {/* 🔥 SEO START */}
      <Helmet>
        <title>Contact Hominex | Contractor Support India</title>
        <meta
          name="description"
          content="Contact Hominex to manage your construction projects, labour attendance and payments digitally. Get support directly from the founder."
        />
        <meta
          name="keywords"
          content="contact hominex, contractor app india contact, construction software support, labour management contact"
        />

        {/* Open Graph */}
        <meta property="og:title" content="Contact Hominex" />
        <meta
          property="og:description"
          content="Get in touch with Hominex for contractor management solutions."
        />
        <meta property="og:url" content="https://thehominex.com/contact" />
      </Helmet>
      {/* 🔥 SEO END */}

      <h1>
        Work With <span>Hominex</span>
      </h1>

      <p>
        Are you a <strong>Contractor or Site Manager</strong> looking to manage
        labour, attendance, and payments digitally?
        <br />
        I’m building Hominex specifically for professionals like you.
      </p>

      {/* 🔥 SEO Structured Content (hidden for Google) */}
      <div style={{ display: "none" }}>
        Hominex contact page for contractor management software in India.
        Contact founder Aditya Gandharv for labour attendance tracking, wage
        management and construction project solutions.
      </div>

      <div className="contact-content">
        {/* LEFT SIDE */}
        <div className="contact-info">
          <h2>📞 Direct Contact</h2>
          <p>
            <strong>Founder :</strong> Aditya Gandharv
          </p>
          <p>
            <strong>Email :</strong> aadigandharw22@gmail.com
          </p>

          <a
            href="https://wa.me/919691472034"
            target="_blank"
            rel="noreferrer"
            className="whatsapp-btn"
          >
            Chat on WhatsApp
          </a>

          <div className="founder-note">
            <p>
              You’re not contacting a big company.
              <br />
              You’re directly connecting with the founder building this tool
              for contractors.
            </p>
            <span>— Aditya Gandharv</span>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error">{errors.name}</span>}

          <input
            type="tel"
            name="phone"
            placeholder="Your Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <span className="error">{errors.phone}</span>}

          <textarea
            name="message"
            placeholder="Tell me about your site or requirement..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
          {errors.message && <span className="error">{errors.message}</span>}

          <button type="submit" disabled={submitting}>
            {submitting ? "Sending..." : "Request Call Back"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;