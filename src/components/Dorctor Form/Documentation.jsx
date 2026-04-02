import React from "react";
import { useNavigate } from "react-router-dom";

const Documentation = () => {
  const navigate = useNavigate();

  const handleNext = () => {
    let steps = JSON.parse(localStorage.getItem("completedSteps")) || [];

    if (!steps.includes(2)) {
      steps.push(2);
      localStorage.setItem("completedSteps", JSON.stringify(steps));
    }

    navigate("/bank");
  };

  return (
    <div className="flex-1 p-6 bg-[#f5f7f6] min-h-screen">

      <div className="bg-[#eaf3f2] rounded-xl p-6 shadow-inner">
        <div className="bg-white rounded-xl p-6 shadow-md">

          <h2 className="text-xl font-semibold mb-6">
            ③ Documentation (Mandatory)
          </h2>

          <div className="grid grid-cols-2 gap-6">

            {/* Card */}
            {["Aadhar", "Signature", "PAN", "License"].map((item, i) => (
              <div key={i} className="bg-[#e6f0ef] p-4 rounded-xl">

                <div className="flex justify-between mb-3">
                  <span>{item}</span>
                  <button className="btn-upload">Upload</button>
                </div>

                <div className="w-20 h-16 bg-gray-200 rounded mb-2"></div>

                <button className="btn-digi">Digilocker</button>
              </div>
            ))}

          </div>

          <p className="text-xs text-gray-500 mt-6">
            Upload clear files (PDF/JPG/PNG)
          </p>

          <div className="flex justify-center mt-6">
            <button onClick={handleNext} className="btn-main">
              Save & Continue →
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Documentation;