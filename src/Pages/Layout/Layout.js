// src/pages/Layout.jsx
import React, { useState } from "react";
import "./Layout.css";

const Layout = () => {
  const [language, setLanguage] = useState("en");
  const [freeLayoutsLeft, setFreeLayoutsLeft] = useState(3);
  const [generatedLayouts, setGeneratedLayouts] = useState([]);

  const messages = {
    en: {
      free: (count) =>
        `🎉 You have ${count} free layouts left! This layout is free.`,
      pay: "💰 All free layouts used. Please pay ₹49 to generate this layout.",
    },
    hi: {
      free: (count) =>
        `🎉 आपके पास ${count} मुफ्त लेआउट्स बचे हैं! यह लेआउट मुफ्त है।`,
      pay: "💰 सभी मुफ्त लेआउट्स उपयोग हो चुके हैं। कृपया ₹49 का भुगतान करें।",
    },
  };

  function generate(e) {
    e.preventDefault();
    if (freeLayoutsLeft > 0) {
      const newLayout = `Layout #${generatedLayouts.length + 1}`;
      setGeneratedLayouts([...generatedLayouts, newLayout]);
      alert(messages[language].free(freeLayoutsLeft));
      setFreeLayoutsLeft(freeLayoutsLeft - 1);
    } else {
      alert(messages[language].pay);
      // Payment logic / modal can be added here later
    }
  }

  const text = {
    en: {
      heading: "🏠 Generate Your Dream Home Layout",
      subtext:
        "Enter your preferences and let our AI design the perfect layout for you.",
      // Basic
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
      // Extra
      plotLength: "Plot Length (ft):",
      plotWidth: "Plot Width (ft):",
      orientation: "Orientation (North Facing):",
      roadSide: "Road Facing Side:",
      floors: "Number of Floors:",
      kitchenType: "Kitchen Type:",
      livingRoom: "Living Room Size:",
      balcony: "Balcony / Terrace:",
      garden: "Garden / Lawn:",
      lift: "Lift Required:",
      staircase: "Staircase Type:",
      workRoom: "Work-from-home Room:",
      material: "Material Preference:",
      location: "City (Optional):",
      // Misc
      generate: "Generate Layout 🚀",
      output: "Your generated layouts will appear here...",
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
      vastuOptions: [
        "None",
        "Yes, avoid south-facing",
        "Yes, as per north-east rules",
      ],
      familyOptions: ["Joint", "Nuclear"],
      orientationOptions: ["North", "East", "South", "West"],
      roadOptions: ["North", "East", "South", "West"],
      kitchenOptions: ["Open", "Closed"],
      livingOptions: ["Big", "Compact"],
      balconyOptions: ["Yes", "No"],
      gardenOptions: ["Yes", "No"],
      liftOptions: ["Yes", "No"],
      staircaseOptions: ["Straight", "L-shape", "Spiral"],
      workRoomOptions: ["Yes", "No"],
      materialOptions: ["Standard", "Premium", "Luxury"],
      toggle: "हिंदी में देखें",
    },
    hi: {
      heading: "🏠 अपने सपनों का घर बनाएं",
      subtext:
        "अपनी जानकारी भरें और हमारा AI आपके लिए परफेक्ट लेआउट बनाएगा।",
      // Basic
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
      // Extra
      plotLength: "प्लॉट की लंबाई (फुट):",
      plotWidth: "प्लॉट की चौड़ाई (फुट):",
      orientation: "मुख्य दिशा (उत्तर की ओर):",
      roadSide: "सड़क किस ओर है:",
      floors: "मंज़िलों की संख्या:",
      kitchenType: "रसोई का प्रकार:",
      livingRoom: "ड्राइंग रूम का आकार:",
      balcony: "बालकनी / टैरेस:",
      garden: "बगीचा / लॉन:",
      lift: "लिफ्ट चाहिए:",
      staircase: "सीढ़ियों का प्रकार:",
      workRoom: "वर्क-फ्रॉम-होम कमरा:",
      material: "मैटेरियल प्राथमिकता:",
      location: "शहर (वैकल्पिक):",
      // Misc
      generate: "लेआउट बनाएं 🚀",
      output: "यहाँ आपके जनरेट किए गए लेआउट दिखेंगे...",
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
      orientationOptions: ["उत्तर", "पूर्व", "दक्षिण", "पश्चिम"],
      roadOptions: ["उत्तर", "पूर्व", "दक्षिण", "पश्चिम"],
      kitchenOptions: ["ओपन", "बंद"],
      livingOptions: ["बड़ा", "कॉम्पैक्ट"],
      balconyOptions: ["हाँ", "नहीं"],
      gardenOptions: ["हाँ", "नहीं"],
      liftOptions: ["हाँ", "नहीं"],
      staircaseOptions: ["सीधी", "L-आकार", "स्पाइरल"],
      workRoomOptions: ["हाँ", "नहीं"],
      materialOptions: ["साधारण", "प्रीमियम", "लक्ज़री"],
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

      <p className="free-layout-info">
        {freeLayoutsLeft > 0
          ? `🎉 Free layouts left: ${freeLayoutsLeft}`
          : "💰 All free layouts used. ₹49 per layout."}
      </p>

      <form className="layout-form">
        
        {/* Plot Details */}
        <label>
          {lang.plotLength}
          <input type="number" placeholder="e.g., 25" required />
        </label>
        <label>
          {lang.plotWidth}
          <input type="number" placeholder="e.g., 40" required />
        </label>
        <label>
          {lang.orientation}
          <select required>
            {lang.orientationOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.roadSide}
          <select required>
            {lang.roadOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.floors}
          <input type="number" placeholder="e.g., 2" required />
        </label>

        {/* Basic Fields */}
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

        {/* Room Preferences */}
        <label>
          {lang.kitchenType}
          <select required>
            {lang.kitchenOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.livingRoom}
          <select required>
            {lang.livingOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.balcony}
          <select required>
            {lang.balconyOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.garden}
          <select required>
            {lang.gardenOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.lift}
          <select required>
            {lang.liftOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.staircase}
          <select required>
            {lang.staircaseOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.workRoom}
          <select required>
            {lang.workRoomOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>

        {/* Material */}
        <label>
          {lang.material}
          <select required>
            {lang.materialOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>

        {/* Location */}
        <label>
          {lang.location}
          <input type="text" placeholder="e.g., Delhi" />
        </label>

        {/* Budget */}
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

        <button type="submit" onClick={generate}>
          {lang.generate}
        </button>
      </form>

      <div className="layout-output">
        <h3>{lang.output}</h3>
        <ul>
          {generatedLayouts.map((layout, idx) => (
            <li key={idx}>{layout}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Layout;
