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
    <div>

      {/* 🔝 Fixed Header */}
      <Header />

      {/* 🔥 Header ke niche space */}
      <div className="pt-[180px]">

        {/* 🔥 ProgressBar (visible now) */}
        <ProgressBar />

        <div className="flex">

          {/* Sidebar */}
          <Sidebar />

          {/* Content */}
          <div className="ml-[260px] flex-1 p-6">
            <Routes>
              <Route index element={<PersonalDetail />} />
              <Route path="certification" element={<Certification />} />
              <Route path="documentation" element={<Documentation />} />
              <Route path="bank" element={<BankDetail />} />
            </Routes>
          </div>

        </div>

      </div>
    </div>
  );
};

export default DoctorForm;