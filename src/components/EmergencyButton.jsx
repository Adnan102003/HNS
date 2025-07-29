import React from "react";

const EmergencyButton = ({ onClick }) => {
  return (
    <button className="emergency-btn" onClick={onClick} title="Emergency Help">
      🚨
    </button>
  );
};

export default EmergencyButton;