import React, { useState } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "What is Hominest and how does it work?",
    answer:
      "Hominest is an AI-powered home layout generator that provides full house plans based on your input like square footage, budget, and purpose. It aims to simplify planning and make housing more accessible."
  },
  {
    question: "Can I customize the layout after generation?",
    answer:
      "Yes, after the AI generates a base layout, you can request modifications or use our upcoming drag-and-drop editor to personalize your space."
  },
  {
    question: "Is it suitable for rural or low-income users?",
    answer:
      "Absolutely. Hominest is built especially to help rural and underprivileged communities plan affordable housing with minimal technical knowledge."
  },
  {
    question: "Do I need to install anything to use Hominest?",
    answer:
      "No installation is required. Hominest is a fully online platform accessible from any browser or mobile device."
  },
  {
    question: "How accurate are the layouts generated?",
    answer:
      "Our layouts are backed by construction standards and optimized AI algorithms, ensuring functional and practical plans. For legal use, you can consult a local architect using our exported files."
  },
  {
    question: "Can I export the layout files?",
    answer:
      "Yes, you can export your layouts in image or PDF format. SH3D and DWG format export is also coming soon."
  },
  {
    question: "Is ChatGPT used inside Hominest?",
    answer:
      "Yes, Hominest integrates ChatGPT to assist users in generating layouts, answering queries, and guiding them in their planning journey."
  },
  {
    question: "Who is the founder of Hominest?",
    answer:
      "Hominest is founded by Aditya Gandharv (Aaduuu) with a vision to revolutionize affordable housing using technology and AI."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="faq-container" id="faq">
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <div className="faq-list">
        {faqData.map((faq, index) => (
          <div
            className={`faq-item ${activeIndex === index ? "active" : ""}`}
            key={index}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">
              <span>{faq.question}</span>
              <span className="faq-icon">{activeIndex === index ? "−" : "+"}</span>
            </div>
            <div className="faq-answer">{faq.answer}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
