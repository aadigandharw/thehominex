// src/pages/Layout.jsx
import React, { useState } from "react";
import "./Layout.css";

const Layout = () => {
  const [language, setLanguage] = useState("en");


  // When User Click On Generate Button It Will Work 
  function generate(){
    alert("Currently This Feature Is Not Available Team Is Actively Working!")
  }

  const text = {
    en: {
      heading: "🏠 Generate Your Dream Home Layout",
      subtext: "Enter your preferences and let our AI design the perfect layout for you.",
      area: "Total Area (sq. ft):",
      bedrooms: "Number of Bedrooms:",
      bathrooms: "Number of Bathrooms:",
      style: "Preferred Style:",
      vastu: "Any Vastu Requirements:",
      purpose: "Purpose of House:",
      parking: "Parking Requirement:",
      elderly: "Elderly-Friendly Design:",
      family: "Type of Family:",
      budget: "Budget Range (in ₹):",
      budgetMin: "Minimum Budget:",
      budgetMax: "Maximum Budget:",
      generate: "Generate Layout 🚀",
      output: "Your generated layout will appear here...",
      select: "Select Style",
      styles: {
        modern: "Modern",
        traditional: "Traditional",
        minimal: "Minimalist",
      },
      purposes: {
        residential: "Residential",
        rental: "Rental",
        commercial: "Commercial",
      },
      vastuOptions: ["None", "Yes, avoid south-facing", "Yes, as per north-east rules"],
      familyOptions: ["Joint", "Nuclear"],
      toggle: "हिंदी में देखें",
    },
    hi: {
      heading: "🏠 अपने सपनों का घर बनाएं",
      subtext: "अपनी जानकारी भरें और हमारा AI आपके लिए परफेक्ट लेआउट बनाएगा।",
      area: "कुल क्षेत्रफल (वर्ग फुट):",
      bedrooms: "कमरों की संख्या:",
      bathrooms: "बाथरूम की संख्या:",
      style: "पसंदीदा शैली:",
      vastu: "क्या वास्तु की आवश्यकता है:",
      purpose: "घर का उपयोग:",
      parking: "पार्किंग चाहिए:",
      elderly: "बुजुर्ग अनुकूल डिज़ाइन:",
      family: "परिवार का प्रकार:",
      budget: "बजट सीमा (₹ में):",
      budgetMin: "न्यूनतम बजट:",
      budgetMax: "अधिकतम बजट:",
      generate: "लेआउट बनाएं 🚀",
      output: "यहाँ आपका जनरेटेड लेआउट दिखेगा...",
      select: "शैली चुनें",
      styles: {
        modern: "आधुनिक",
        traditional: "पारंपरिक",
        minimal: "सरल",
      },
      purposes: {
        residential: "रहने के लिए",
        rental: "किराये के लिए",
        commercial: "व्यावसायिक",
      },
      vastuOptions: ["नहीं", "हाँ, दक्षिण दिशा से बचें", "हाँ, उत्तर-पूर्व अनुसार"],
      familyOptions: ["संयुक्त", "एकल"],
      toggle: "View in English",
    },
  };

  const lang = text[language];

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));
  };

  return (
    <div className="layout-container">
      <button className="lang-toggle" onClick={toggleLanguage}>
        {lang.toggle}
      </button>

      <h1>{lang.heading}</h1>
      <p className="layout-subtext">{lang.subtext}</p>

      <form className="layout-form">
        <label>
          {lang.area}
          <input type="number" placeholder="e.g., 1000" required />
        </label>

        <label>
          {lang.bedrooms}
          <input type="number" placeholder="e.g., 2" required />
        </label>

        <label>
          {lang.bathrooms}
          <input type="number" placeholder="e.g., 1" required />
        </label>

        <label>
          {lang.style}
          <select required>
            <option value="">{lang.select}</option>
            <option value="modern">{lang.styles.modern}</option>
            <option value="traditional">{lang.styles.traditional}</option>
            <option value="minimal">{lang.styles.minimal}</option>
          </select>
        </label>

        <label>
          {lang.vastu}
          <select required>
            {lang.vastuOptions.map((option, i) => (
              <option key={i}>{option}</option>
            ))}
          </select>
        </label>

        <label>
          {lang.purpose}
          <select required>
            <option value="residential">{lang.purposes.residential}</option>
            <option value="rental">{lang.purposes.rental}</option>
            <option value="commercial">{lang.purposes.commercial}</option>
          </select>
        </label>

        <label>
          {lang.family}
          <select required>
            {lang.familyOptions.map((option, i) => (
              <option key={i}>{option}</option>
            ))}
          </select>
        </label>

        <label>
          {lang.parking}
          <select required>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </label>

        <label>
          {lang.elderly}
          <select required>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </label>

        <fieldset>
          <legend>{lang.budget}</legend>
          <label>
            {lang.budgetMin}
            <input type="number" placeholder="e.g., 500000" required />
          </label>
          <label>
            {lang.budgetMax}
            <input type="number" placeholder="e.g., 1500000" required />
          </label>
        </fieldset>

        <button type="submit" onClick={generate}>{lang.generate}</button>
      </form>

      <div className="layout-output">
        <p className="output-info">{lang.output}</p>
      </div>
    </div>
  );
};

export default Layout;
