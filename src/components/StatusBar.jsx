import React from "react";
import translations from "../utils/translations";

const StatusBar = ({ language, token, servingToken, currentTime }) => {
  return (
    <div className="status-bar">
      <div className="current-time" id="currentTime">{currentTime}</div>
      <div className="token-info" id="tokenInfo">
        {translations[language].nowServing} {servingToken}
        <br />
        {translations[language].yourTokenIs} {token} – ~{token - servingToken} {translations[language].minutesWait}
      </div>
    </div>
  );
};

export default StatusBar;