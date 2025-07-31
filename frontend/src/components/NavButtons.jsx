import React from "react";

const NavButtons = ({ toggleLanguage, toggleVoice, goHome, language, voiceEnabled }) => {
  return (
    <div className="nav-buttons">
      <button className="nav-btn" onClick={toggleLanguage} id="langToggle">
        {language === "en" ? "🌐 हिंदी" : "🌐 English"}
      </button>
      <button className="nav-btn" onClick={toggleVoice} id="voiceBtn">
        {voiceEnabled ? "🎧 Voice Off" : "🎧 Voice"}
      </button>
      <button className="nav-btn" onClick={goHome}>🏠 Home</button>
    </div>
  );
};

export default NavButtons;