import React from "react";
import { useNavigate } from "react-router-dom";

const NavButtons = ({ language, setLanguage, voiceEnabled, setVoiceEnabled, goHome }) => {
  const navigate = useNavigate();

  const toggleLanguage = () => {
    const newLanguage = language === "en" ? "hi" : "en";
    setLanguage(newLanguage);
  };

  const toggleVoice = () => {
    setVoiceEnabled(!voiceEnabled);
  };

  const handleHomeClick = () => {
    goHome();
    navigate("/");
  };

  return (
    <div className="nav-buttons">
      <button className="nav-btn" onClick={toggleLanguage} id="langToggle">
        {language === "en" ? "🌐 हिंदी" : "🌐 English"}
      </button>
      <button className="nav-btn" onClick={toggleVoice} id="voiceBtn">
        {voiceEnabled ? "🎧 Voice Off" : "🎧 Voice"}
      </button>
      <button className="nav-btn" onClick={handleHomeClick}>🏠 Home</button>
    </div>
  );
};

export default NavButtons;