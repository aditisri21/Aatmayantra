// import React from "react";

// const Sidebar = () => {
//   return (
//     <div className="w-[260px] bg-[#f5f7f6] p-5">

//       {/* 🔹 Profile Card */}
//       <div className="bg-white rounded-xl shadow-md p-5 flex flex-col items-center">

//         {/* Profile Image */}
//         <div className="w-28 h-28 rounded-full bg-gray-300 mb-4 relative flex items-center justify-center">
//           <span className="text-3xl">👩‍⚕️</span>

//           {/* Camera icon */}
//           <div className="absolute bottom-1 right-1 bg-white p-1 rounded-full shadow text-xs">
//             📷
//           </div>
//         </div>

//         {/* Name */}
//         <h3 className="text-green-700 font-semibold text-center">
//           Hey Dr. Name !
//         </h3>

//         {/* Position */}
//         <p className="text-sm text-gray-500 mb-6">Position</p>

//         {/* 🔥 Vector Image */}
//         <img
//           src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
//           alt="illustration"
//           className="w-full"
//         />
//       </div>

//     </div>
//   );
// };

// export default Sidebar;











// import React from "react";
// import { useLocation } from "react-router-dom";

// // 🔥 Import images
// import step1 from "../../assets/drstep1.svg";
// import step2 from "../../assets/drstep2.svg";
// import step3 from "../../assets/drstep3.svg";
// import step4 from "../../assets/drstep4.svg";

// const Sidebar = () => {
//   const location = useLocation();

//   // 🔥 Route ke hisaab se image select
//   const getImage = () => {
//     switch (location.pathname) {
//       case "/":
//         return step1;
//       case "/certification":
//         return step2;
//       case "/documentation":
//         return step3;
//       case "/bank":
//         return step4;
//       default:
//         return step1;
//     }
//   };

//   return (
//     <div className="w-[260px] bg-[#f5f7f6] p-5">

//       {/* 🔹 Profile Card */}
//       <div className="bg-white rounded-xl shadow-md p-5 flex flex-col items-center">

//         {/* Profile Image */}
//         <div className="w-28 h-28 rounded-full bg-gray-300 mb-4 relative flex items-center justify-center">
//           <span className="text-3xl">👩‍⚕️</span>

//           <div className="absolute bottom-1 right-1 bg-white p-1 rounded-full shadow text-xs">
//             📷
//           </div>
//         </div>

//         {/* Name */}
//         <h3 className="text-green-700 font-semibold text-center">
//           Hey Dr. Name !
//         </h3>

//         <p className="text-sm text-gray-500 mb-6">Position</p>

//         {/* 🔥 Dynamic Image */}
//         <img
//           src={getImage()}
//           alt="step illustration"
//           className="w-full transition-all duration-300"
//         />
//       </div>

//     </div>
//   );
// };

// export default Sidebar;









import React from "react";
import { useLocation } from "react-router-dom";

import step1 from "../../assets/drstep1.svg";
import step2 from "../../assets/drstep2.svg";
import step3 from "../../assets/drstep3.svg";
import step4 from "../../assets/drstep4.svg";

const Sidebar = () => {
  const location = useLocation();

  const getImage = () => {
    switch (location.pathname) {
      case "/":
        return step1;
      case "/certification":
        return step2;
      case "/documentation":
        return step3;
      case "/bank":
        return step4;
      default:
        return step1;
    }
  };

  return (
    <div className="fixed top-[180px] left-0 w-[260px] h-[calc(100vh-180px)] bg-[#f5f7f6] p-5">

      <div className="bg-white rounded-xl shadow-md p-5 flex flex-col items-center h-full">

        <div className="w-28 h-28 rounded-full bg-gray-300 mb-4 relative flex items-center justify-center">
          👩‍⚕️
        </div>

        <h3 className="text-green-700 font-semibold">Hey Dr. Name !</h3>
        <p className="text-sm text-gray-500 mb-6">Position</p>

        <img
          src={getImage()}
          alt="step"
          className="w-full mt-auto"
        />
      </div>

    </div>
  );
};

export default Sidebar;