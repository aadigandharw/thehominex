import React, { useState } from "react";
import "./Layout.css";
import axios from "axios";

const Layout = () => {
  const [language, setLanguage] = useState("en");
  const [freeLayoutsLeft, setFreeLayoutsLeft] = useState(3);
  const [generatedLayouts, setGeneratedLayouts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);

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

  // 🧠 Text data (English + Hindi)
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
      vastuOptions: [
        "नहीं",
        "हाँ, दक्षिण दिशा से बचें",
        "हाँ, उत्तर-पूर्व अनुसार",
      ],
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

  // ✅ Form Submit Function
  const generate = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    if (freeLayoutsLeft <= 0) {
      alert(messages[language].pay);
      return;
    }

    setLoading(true);
    setImageUrl(null);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/generate-layout/",
        data
      );
      const image = res.data.image_url;
      const newLayout = `Layout #${generatedLayouts.length + 1}`;

      setGeneratedLayouts([...generatedLayouts, newLayout]);
      setFreeLayoutsLeft(freeLayoutsLeft - 1);
      setImageUrl(image);
      alert(messages[language].free(freeLayoutsLeft));
    } catch (err) {
      console.error(err);
      alert("Error generating layout. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout-container">
      <button className="lang-toggle edit-profile-btn" onClick={toggleLanguage}>
        {lang.toggle}
      </button>

      <h1>{lang.heading}</h1>
      <p className="layout-subtext">{lang.subtext}</p>

      <p className="free-layout-info">
        {freeLayoutsLeft > 0
          ? `🎉 Free layouts left: ${freeLayoutsLeft}`
          : "💰 All free layouts used. ₹49 per layout."}
      </p>

      {/* ✅ Form */}
      <form className="layout-form" onSubmit={generate}>
        {/* All inputs unchanged */}
        <label>
          {lang.plotLength}
          <input
            name="plotLength"
            type="number"
            placeholder="e.g., 25"
            required
          />
        </label>
        <label>
          {lang.plotWidth}
          <input
            name="plotWidth"
            type="number"
            placeholder="e.g., 40"
            required
          />
        </label>
        <label>
          {lang.orientation}
          <select name="orientation" required>
            {lang.orientationOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.roadSide}
          <select name="roadSide" required>
            {lang.roadOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.floors}
          <input name="floors" type="number" placeholder="e.g., 2" required />
        </label>
        <label>
          {lang.area}
          <input name="area" type="number" placeholder="e.g., 1000" required />
        </label>
        <label>
          {lang.bedrooms}
          <input name="bedrooms" type="number" placeholder="e.g., 2" required />
        </label>
        <label>
          {lang.bathrooms}
          <input
            name="bathrooms"
            type="number"
            placeholder="e.g., 1"
            required
          />
        </label>
        <label>
          {lang.style}
          <select name="style" required>
            <option value="">{lang.select}</option>
            <option value="modern">{lang.styles.modern}</option>
            <option value="traditional">{lang.styles.traditional}</option>
            <option value="minimal">{lang.styles.minimal}</option>
          </select>
        </label>
        <label>
          {lang.vastu}
          <select name="vastu" required>
            {lang.vastuOptions.map((option, i) => (
              <option key={i}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.purpose}
          <select name="purpose" required>
            <option value="residential">{lang.purposes.residential}</option>
            <option value="rental">{lang.purposes.rental}</option>
            <option value="commercial">{lang.purposes.commercial}</option>
          </select>
        </label>
        <label>
          {lang.family}
          <select name="family" required>
            {lang.familyOptions.map((option, i) => (
              <option key={i}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.parking}
          <select name="parking" required>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </label>
        <label>
          {lang.elderly}
          <select name="elderly" required>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </label>
        <label>
          {lang.kitchenType}
          <select name="kitchenType" required>
            {lang.kitchenOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.livingRoom}
          <select name="livingRoom" required>
            {lang.livingOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.balcony}
          <select name="balcony" required>
            {lang.balconyOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.garden}
          <select name="garden" required>
            {lang.gardenOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.lift}
          <select name="lift" required>
            {lang.liftOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.staircase}
          <select name="staircase" required>
            {lang.staircaseOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.workRoom}
          <select name="workRoom" required>
            {lang.workRoomOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.material}
          <select name="material" required>
            {lang.materialOptions.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        </label>
        <label>
          {lang.location}
          <input name="location" type="text" placeholder="e.g., Delhi" />
        </label>
        <fieldset>
          <legend>{lang.budget}</legend>
          <label>
            {lang.budgetMin}
            <input
              name="budgetMin"
              type="number"
              placeholder="e.g., 500000"
              required
            />
          </label>
          <label>
            {lang.budgetMax}
            <input
              name="budgetMax"
              type="number"
              placeholder="e.g., 1500000"
              required
            />
          </label>
        </fieldset>

        <button type="submit" disabled={loading}>
          {loading ? "⏳ Generating..." : lang.generate}
        </button>
      </form>

      {/* ✅ Output Section */}
      <div className="layout-output">
        <h3>{lang.output}</h3>
        <ul>
          {generatedLayouts.map((layout, idx) => (
            <li key={idx}>{layout}</li>
          ))}
        </ul>

        {loading && <p>🧠 AI is designing your layout, please wait...</p>}
        {imageUrl && (
          <div className="generated-image">
            <img src={imageUrl} alt="Generated Layout" />
            <p>✅ Layout successfully generated by Hominex AI</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Layout;
