
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";  
import NavButtons from "./components/NavButtons";
import EmergencyButton from "./components/EmergencyButton";
import StatusBar from "./components/StatusBar";
import Footer from "./components/Footer";
import LanguagePage from "./components/pages/LanguagePage";
import DepartmentPage from "./components/pages/DepartmentPage";
import DoctorPage from "./components/pages/DoctorPage";
import SlipPage from "./components/pages/SlipPage";
import ChatWidget from "./components/chatWidget";
// import translations from "./utils/translations";
// import { departments, doctorsData } from "./utils/data";
import useSpeech from "./hooks/useSpeech";
import "./App.css"; // Assuming you have a CSS file for styles

const App = () => {
  const [language, setLanguage] = useState(
    localStorage.getItem("hospitalKioskLang") || "en"
  );
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [currentPage, setCurrentPage] = useState("language");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState({});
  const [token, setToken] = useState(28);
  const [servingToken, setServingToken] = useState(24);
  const { speak } = useSpeech(voiceEnabled, language);
  

  useEffect(() => {
    const interval = setInterval(() => {
      setServingToken((prev) => Math.min(prev + 1, token));
    }, 30000);
    return () => clearInterval(interval);
  }, [token]);

  useEffect(() => {
    localStorage.setItem("hospitalKioskLang", language);
  }, [language]);

  const goHome = () => {
    setSelectedDepartment("");
    setSelectedDoctor({});
    setCurrentPage("language");
  };

  return (
    <Router>
    <div className="app-container">
      <NavButtons
        language={language}
        setLanguage={setLanguage}
        voiceEnabled={voiceEnabled}
        setVoiceEnabled={setVoiceEnabled}
        goHome={goHome}
      />
      <EmergencyButton
        setSelectedDepartment={setSelectedDepartment}
        setCurrentPage={setCurrentPage}
      />
      <StatusBar
        servingToken={servingToken}
        token={token}
        language={language}
      />
      <Routes>
        <Route path="/" element={<LanguagePage setLanguage={setLanguage} language={language} speak={speak} />} />
        <Route path="/department" element={
          <DepartmentPage
            language={language}
            setSelectedDepartment={setSelectedDepartment}
            setCurrentPage={setCurrentPage}
            speak={speak}
          />
        } />
        <Route path="/doctor" element={
          <DoctorPage
            language={language}
            selectedDepartment={selectedDepartment}
            
            setSelectedDoctor={setSelectedDoctor}
            setCurrentPage={setCurrentPage}
            speak={speak}
          />
        } />
        <Route path="/slip" element={
          <SlipPage
            language={language}
            selectedDoctor={selectedDoctor}
            selectedDepartment={selectedDepartment}
            
            token={token}
            servingToken={servingToken}
            setToken={setToken}
            goHome={goHome}
            speak={speak}
          />
        } />
      </Routes>
      
      <ChatWidget />
      <Footer language={language} />
    </div>
    </Router>
  );
};

export default App;
