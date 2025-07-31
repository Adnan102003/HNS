import React from "react";
import translations from "../../utils/translations";
import { useNavigate } from "react-router-dom";
const LanguagePage = ({ setLanguage, language, speak }) => {
  const navigate = useNavigate();
  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    navigate("/department");
  };

  return (
    <div className="page active" id="languagePage">
      <div className="header">
        <h1>{translations[language].welcomeTitle}</h1>
        <div className="subtitle">{translations[language].welcomeSubtitle}</div>
      </div>
      <div className="main-content">
        <div className="language-selection">
          <h2>{translations[language].chooseLanguage}</h2>
          <div className="language-buttons">
            <button className="lang-btn" onClick={() => handleLanguageChange("en")}>🇬🇧 English</button>
            <button className="lang-btn" onClick={() => handleLanguageChange("hi")}>🇮🇳 हिंदी</button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default LanguagePage;    