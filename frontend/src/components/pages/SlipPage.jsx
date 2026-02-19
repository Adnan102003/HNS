import React, { useState } from "react";
// import QRCode from "qrcode.react";
import translations from "../../utils/translations";
import { departments } from "../../utils/data";
import { useNavigate } from "react-router-dom";
// import mapImage from "../../assets/MAP.png";

const SlipPage = ({
  language,
  selectedDoctor,
  selectedDepartment,
  token,
  servingToken,
  resetFlow
}) => {
  const navigate = useNavigate();
  const [showMapModal, setShowMapModal] = useState(false);
  const deptName = departments[language].find((d) => d.id === selectedDepartment)?.name || "";
  const waitTime = (token - servingToken) * 1;

  // const qrText = `Department: ${deptName}\nDoctor: ${selectedDoctor.name}\nRoom: ${selectedDoctor.room}\nTime: ${selectedDoctor.timing}\nToken: ${token}`;

  const simulatePrint = () => {
    alert("Printing slip... (This is a simulation)");
  };

  const downloadQR = () => {
    const canvas = document.querySelector("canvas");
    const link = document.createElement("a");
    link.download = "appointment-qr.png";
    link.href = canvas.toDataURL();
    link.click();
  };

  const openMapModal = () => {
    setShowMapModal(true);
  };

  const closeMapModal = () => {
    setShowMapModal(false);
  };

  return (
    <div className="page active" id="slipPage">
      <div className="header">
        <h1>{translations[language].slipHeader}</h1>
        <div className="subtitle">{translations[language].slipSubheader}</div>
      </div>
      <div className="main-content">
        <div className="slip-container">
          <div className="slip-title">{translations[language].appointmentTitle}</div>
          <div className="slip-info">
            <strong>{translations[language].deptLabel}</strong> {deptName}
          </div>
          <div className="slip-info">
            <strong>{translations[language].doctorLabel}</strong> {selectedDoctor.name}
          </div>
          <div className="slip-info">
            <strong>{translations[language].roomLabel}</strong> {selectedDoctor.room}
          </div>
          <div className="slip-info">
            <strong>{translations[language].timeLabel}</strong> {selectedDoctor.timing}
          </div>
          <div className="slip-info">
            <strong>{translations[language].tokenLabel}</strong> {token}
          </div>
          <div className="slip-info">
            <strong>{translations[language].waitLabel}</strong> {waitTime} {translations[language].minutesWait}
          </div>
          {/* <div id="qrcode">
            <QRCode value={qrText} size={200} />
          </div> */}
          <div style={{ marginTop: 30 }}>
            <button className="btn btn-success" onClick={simulatePrint}>
              {translations[language].printBtn}
            </button>
            <button className="btn btn-secondary" onClick={downloadQR}>
              {translations[language].downloadBtn}
            </button>
            <button
              className="btn"
              onClick={() => {
                navigate("/");
              }}
            >
              {translations[language].startAgainBtn}
            </button>
            <button
              className="btn"
              onClick={openMapModal}
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                border: "none",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "1px",
                fontFamily: "Poppins, sans-serif"
              }}
            >
              🗺️ Map View
            </button>
          </div>
        </div>
        <div className="map-container" style={{
          background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
          borderRadius: "20px",
          padding: "2rem",
          marginTop: "2rem",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          border: "2px solid rgba(255,255,255,0.3)"
        }}>
          <h3 style={{
            color: "#2c3e50",
            fontSize: "2rem",
            fontWeight: "600",
            marginBottom: "1.5rem",
            textAlign: "center",
            textShadow: "0 2px 4px rgba(0,0,0,0.1)",
            fontFamily: "Poppins, sans-serif"
          }}>
            {translations[language].mapTitle}
          </h3>
          <div className="map-placeholder" style={{
            cursor: "pointer",
            transition: "all 0.3s ease",
            borderRadius: "15px",
            overflow: "hidden",
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)"
          }}
          onClick={openMapModal}
          onMouseEnter={(e) => {
            e.target.style.transform = "scale(1.02)";
            e.target.style.boxShadow = "0 12px 35px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "scale(1)";
            e.target.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
          }}
          >
            <center>
              <img 
                // src={mapImage} 
                height="380px" 
                width="600px" 
                alt="Hospital Map"
                style={{
                  borderRadius: "15px",
                  transition: "all 0.3s ease"
                }}
              />
            </center>
          </div>
          <div style={{
            textAlign: "center",
            marginTop: "1rem",
            color: "#7f8c8d",
            fontSize: "0.9rem",
            fontStyle: "italic"
          }}>
            Click on the map to view in full size
          </div>
        </div>
      </div>

      {/* Map Modal */}
      {showMapModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 9999,
          backdropFilter: "blur(5px)"
        }}>
          <div style={{
            position: "relative",
            maxWidth: "90%",
            maxHeight: "90%",
            borderRadius: "15px",
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)"
          }}>
            <button
              onClick={closeMapModal}
              style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                background: "rgba(255,255,255,0.9)",
                border: "none",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                fontSize: "20px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#333",
                fontWeight: "bold",
                boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                transition: "all 0.3s ease",
                zIndex: 10000
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(255,255,255,1)";
                e.target.style.transform = "scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255,255,255,0.9)";
                e.target.style.transform = "scale(1)";
              }}
            >
              ✕
            </button>
            <img 
              // src={mapImage} 
              alt="Hospital Map" 
              style={{
                width: "100%",
                height: "auto",
                display: "block"
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default SlipPage;
