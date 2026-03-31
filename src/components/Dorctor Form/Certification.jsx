import React from "react";
import { useNavigate } from "react-router-dom";

const Certification = () => {
  const navigate = useNavigate();

  return (
    <div className="flex gap-6 p-6 bg-[#f5f7f6] min-h-screen">

      {/* 🔹 LEFT PROFILE CARD */}
      <div className="w-[260px] bg-white rounded-xl shadow-md p-5 flex flex-col items-center">

        <div className="w-28 h-28 rounded-full bg-gray-300 mb-4 relative">
          <div className="absolute bottom-1 right-1 bg-white p-1 rounded-full shadow">
            📷
          </div>
        </div>

        <h3 className="text-green-700 font-semibold text-center">
          Hey Dr. Name !
        </h3>
        <p className="text-sm text-gray-500 mb-6">Position</p>

        <img
          src="https://cdn-icons-png.flaticon.com/512/4140/4140047.png"
          alt=""
          className="w-full"
        />
      </div>

      {/* 🔹 RIGHT SECTION */}
      <div className="flex-1 bg-[#eaf3f2] rounded-xl p-6 shadow-inner">

        <div className="bg-white rounded-xl p-6 shadow-md">

          {/* Title */}
          <h2 className="text-xl font-semibold mb-6">
            ② Certification
          </h2>

          {/* FORM */}
          <div className="grid grid-cols-2 gap-5">

            <select className="p-3 rounded-lg border shadow-sm">
              <option>Select your highest degree</option>
            </select>

            <select className="p-3 rounded-lg border shadow-sm">
              <option>eg- Meditation, Pranic Healing etc.</option>
            </select>

            <select className="p-3 rounded-lg border shadow-sm">
              <option>Select your graduation year</option>
            </select>

            <input
              type="text"
              placeholder="Enter License or Reg. Number"
              className="p-3 rounded-lg border shadow-sm"
            />

            <select className="p-3 rounded-lg border shadow-sm">
              <option>eg- 1-4 years</option>
            </select>

            {/* Upload Certificate */}
            <div className="flex items-center justify-between p-3 border rounded-lg shadow-sm">
              <span>Graduation Certificate</span>
              <button className="bg-blue-500 text-white px-3 py-1 rounded">
                Upload
              </button>
            </div>

            <select className="p-3 rounded-lg border shadow-sm">
              <option>Yes/No</option>
            </select>

            {/*  Upload Experience */}
            <div className="flex items-center justify-between p-3 border rounded-lg shadow-sm">
              <span>Upload Experience Letter(if have)</span>
              <button className="bg-blue-500 text-white px-3 py-1 rounded">
                Upload
              </button>
            </div>

            <select className="p-3 rounded-lg border shadow-sm">
              <option>eg- RYT 200 / BNYS / Other</option>
            </select>

            {/*  Resume */}
            <div className="flex items-center justify-between p-3 border rounded-lg shadow-sm">
              <span>Resume/CV</span>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">
                Successful
              </span>
            </div>

            <select className="p-3 rounded-lg border shadow-sm">
              <option>eg- Yoga Alliance(USA)</option>
            </select>

            {/* License */}
            <div className="flex items-center justify-between p-3 border rounded-lg shadow-sm">
              <span>License</span>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">
                Successful
              </span>
            </div>

          </div>

          {/* BUTTON */}
          <div className="flex justify-center mt-8">
            <button
              onClick={() => navigate("/doctor/documentation")}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            >
              Save & Continue
            </button>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Certification;