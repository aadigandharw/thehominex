import React, { useState } from "react";
import Slider from "react-slick";
import "./Testimonials.css";

import Bhavani from "./images/Bhavani Singh Thakur.jpg";
import Chandraprakash from "./images/Chandraprakash Sahu.jpg";
import Dhanendra from "./images/Dhanendra Sahu.jpg";
import JitendraL from "./images/Jitendra Lohasarwa.jpg";
import JitendraT from "./images/Jitendra Toppa.jpg";
import JitendraV from "./images/Jitendra Verma.jpg";
import Kumendra from "./images/Kumendra Mahanandiya.jpg";
import Naresh from "./images/Naresh Verma.jpg";
import Prakash from "./images/Prakash Mahanandiya.jpg";
import RamBilash from "./images/Ram Bilash.jpg";
import Roshan from "./images/Roshan Gandharv.jpg";
import Sandeep from "./images/Sandeep Nirmalkar.jpg";
import Shiva from "./images/Shiva Sharma.jpg";
import Tileshwar from "./images/Tileshwar Verma.jpg";
import YadavRam from "./images/Yadav Ram Gandharv.jpg";
import Rupend from "./images/Rupendra Gandharv.jpg";
import Ashutosh from "./images/Ashutosh.jpg";
import Neeraj from "./images/Neeraj Dhruw.jpg";

const testimonialsData = [
  {
    name: "Bhavani Singh Thakur",
    place: "Shivpuri, Dongargarh",
    review_en:
      "Hominex changed how I plan homes! It’s affordable, fast, and super smart!",
    review_hi:
      "Hominex ने मेरे घर प्लान करने का तरीका ही बदल दिया! किफायती, तेज़ और बहुत समझदार!",
    image: Bhavani,
  },
  {
    name: "Chandraprakash Sahu",
    place: "Sankra , Rajnandgaon",
    review_en:
      "The AI-based layout suggestions were exactly what I needed for my dream home.",
    review_hi:
      "AI द्वारा दिए गए लेआउट सुझाव मेरे सपनों के घर की कल्पना से भी कहीं बेहतर निकले। जैसे किसी ने दिल की बात समझ ली हो !",
    image: Chandraprakash,
  },
  {
    name: "Dhanendra Verma",
    place: "Madanpur, Khairagarh",
    review_en:
      "Never imagined home designing could be this simple and intuitive. Hats off!",
    review_hi:
      "कभी नहीं सोचा था कि घर डिज़ाइन करना इतना आसान और समझदारी भरा हो सकता है। सलाम!",
    image: Dhanendra,
  },
  {
    name: "Jitendra Lohasarwa",
    place: "Nagpur, Maharashtra",
    review_en:
      "Loved the responsiveness and the designs. Perfect for urban homes!",
    review_hi:
      "रिस्पॉन्स और डिज़ाइन बहुत पसंद आए। शहर के घरों के लिए एकदम परफेक्ट!",
    image: JitendraL,
  },
  {
    name: "Jitendra Kumar Toppa",
    place: "Kumhari, Manpur",
    review_en:
      "We saved so much money using Hominex instead of hiring an architect.",
    review_hi:
      "Architect को हायर करने के बजाय Hominex इस्तेमाल करके हमने बहुत पैसे बचाए।",
    image: JitendraT,
  },
  {
    name: "Jitendra Kumar Verma",
    place: "Mohara, Rajnandgaon",
    review_en:
      "The layout matched my requirements perfectly. Great work by Hominex team!",
    review_hi:
      "लेआउट मेरी सभी ज़रूरतों और उम्मीदों से बिल्कुल मेल खाता है। हैरानी हुई कि तकनीक इतनी सटीक और व्यक्तिगत हो सकती है!",
    image: JitendraV,
  },
  {
    name: "Naresh Verma",
    place: "Madanpur, Khairagarh",
    review_en:
      "Excellent tool for builders and homeowners alike. Highly recommended!",
    review_hi:
      "बिल्डर्स के निर्माण को आसान और घर मालिकों के लिए उनके सपनों के आशियाने को साकार करता है। उपयोग बेहद सरल!",
    image: Naresh,
  },
  {
    name: "Kumendra Mahandiya",
    place: "Bhatapara, Rajnandgaon ",
    review_en:
      "My first home… endless dreams… and with Hominex by my side – everything became possible!",
    review_hi:
      "पहला घर… ढेरों सपने… और साथ था Hominex सब कुछ सम्भव हुआ! – वाकई शानदार काम!",
    image: Kumendra,
  },
  {
    name: "Prakash Mahanadi",
    place: "Dongargarh, Chhattisgarh",
    review_en:
      "Every single placement was so perfect, I didn’t need to say a word – truly outstanding work!",
    review_hi:
      "एक-एक चीज़ की प्लेसमेंट इतनी परफेक्ट थी कि कुछ कहने की ज़रूरत ही नहीं पड़ी – वाकई शानदार काम!",
    image: Prakash,
  },
  {
    name: "Rambilash Paal",
    place: "Belargondi,Chhattisgarh",
    review_en:
      "The way Hominex works left me impressed – it’s rare to see such a reliable and smart solution!",
    review_hi:
      "Hominex का तरीका देखकर मैं दंग रह गया – इतनी साफ़, प्रोफेशनल और भरोसेमंद अप्रोच!",
    image: RamBilash,
  },
  {
    name: "Roshan Gandharv",
    place: "Bharkatola, Khairagarh",
    review_en:
      "I could visualize my house before even starting construction. Unbelievable clarity!",
    review_hi:
      "निर्माण शुरू होने से पहले ही मैं अपने घर की कल्पना कर सका। अविश्वसनीय स्पष्टता!",
    image: Roshan, // Replace with new user image if available
  },
  {
    name: "Sandeep Nirmalkar",
    place: "Dalli Rajhara, Balod",
    review_en:
      "Hominex helped me communicate better with my contractor. No more confusion!",
    review_hi:
      "Hominex ने मेरे contractor के साथ मेरी बातचीत को आसान बना दिया। अब कोई कन्फ्यूजन नहीं!",
    image: Sandeep, // Replace if new image
  },
  {
    name: "Shiva Sharma",
    place: "Madhya Pradesh",
    review_en:
      "Loved how quickly the platform understood my preferences and gave options.",
    review_hi:
      "प्लेटफ़ॉर्म ने मेरी पसंद को तुरंत समझ लिया और बढ़िया विकल्प दिए। बहुत अच्छा अनुभव रहा!",
    image: Shiva,
  },
  {
    name: "Tileshwar Verma",
    place: "Chichola,Khairagarh",
    review_en:
      "As a first-time homeowner, this tool made everything feel possible!",
    review_hi:
      "पहली बार घर बना रहा था, Hominex ने सब कुछ आसान और मुमकिन बना दिया!",
    image: Tileshwar,
  },
  {
    name: "Yadaw Ram Gandharv",
    place: "Uraidabri , Khairagarh",
    review_en:
      "The regional design suggestions felt truly local and practical. Great job!",
    review_hi:
      "डिज़ाइन सुझाव स्थानीय ज़रूरतों के अनुसार थे — एकदम प्रैक्टिकल। बढ़िया काम!",
    image: YadavRam,
  },
  {
    name: "Rupendra Gandharv",
    place: "Bharkatola, Rajnandgaon",
    review_en:
      "Thanks to Hominex, I finally got a plan that fits my small budget and land size.",
    review_hi:
      " Hominex की वजह से मुझे अपने बजट और जमीन के अनुसार एकदम सही प्लान मिला।",
    image: Rupend, // Or user6/user12 if available
  },
  {
    name: "Ashutosh Anand",
    place: "Raigarh, Chhattishgarh",
    review_en:
      "I showed this to my parents and they were so happy. Finally, our dream home is taking shape!",
    review_hi:
      "मैंने ये अपने माता-पिता को दिखाया और वे बहुत खुश हो गए। अब हमारा सपना सच हो रहा है!",
    image: Ashutosh,
  },

  {
    name: "Neerj Dhruw",
    place: "Balod, Chhattisgarh",
    review_en:
      "Hominex gave me layout ideas I never imagined. It's like having an architect in my phone!",
    review_hi:
      "Hominex ने मुझे ऐसे लेआउट आइडियाज दिए जो मैंने कभी सोचे नहीं थे। ये जैसे फोन में आर्किटेक्ट हो!",
    image: Neeraj,
  },
];

const Testimonials = () => {
  const [language, setLanguage] = useState("en");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div
      className="testimonials-section"
      style={{ backgroundColor: "#f2f7ff" }}
    >
      <h2 className="testimonial-heading">
        Early Feedback & Community Support
      </h2>

      <p
        style={{
          textAlign: "center",
          marginBottom: "25px",
          maxWidth: "700px",
          margin: "0 auto 25px auto",
          fontSize: "15px",
          opacity: 0.8,
        }}
      >
        Here’s what early users, supporters, and construction community members
        shared about Hominex during its initial phase.
      </p>

      <button className="language-toggle-btn" onClick={toggleLanguage}>
        {language === "en" ? "हिंदी में पढ़ें" : "Read in English"}
      </button>

      <Slider {...settings}>
        {testimonialsData.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <img src={item.image} alt={item.name} className="testimonial-img" />
            <p className="testimonial-review">
              "{language === "en" ? item.review_en : item.review_hi}"
            </p>
            <h4 className="testimonial-name">— {item.name}</h4>
            <p className="testimonial-place">{item.place}</p>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Testimonials;
