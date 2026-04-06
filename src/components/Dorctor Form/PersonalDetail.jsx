// import React from "react";
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";

// const PersonalDetail = () => {
//   const navigate = useNavigate();

//   // 🔥 handle next
//   const handleNext = () => {
//     let steps = JSON.parse(localStorage.getItem("completedSteps")) || [];

//     if (!steps.includes(0)) {
//       steps.push(0);
//       localStorage.setItem("completedSteps", JSON.stringify(steps));
//     }

//     navigate("/certification");
//   };

//   return (
//     <div className="flex-1 p-6 bg-[#f5f7f6] min-h-screen">

//       <motion.div
//         initial={{ x: 40, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         className="bg-[#eaf3f2] rounded-xl p-6 shadow-inner"
//       >
//         <div className="bg-white rounded-xl p-6 shadow-md">

//           {/* Title */}
//           <h2 className="text-xl font-semibold mb-6 text-green-800">
//             ① Personal Details
//           </h2>

//           {/* Form */}
//           <div className="grid grid-cols-2 gap-5">

//             <input
//               type="text"
//               placeholder="Enter Full Name (as per official ID)"
//               className="col-span-2 p-3 rounded-lg border shadow-sm outline-none"
//             />

//             <input type="date" className="p-3 rounded-lg border shadow-sm" />

//             <select className="p-3 rounded-lg border shadow-sm">
//               <option>Select Gender</option>
//             </select>

//             <input
//               type="text"
//               placeholder="Contact Number"
//               className="p-3 rounded-lg border shadow-sm"
//             />

//             <input
//               type="email"
//               placeholder="Email Address"
//               className="p-3 rounded-lg border shadow-sm"
//             />

//             <select className="p-3 rounded-lg border shadow-sm">
//               <option>Select State</option>
//             </select>

//             <select className="p-3 rounded-lg border shadow-sm">
//               <option>Select City</option>
//             </select>

//             <input
//               type="text"
//               placeholder="Enter Pincode"
//               className="p-3 rounded-lg border shadow-sm"
//             />

//             <select className="p-3 rounded-lg border shadow-sm">
//               <option>Select Language</option>
//             </select>
//           </div>

//           {/* Button */}
//           <div className="flex justify-center mt-8">
//             <button
//               onClick={handleNext}
//               className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
//             >
//               Save & Continue →
//             </button>
//           </div>

//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default PersonalDetail;




import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const PersonalDetail = () => {
  const navigate = useNavigate();

  const handleNext = () => {
    let steps = JSON.parse(localStorage.getItem("completedSteps")) || [];

    if (!steps.includes(0)) {
      steps.push(0);
      localStorage.setItem("completedSteps", JSON.stringify(steps));
    }

    navigate("/certification");
  };

  return (
    <div className="flex-1 p-6 bg-[#f4f8f7] min-h-screen">

      <motion.div
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="bg-[#e6f2ef] rounded-2xl p-6 shadow-inner"
      >
        <div className="bg-white rounded-2xl p-8 shadow-md">

          {/* Title */}
          <h2 className="text-lg font-semibold mb-6 text-gray-800">
            ① Personal details
          </h2>

          {/* Form */}
          <div className="grid grid-cols-2 gap-6">

            {/* Name */}
            <div className="col-span-2">
              <label className="text-sm text-gray-600 mb-1 block">
                Name
              </label>
              <input
                type="text"
                placeholder="Enter Full Name (as per official ID)"
                className="w-full p-3 rounded-lg border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>

            {/* DOB */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                Date of Birth
              </label>
              <input
                type="date"
                className="w-full p-3 rounded-lg border border-gray-200 shadow-sm focus:ring-2 focus:ring-green-400"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                Gender
              </label>
              <select className="w-full p-3 rounded-lg border border-gray-200 shadow-sm focus:ring-2 focus:ring-green-400">
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            {/* Contact */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                Contact Number
              </label>
              <input
                type="text"
                placeholder="Enter contact number"
                className="w-full p-3 rounded-lg border border-gray-200 shadow-sm focus:ring-2 focus:ring-green-400"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter email address"
                className="w-full p-3 rounded-lg border border-gray-200 shadow-sm focus:ring-2 focus:ring-green-400"
              />
            </div>

            {/* State */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                State
              </label>
              <select className="w-full p-3 rounded-lg border border-gray-200 shadow-sm focus:ring-2 focus:ring-green-400">
                <option>Select State</option>
              </select>
            </div>

            {/* City */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                City
              </label>
              <select className="w-full p-3 rounded-lg border border-gray-200 shadow-sm focus:ring-2 focus:ring-green-400">
                <option>Select City</option>
              </select>
            </div>

            {/* Pincode */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                Pincode
              </label>
              <input
                type="text"
                placeholder="Enter Pincode"
                className="w-full p-3 rounded-lg border border-gray-200 shadow-sm focus:ring-2 focus:ring-green-400"
              />
            </div>

            {/* Language */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                Language Spoken
              </label>
              <select className="w-full p-3 rounded-lg border border-gray-200 shadow-sm focus:ring-2 focus:ring-green-400">
                <option>Select Language</option>
              </select>
            </div>

          </div>

          {/* Button */}
          <div className="flex justify-center mt-10">
            <button
              onClick={handleNext}
              className="bg-blue-600 text-white px-7 py-2.5 rounded-lg shadow-md hover:bg-blue-700 transition-all"
            >
              Save & Continue
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default PersonalDetail;