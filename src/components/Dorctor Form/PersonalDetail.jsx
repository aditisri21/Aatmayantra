import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const PersonalDetail = () => {
  const navigate = useNavigate();

  // 🔥 handle next
  const handleNext = () => {
    let steps = JSON.parse(localStorage.getItem("completedSteps")) || [];

    if (!steps.includes(0)) {
      steps.push(0);
      localStorage.setItem("completedSteps", JSON.stringify(steps));
    }

    navigate("/certification");
  };

  return (
    <div className="flex-1 p-6 bg-[#f5f7f6] min-h-screen">

      <motion.div
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="bg-[#eaf3f2] rounded-xl p-6 shadow-inner"
      >
        <div className="bg-white rounded-xl p-6 shadow-md">

          {/* Title */}
          <h2 className="text-xl font-semibold mb-6 text-green-800">
            ① Personal Details
          </h2>

          {/* Form */}
          <div className="grid grid-cols-2 gap-5">

            <input
              type="text"
              placeholder="Enter Full Name (as per official ID)"
              className="col-span-2 p-3 rounded-lg border shadow-sm outline-none"
            />

            <input type="date" className="p-3 rounded-lg border shadow-sm" />

            <select className="p-3 rounded-lg border shadow-sm">
              <option>Select Gender</option>
            </select>

            <input
              type="text"
              placeholder="Contact Number"
              className="p-3 rounded-lg border shadow-sm"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="p-3 rounded-lg border shadow-sm"
            />

            <select className="p-3 rounded-lg border shadow-sm">
              <option>Select State</option>
            </select>

            <select className="p-3 rounded-lg border shadow-sm">
              <option>Select City</option>
            </select>

            <input
              type="text"
              placeholder="Enter Pincode"
              className="p-3 rounded-lg border shadow-sm"
            />

            <select className="p-3 rounded-lg border shadow-sm">
              <option>Select Language</option>
            </select>
          </div>

          {/* Button */}
          <div className="flex justify-center mt-8">
            <button
              onClick={handleNext}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            >
              Save & Continue →
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default PersonalDetail;