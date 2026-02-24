import React from "react";
import "./TermsAndConditions.css";

const TermsAndConditions = () => {
  return (
    <div className="terms-container">
      <h1>Terms and Conditions</h1>
      <p>Last updated: February 24, 2026</p>

      <section>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing and using the Hominex platform, you agree to comply
          with and be bound by these Terms and Conditions.
        </p>
      </section>

      <section>
        <h2>2. Nature of Service</h2>
        <p>
          Hominex is a contractor management platform designed to help manage
          projects, labour records, attendance, payments, and related site
          operations. The platform is intended as a management assistance tool
          and does not replace professional legal, financial, or engineering advice.
        </p>
      </section>

      <section>
        <h2>3. User Responsibilities</h2>
        <p>
          Users are responsible for the accuracy of the data entered into
          the system, including project details, attendance records, and
          payment information. Users must maintain confidentiality of
          their login credentials.
        </p>
      </section>

      <section>
        <h2>4. Data & Records</h2>
        <p>
          Hominex stores project and labour data as entered by users.
          We are not responsible for incorrect entries, miscalculations,
          or disputes arising from user-provided data.
        </p>
      </section>

      <section>
        <h2>5. Intellectual Property</h2>
        <p>
          All software, branding, and platform design elements are the
          intellectual property of Hominex and may not be copied,
          distributed, or reused without permission.
        </p>
      </section>

      <section>
        <h2>6. Limitation of Liability</h2>
        <p>
          Hominex is not liable for financial loss, wage disputes,
          project delays, or data inaccuracies resulting from misuse
          of the platform or incorrect data entry.
        </p>
      </section>

      <section>
        <h2>7. Termination</h2>
        <p>
          We reserve the right to suspend or terminate accounts that
          violate these terms or engage in unlawful activity.
        </p>
      </section>

      <section>
        <h2>8. Governing Law</h2>
        <p>
          These terms are governed by the laws of India. Any disputes
          shall fall under Indian jurisdiction.
        </p>
      </section>

      <section>
        <h2>9. Changes to Terms</h2>
        <p>
          Hominex may update these terms from time to time.
          Continued use of the platform indicates acceptance of the updated terms.
        </p>
      </section>
    </div>
  );
};

export default TermsAndConditions;