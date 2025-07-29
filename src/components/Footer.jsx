import React from "react";
import translations from "../utils/translations";

const Footer = ({ language }) => {
  return (
    <div className="footer">
      <div id="footerText">{translations[language].footerText}</div>
    </div>
  );
};

export default Footer;