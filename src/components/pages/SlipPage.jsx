import React, { useEffect } from "react";
// import QRCode from "qrcode.react";
import translations from "../../utils/translations";
import { departments } from "../../utils/data";
import { useNavigate } from "react-router-dom";
const SlipPage = ({
  language,
  selectedDoctor,
  selectedDepartment,
  token,
  servingToken,
  resetFlow
}) => {
  const navigate = useNavigate();
  const deptName = departments[language].find((d) => d.id === selectedDepartment)?.name || "";
  const waitTime = (token - servingToken) * 1;

  const qrText = `Department: ${deptName}\nDoctor: ${selectedDoctor.name}\nRoom: ${selectedDoctor.room}\nTime: ${selectedDoctor.timing}\nToken: ${token}`;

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
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlipPage;
