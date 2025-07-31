import React from "react";
import { departments } from "../../utils/data";
import translations from "../../utils/translations";
import { useNavigate } from "react-router-dom";
const DepartmentPage = ({ language, setSelectedDepartment, setCurrentPage, speak }) => {
  const navigate = useNavigate();
  const handleSelect = (deptId) => {
    setSelectedDepartment(deptId);
    navigate("/doctor");
  };

  return (
    <div className="page active" id="departmentPage">
      <div className="header">
        <h1>{translations[language].deptTitle}</h1>
        <div className="subtitle">{translations[language].deptSubtitle}</div>
      </div>
      <div className="main-content">
        <div className="department-grid">
          {departments[language].map((dept) => (
            <div key={dept.id} className="dept-card" onClick={() => handleSelect(dept.id)}>
              <div className="dept-icon">{dept.icon}</div>
              <div className="dept-name">{dept.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DepartmentPage;