import React, { useState } from 'react';
import './Language.css';

const languages = [
  { code: 'en', name: 'English', displayName: 'English' },
  { code: 'hi', name: 'Hindi', displayName: 'हिंदी' },
  { code: 'bn', name: 'Bengali', displayName: 'বাংলা' },
  { code: 'te', name: 'Telugu', displayName: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', displayName: 'मराठी' },
  { code: 'ta', name: 'Tamil', displayName: 'தமிழ்' },
  { code: 'ur', name: 'Urdu', displayName: 'اردو' },
  { code: 'gu', name: 'Gujarati', displayName: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', displayName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', displayName: 'മലയാളം' },
  { code: 'or', name: 'Odia', displayName: 'ଓଡ଼ିଆ' },
  { code: 'pa', name: 'Punjabi', displayName: 'ਪੰਜਾਬੀ' },
  { code: 'as', name: 'Assamese', displayName: 'অসমীয়া' },
  { code: 'ma', name: 'Maithili', displayName: 'मैथिली' },
  { code: 'bh', name: 'Bhojpuri', displayName: 'भोजपुरी' },
  { code: 'sd', name: 'Sindhi', displayName: 'سنڌي' },
  { code: 'kok', name: 'Konkani', displayName: 'कोंकणी' },
  { code: 'ks', name: 'Kashmiri', displayName: 'کٲشُر' },
  { code: 'ne', name: 'Nepali', displayName: 'नेपाली' },
  { code: 'sa', name: 'Sanskrit', displayName: 'संस्कृतम्' },
  { code: 'do', name: 'Dogri', displayName: 'डोगरी' },
  { code: 'cg', name: 'Chhattisgarhi', displayName: 'छत्तीसगढ़ी' },
  { code: 'raj', name: 'Rajasthani', displayName: 'राजस्थानी' },
  { code: 'hary', name: 'Haryanvi', displayName: 'हरियाणवी' },
  { code: 'tulu', name: 'Tulu', displayName: 'ತುಳು' },
  { code: 'kod', name: 'Kodava', displayName: 'ಕೋಡವ' },
];

const LanguageSelector = () => {
  const [selected, setSelected] = useState('en');
  const [confirmed, setConfirmed] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const handleConfirm = () => {
    setConfirmed(selected);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000); // Popup disappears after 2 sec
  };

  return (
    <div className="language-selector-container">
      <h2>Select Your Language / अपनी भाषा चुनें</h2>

      <div className="language-grid">
        {languages.map(lang => (
          <div
            key={lang.code}
            className={`language-card ${selected === lang.code ? 'selected' : ''}`}
            onClick={() => setSelected(lang.code)}
          >
            <div className="local-name">{lang.displayName}</div>
            <div className="english-name">{lang.name}</div>
          </div>
        ))}
      </div>

      <button className="language-ok-button" onClick={handleConfirm}>
        OK / ठीक है
      </button>

      {showPopup && (
        <div className="popup">
          Language selected: <strong>{languages.find(l => l.code === selected).name}</strong> / 
          <strong>{languages.find(l => l.code === selected).displayName}</strong>
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
