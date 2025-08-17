import React from "react";
import "./Features.css";

const featuresData = [
  {
    icon: "fas fa-drafting-compass",
    title: "Auto-Generated Layouts",
    description:
      "Generate complete home layouts just by entering your plot size or preferences using AI.",
  },
  {
    icon: "fas fa-brain",
    title: "AI-Powered Design",
    description:
      "Get layouts designed by artificial intelligence trained to maximize space, comfort & aesthetics.",
  },
  {
    icon: "fas fa-rupee-sign",
    title: "Affordable Planning",
    description:
      "No more expensive architects. The Hominex makes smart home planning affordable for everyone.",
  },
  {
    icon: "fas fa-mobile-alt",
    title: "Mobile Friendly",
    description:
      "Use our platform seamlessly from any device — phone, tablet, or desktop.",
  },
  {
    icon: "fas fa-share-alt",
    title: "Share with Builders",
    description:
      "Export and share your AI-generated layout directly with your builder or architect.",
  },
  {
    icon: "fas fa-comments",
    title: "ChatGPT Assistance",
    description:
      "Ask ChatGPT directly within The Hominex for layout changes, suggestions, or help.",
  },
  {
    icon: "fas fa-clock",
    title: "Time Efficient",
    description:
      "Save weeks of consultation time by generating and iterating your home layout in minutes.",
  },
  {
    icon: "fas fa-cloud-upload-alt",
    title: "Cloud Storage",
    description:
      "All your generated layouts are saved securely so you can revisit or edit anytime.",
  },
];

const Features = () => {
  return (
    <div className="features-section">
      <div className="features-container">
        <h2 className="features-title">Features that Power Hominex</h2>
        <p className="features-subtitle">
          Explore how  Hominex is revolutionizing home layout generation with AI.
        </p>
        <div className="features-grid">
          {featuresData.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
