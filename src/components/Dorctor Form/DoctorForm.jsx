import React from "react";
import { Routes, Route } from "react-router-dom";

// 🔥 Components
import Sidebar from "./Sidebar";
import Header from "./Header";

// 🔥 Pages
import PersonalDetail from "./PersonalDetail";
import Certification from "./Certification";
import Documentation from "./Documentation";
import BankDetail from "./BankDetail";

const DoctorForm = () => {
  return (
    <div className="h-screen flex flex-col">

      {/* 🔝 Header */}
      <Header />

      {/* 🔽 Main Layout */}
      <div className="flex flex-1 overflow-hidden">

        {/* Sidebar */}
        <Sidebar />

        {/* Right Content */}
        <div className="flex-1 bg-[#f5f7f6] p-6 overflow-y-auto">
          <Routes>
            <Route path="/" element={<PersonalDetail />} />
            <Route path="/certification" element={<Certification />} />
            <Route path="/documentation" element={<Documentation />} />
            <Route path="/bank" element={<BankDetail />} />
          </Routes>
        </div>

      </div>
    </div>
  );
};

export default DoctorForm;