import React from "react";
import { Routes, Route } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";
import ProgressBar from "./ProgressBar";

import PersonalDetail from "./PersonalDetail";
import Certification from "./Certification";
import Documentation from "./Documentation";
import BankDetail from "./BankDetail";

const DoctorForm = () => {
  return (
    <div className="h-screen flex flex-col">

      
      <Header />
       <ProgressBar />    
      <div className="flex flex-1">
   
        <Sidebar />
        
        <div className="flex-1 overflow-y-auto">
          <Routes>
            <Route index element={<PersonalDetail />} />
            <Route path="certification" element={<Certification />} />
            <Route path="documentation" element={<Documentation />} />
            <Route path="bank" element={<BankDetail />} />
          </Routes>
        </div>

      </div>
    </div>
  );
};

export default DoctorForm;