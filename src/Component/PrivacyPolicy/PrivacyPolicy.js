// src/components/PrivacyPolicy/PrivacyPolicy.jsx
import React from "react";
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  return (
    <div className="privacy-policy">
      <div className="container">
        <h1>Privacy Policy</h1>
        <p>Last updated: July 31, 2025</p>

        <section>
          <h2>1. Introduction</h2>
          <p>
            Welcome to Hominest. This Privacy Policy explains how we collect,
            use, and protect your personal information when you use our
            platform.
          </p>
        </section>

        <section>
          <h2>2. What Information We Collect</h2>
          <ul>
            <li>User contact info (name, email, WhatsApp number, etc.)</li>
            <li>Usage data (pages visited, features used)</li>
            <li>Generated layout preferences and inputs</li>
          </ul>
        </section>

        <section>
          <h2>3. How We Use Your Information</h2>
          <ul>
            <li>To improve user experience</li>
            <li>To generate personalized home layouts</li>
            <li>To contact users for updates or support</li>
          </ul>
        </section>

        <section>
          <h2>4. Sharing of Information</h2>
          <p>
            We do not sell or rent your data. We may share information only
            with service providers (e.g., for WhatsApp bot or cloud hosting)
            under strict confidentiality agreements.
          </p>
        </section>

        <section>
          <h2>5. Your Data Rights</h2>
          <p>
            You have the right to access, update, or delete your personal
            information. Contact us via our support email to request changes.
          </p>
        </section>

        <section>
          <h2>6. Security</h2>
          <p>
            We use modern encryption and secure practices to protect your data
            against unauthorized access.
          </p>
        </section>

        <section>
          <h2>7. Changes to Policy</h2>
          <p>
            We may update this policy from time to time. Any major changes will
            be informed via our platform or email.
          </p>
        </section>

        <section>
          <h2>8. Contact Us</h2>
          <p>
            For any questions regarding privacy, please contact us at:
            <br />
            <strong>support@hominest.in</strong>
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
