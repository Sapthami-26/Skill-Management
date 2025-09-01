
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Approve from "./pages/Approve";
import Report from "./pages/Report";
import Employeesubmission from "./pages/EmployeeSubmission";
import CurrentSkill  from "./pages/CurrentSkill";
import PrimarySkill  from "./pages/PrimarySkill";
import SecondarySkill  from "./pages/SecondarySkill";

function App() {
  const location = useLocation();

  const pageTitles = {
    "/": "Employeesubmission",
    "/employeesubmission": "Employeesubmission",
    "/approve": "Manager Approve",
    "/report": "Report",
   
  };

  const currentTitle = pageTitles[location.pathname.toLowerCase()] || "My App";

  return (
    <>
      <h1 className= "title" style={{ fontweight:"700",  fontsize:"20px",fontStyle:"bold"}}><Header title={currentTitle} /></h1>
      <Navbar />
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Employeesubmission />} />
          <Route path="/employeesubmission" element={<Employeesubmission />} />
          <Route path="/approve" element={<Approve />} />
          <Route path="/report" element={<Report />} />
          <Route path="/CurrentSkill" element={<CurrentSkill/>}/>
           <Route path="/SecondarySkill" element={<SecondarySkill/>}/>
            <Route path="/PrimarySkill" element={<PrimarySkill/>}/>
        </Routes>
      </div>
    </>
  );
}

export default App;
