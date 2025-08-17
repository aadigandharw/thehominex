import React, { useState } from 'react';
import './Founder.css';
import founderImg from './Founder.jpg'; // Replace with your image path

const Founder = () => {
  const [isHindi, setIsHindi] = useState(false);

  const toggleLanguage = () => {
    setIsHindi(!isHindi);
  };

  const birthYear = 2002;
  const birthMonth = 8; // August
  const birthDay = 31;

  const currentDate = new Date();
  const age =
    currentDate.getFullYear() -
    birthYear -
    (currentDate.getMonth() + 1 < birthMonth ||
    (currentDate.getMonth() + 1 === birthMonth && currentDate.getDate() < birthDay)
      ? 1
      : 0);

  return (
    <section className="founder-section">
      <div className="founder-container">
        <div className="founder-image-container">
          <img src={founderImg} alt="Founder of The Hominex" className="founder-img" />
        </div>

        <div className="founder-content">
          <h2 className="founder-heading">Meet Our Visionary</h2>
          <h1 className="founder-name">
            Aditya Gandharv <br />
            <span className="Hominex_position">
              Founder, Creator & CEO of Hominex
            </span>
          </h1>

          <button onClick={toggleLanguage} className="lang-toggle-btn">
            {isHindi ? 'Read in English' : 'हिंदी में पढ़ें'}
          </button>

          {!isHindi ? (
            <p className="founder-desc">
              At just {age}, I founded <strong>Hominex</strong> with a bold vision: to make intelligent architecture accessible to everyone — from the underserved to the ultra-modern dreamers.
              <br /><br />
              Growing up, I realized that dreaming of a beautiful home shouldn't be limited by income or access to architects. With that fire, I built Hominex — a platform where technology meets human aspiration.
              <br /><br />
              Whether it's a cozy 1BHK or a grand villa, Hominex doesn't just generate layouts — it empowers people to <strong>visualize, personalize, and own</strong> their future.
              <br /><br />
              My vision is clear — to redefine how India builds, dreams, and lives. I believe in a future where every individual, regardless of background, can design with dignity, experience technology firsthand, and turn imagination into reality.
              <br /><br />
              This isn't just a tech product. It's a movement — and we're just getting started.
            </p>
          ) : (
            <p className="founder-desc">
              केवल {age} वर्ष की उम्र में, मैंने <strong>Hominex</strong> की शुरुआत की — एक ऐसा सपना जो हर व्यक्ति को समझदार आर्किटेक्चर से जोड़ सके, चाहे वह किसी भी वर्ग या क्षेत्र से हो।
              <br /><br />
              बचपन से ही मैंने महसूस किया कि सुंदर घर का सपना देखना केवल अमीरों तक सीमित नहीं होना चाहिए। इसी सोच ने Hominex को जन्म दिया — एक ऐसा प्लेटफ़ॉर्म जहाँ तकनीक और इंसान का सपना मिलते हैं।
              <br /><br />
              चाहे वह छोटा 1BHK हो या एक शानदार विला — Hominex सिर्फ लेआउट नहीं बनाता, यह लोगों को <strong>देखने, सोचने और अपना भविष्य बनाने</strong> की ताकत देता है।
              <br /><br />
              मेरा सपना साफ है — भारत में निर्माण, सपनों और जीवन के मायनों को फिर से परिभाषित करना। मैं उस भविष्य में विश्वास करता हूँ जहाँ हर व्यक्ति, चाहे किसी भी पृष्ठभूमि से हो, गरिमा के साथ डिज़ाइन कर सके और कल्पना को हकीकत बना सके।
              <br /><br />
              यह सिर्फ एक टेक्नोलॉजी प्रोडक्ट नहीं है। यह एक आंदोलन है — और हम बस शुरुआत कर रहे हैं।
            </p>
          )}

          <div className="founder-signature">
            <span>— Aditya Gandharv</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Founder;
