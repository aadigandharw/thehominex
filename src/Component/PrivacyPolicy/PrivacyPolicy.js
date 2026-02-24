// src/components/PrivacyPolicy/PrivacyPolicy.jsx
import React from "react";
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  return (
    <div className="privacy-policy">
      <div className="container">
        <h1>Privacy Policy</h1>
        <p>Last updated: February 24, 2026</p>

        <section>
          <h2>1. Introduction</h2>
          <p>
            Welcome to Hominex. This Privacy Policy explains how we collect,
            use, and protect information when you use our contractor
            management platform.
          </p>
        </section>

        <section>
          <h2>2. What Information We Collect</h2>
          <ul>
            <li>User information (name, email, contact number)</li>
            <li>Project details added by contractors</li>
            <li>Labour and attendance records</li>
            <li>Payment and wage data entered into the system</li>
            <li>Basic usage data for improving system performance</li>
          </ul>
        </section>

        <section>
          <h2>3. How We Use Your Information</h2>
          <ul>
            <li>To manage projects, labour, and payments efficiently</li>
            <li>To improve platform functionality and performance</li>
            <li>To provide support and system updates</li>
          </ul>
        </section>

        <section>
          <h2>4. Data Sharing</h2>
          <p>
            We do not sell or rent your data. Information may be processed
            through secure hosting and database providers strictly for
            operational purposes.
          </p>
        </section>

        <section>
          <h2>5. Data Security</h2>
          <p>
            We implement reasonable security measures to protect project,
            attendance, and payment records from unauthorized access.
          </p>
        </section>

        <section>
          <h2>6. Your Rights</h2>
          <p>
            Users may request access, correction, or deletion of their account
            information by contacting support.
          </p>
        </section>

        <section>
          <h2>7. Policy Updates</h2>
          <p>
            This policy may be updated as Hominex evolves. Any major updates
            will be reflected on this page.
          </p>
        </section>

        <section>
          <h2>8. Contact</h2>
          <p>
            For privacy-related questions, contact:
            <br />
            <strong>aadigandharw22@gmail.com</strong>
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;