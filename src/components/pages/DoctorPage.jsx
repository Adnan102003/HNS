import React from "react";
import { doctorsData, departments } from "../../utils/data";
import translations from "../../utils/translations";
import { useNavigate } from "react-router-dom";

const DoctorPage = ({ language, selectedDepartment, setSelectedDoctor, setCurrentPage, speak }) => {
  const doctors = doctorsData[selectedDepartment]?.[language] || [];
  const getStatusText = (status) => {
    if (status === "available") return translations[language].available;
    if (status === "leave") return translations[language].onLeave;
    return translations[language].opdClosed;
  };
  const navigate = useNavigate();
  return (
    <div className="page active" id="doctorPage">
      <div className="header">
        <h1>{translations[language].doctorTitle}</h1>
        <div className="subtitle">{translations[language].doctorSubtitle}</div>
      </div>
      <div className="main-content">
        <div className="doctors-grid">
          {doctors.map((doc, index) => (
            <div
              key={index}
              className="doctor-card"
              onClick={() => {
                setSelectedDoctor(doc);
                navigate("/slip");
                //speak(translations[language].doctorSelected.replace("{name}", doc.name));
              }}
            >
              <div className="doctor-name">{doc.name}</div>
              <div className="doctor-info">Room: {doc.room}</div>
              <div className="doctor-info">Time: {doc.timing}</div>
              <div className={`status-badge status-${doc.status}`}>{getStatusText(doc.status)}</div>
            </div>
          ))}
        </div>
        <div className="map-container">
          <h3>{translations[language].mapTitle}</h3>
          <div className="map-placeholder">
            <center>
              <img src="/map.png" height="380px" width="600px" alt="Hospital Map" />
            </center>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorPage;