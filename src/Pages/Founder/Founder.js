import React, { useState } from "react";
import "./Founder.css";
import founderImg from "./Founder.jpg"; // Replace with your image path

const Founder = () => {
  const [isHindi, setIsHindi] = useState(false);

  const toggleLanguage = () => {
    setIsHindi(!isHindi);
  };

  // const birthYear = 2002;
  // const birthMonth = 8; // August
  // const birthDay = 31;

  // const currentDate = new Date();
  // const age =
  //   currentDate.getFullYear() -
  //   birthYear -
  //   (currentDate.getMonth() + 1 < birthMonth ||
  //   (currentDate.getMonth() + 1 === birthMonth && currentDate.getDate() < birthDay)
  //     ? 1
  //     : 0);

  return (
    <section className="founder-section">
      <div className="founder-container">
        <div className="founder-image-container">
          <img
            src={founderImg}
            alt="Founder of The Hominex"
            className="founder-img"
          />
        </div>

        <div className="founder-content">
          <h2 className="founder-heading">Meet Our Visionary</h2>
          <h1 className="founder-name">
            Aditya Gandharv <br />
            <span className="Hominex_position">Founder & CEO of Hominex</span>
          </h1>

          <button onClick={toggleLanguage} className="lang-toggle-btn">
            {isHindi ? "Read in English" : "हिंदी में पढ़ें"}
          </button>

          {!isHindi ? (
            <p className="founder-desc">
              I founded <strong>Hominex</strong> with a practical vision — to
              simplify the daily life of contractors and site managers.
              <br />
              <br />
              Growing up around construction work, I saw how most site
              management still depends on registers, manual calculations, and
              scattered records. Attendance, payments, project tracking —
              everything was handled manually, often leading to confusion and
              losses.
              <br />
              <br />
              That’s when I decided to build Hominex — a smart digital system
              designed specifically for contractors. A tool that helps manage
              labour, track attendance, handle wages, monitor projects, and stay
              organized — all in one powerful dashboard.
              <br />
              <br />
              My goal is simple: modernize traditional thekedari work with
              technology that is easy to use, practical, and reliable.
              <br />
              <br />
              Today, Hominex helps contractors work smarter. Tomorrow, it will
              evolve into a complete intelligent construction platform.
              <br />
              <br />
              This is not just software — it’s a step toward digital
              construction in India.
            </p>
          ) : (
            <p className="founder-desc">
              मैंने <strong>Hominex</strong> की शुरुआत एक व्यावहारिक सोच के साथ
              की — ताकि ठेकेदारों और साइट मैनेजर की रोज़मर्रा की ज़िंदगी आसान हो
              सके।
              <br />
              <br />
              निर्माण कार्य के माहौल में पला-बढ़ा होने के कारण मैंने देखा कि आज
              भी ज़्यादातर साइट मैनेजमेंट रजिस्टर और हाथ से किए गए हिसाब पर
              निर्भर है। हाज़िरी, भुगतान, प्रोजेक्ट ट्रैकिंग — सब कुछ मैनुअल
              तरीके से होता है, जिससे कई बार गलती और नुकसान होता है।
              <br />
              <br />
              इसी समस्या को हल करने के लिए मैंने Hominex बनाया — एक स्मार्ट
              डिजिटल सिस्टम जो खास तौर पर ठेकेदारों के लिए तैयार किया गया है। यह
              लेबर मैनेजमेंट, हाज़िरी, वेतन, और प्रोजेक्ट की निगरानी को एक ही
              डैशबोर्ड में आसान बनाता है।
              <br />
              <br />
              मेरा लक्ष्य साफ है — पारंपरिक ठेकेदारी काम को आसान, व्यवस्थित और
              तकनीक से मजबूत बनाना।
              <br />
              <br />
              आज Hominex ठेकेदारों को समझदारी से काम करने में मदद करता है। आने
              वाले समय में यह एक पूरी स्मार्ट कंस्ट्रक्शन प्लेटफॉर्म बनेगा।
              <br />
              <br />
              यह सिर्फ सॉफ्टवेयर नहीं है — यह भारत में डिजिटल निर्माण की दिशा
              में एक कदम है।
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
