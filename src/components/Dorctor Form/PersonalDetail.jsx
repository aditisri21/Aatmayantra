import React from "react";

const PersonalDetail = () => {
  return (
    <div className="flex gap-6 p-6 bg-[#f5f7f6] min-h-screen">

      {/* 🔹 LEFT PROFILE CARD */}
      <div className="w-[260px] bg-white rounded-xl shadow-md p-5 flex flex-col items-center">

        {/* Profile Image */}
        <div className="w-28 h-28 rounded-full bg-gray-300 relative mb-4">
          <div className="absolute bottom-1 right-1 bg-white p-1 rounded-full shadow">
            📷
          </div>
        </div>

        {/* Name */}
        <h3 className="text-green-700 font-semibold text-center">
          Hey Dr. Name !
        </h3>
        <p className="text-sm text-gray-500 mb-6">Position</p>

        {/* Illustration */}
        <img
          src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
          alt=""
          className="w-full"
        />
      </div>

      {/* 🔹 RIGHT FORM SECTION */}
      <div className="flex-1 bg-[#eaf3f2] rounded-xl p-6 shadow-inner">

        <div className="bg-white rounded-xl p-6 shadow-md">

          {/* Title */}
          <h2 className="text-xl font-semibold mb-6">
            ① Personal details
          </h2>

          {/* Form */}
          <div className="grid grid-cols-2 gap-5">

            <input
              type="text"
              placeholder="Enter Full Name (as per official ID)"
              className="col-span-2 p-3 rounded-lg border shadow-sm outline-none"
            />

            <input
              type="date"
              className="p-3 rounded-lg border shadow-sm outline-none"
            />

            <select className="p-3 rounded-lg border shadow-sm outline-none">
              <option>Select Gender</option>
            </select>

            <input
              type="text"
              placeholder="Contact Number"
              className="p-3 rounded-lg border shadow-sm outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="p-3 rounded-lg border shadow-sm outline-none"
            />

            <select className="p-3 rounded-lg border shadow-sm outline-none">
              <option>Select State</option>
            </select>

            <select className="p-3 rounded-lg border shadow-sm outline-none">
              <option>Select City</option>
            </select>

            <input
              type="text"
              placeholder="Enter Pincode"
              className="p-3 rounded-lg border shadow-sm outline-none"
            />

            <select className="p-3 rounded-lg border shadow-sm outline-none">
              <option>Select Language</option>
            </select>

          </div>

          {/* Button */}
          <div className="flex justify-center mt-8">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition">
              Save & Continue
            </button>
          </div>

        </div>
      </div>

    </div>
  );
};

export default PersonalDetail;