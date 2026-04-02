import React from "react";
import { useNavigate } from "react-router-dom";

const Certification = () => {
  const navigate = useNavigate();

  const handleNext = () => {
    let steps = JSON.parse(localStorage.getItem("completedSteps")) || [];

    if (!steps.includes(1)) {
      steps.push(1);
      localStorage.setItem("completedSteps", JSON.stringify(steps));
    }

    navigate("/documentation");
  };

  return (
    <div className="flex-1 p-6 bg-[#f5f7f6] min-h-screen">

      <div className="bg-[#eaf3f2] rounded-xl p-6 shadow-inner">
        <div className="bg-white rounded-xl p-6 shadow-md">

          <h2 className="text-xl font-semibold mb-6">② Certification</h2>

          <div className="grid grid-cols-2 gap-5">

            <select className="input"><option>Select Degree</option></select>
            <select className="input"><option>Specialization</option></select>

            <select className="input"><option>Year</option></select>
            <input className="input" placeholder="License Number" />

            <select className="input"><option>Experience</option></select>

            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span>Certificate</span>
              <button className="btn-upload">Upload</button>
            </div>

            <select className="input"><option>Certified?</option></select>

            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span>Experience Letter</span>
              <button className="btn-upload">Upload</button>
            </div>

            <select className="input"><option>Certification Type</option></select>

            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span>Resume</span>
              <span className="badge">Done</span>
            </div>

            <select className="input"><option>Authority</option></select>

            <div className="flex justify-between items-center p-3 border rounded-lg">
              <span>License</span>
              <span className="badge">Done</span>
            </div>

          </div>

          <div className="flex justify-center mt-8">
            <button onClick={handleNext} className="btn-main">
              Save & Continue →
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Certification;