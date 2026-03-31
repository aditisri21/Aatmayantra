import React from "react";
import { useNavigate } from "react-router-dom";

const Documentation = () => {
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
          src="https://cdn-icons-png.flaticon.com/512/4140/4140049.png"
          alt=""
          className="w-full"
        />
      </div>

      {/* 🔹 RIGHT SECTION */}
      <div className="flex-1 bg-[#eaf3f2] rounded-xl p-6 shadow-inner">

        <div className="bg-white rounded-xl p-6 shadow-md">

          {/* Title */}
          <h2 className="text-xl font-semibold mb-6">
            ③ Documentation (Mandatory)
          </h2>

          {/* 🔥 CARDS */}
          <div className="grid grid-cols-2 gap-6">

            {/* Aadhaar */}
            <div className="bg-[#e6f0ef] p-4 rounded-xl shadow-sm">
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium">Aadhar Card/Passport</span>
                <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm">
                  Upload
                </button>
              </div>

              <div className="flex gap-3 mb-3">
                <div className="w-20 h-16 bg-gray-200 rounded flex items-center justify-center text-sm">
                  Front
                </div>
                <div className="w-20 h-16 bg-gray-200 rounded flex items-center justify-center text-sm">
                  Back
                </div>
              </div>

              <button className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm">
                Digilocker
              </button>
            </div>

            {/* Signature */}
            <div className="bg-[#e6f0ef] p-4 rounded-xl shadow-sm">
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium">Signature</span>
                <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm">
                  Upload
                </button>
              </div>

              <div className="w-20 h-16 bg-gray-200 rounded"></div>
            </div>

            {/* PAN */}
            <div className="bg-[#e6f0ef] p-4 rounded-xl shadow-sm">
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium">PAN Card</span>
                <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm">
                  Upload
                </button>
              </div>

              <div className="w-20 h-16 bg-gray-200 rounded mb-3"></div>

              <button className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm">
                Digilocker
              </button>
            </div>

            {/* License */}
            <div className="bg-[#e6f0ef] p-4 rounded-xl shadow-sm">
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium">
                  License/Registration Proof
                </span>
                <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm">
                  Upload
                </button>
              </div>

              <div className="w-20 h-16 bg-gray-200 rounded mb-3"></div>

              <button className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm">
                Digilocker
              </button>
            </div>

          </div>

          {/* Note */}
          <p className="text-xs text-gray-500 mt-6">
            Note: Please upload clear scans in PDF/JPG/PNG format. Max size: 2MB
          </p>

          {/* Button */}
          <div className="flex justify-center mt-6">
            <button
              onClick={() => navigate("/doctor/bank")}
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

export default Documentation;