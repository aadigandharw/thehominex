import React from 'react';
import './Founder.css';
import founderImg from './Founder.jpg'; // Replace with your image path

const Founder = () => {
  return (
    <section className="founder-section">
      <div className="founder-container">
        <div className="founder-image-container">
          <img src={founderImg} alt="Founder of Hominest" className="founder-img" />
        </div>
        <div className="founder-content">
          <h2 className="founder-heading">Meet Our Visionary</h2>
          <h1 className="founder-name">Aditya Gandharv <br></br>Founder & Creator of Hominest</h1>
          <p className="founder-desc">
            Driven by the mission to make architecture accessible to every dreamer, I created Hominest to bring AI-powered home layout generation to life.
            From compact 1BHK dreams to luxurious villas, Hominest is built to serve all. No architect? No problem. Just enter your details, and let AI do the rest.
            <br /><br />
            I believe in a future where even the underprivileged can visualize their dream homes — with dignity, beauty, and technology in their hands.
            <br /><br />
            Together, let’s shape a world where homes aren’t just built, they’re intelligently crafted.
          </p>
          <div className="founder-signature">
            <span>— Aditya Gandharv</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Founder;
