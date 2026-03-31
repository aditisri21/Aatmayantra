// import React from 'react'

// const Sidebar = () => {
//   return (
//     <div>
//         <nav>
//       <Link to=""><li>Personal Detail</li></Link>
//       <Link to=""><li>Documentation</li></Link>
//       <Link to=""><li>Certification</li></Link>    
//       <Link to=""><li>Bank Detail</li></Link>
//       </nav>
//     </div>
//   )
// }

// export default Sidebar




import React from "react";
import { User, FileText, FileCheck, CreditCard } from "lucide-react";

const Sidebar = () => {
  return (
    <div className="w-[260px] h-screen bg-[#eaf3f2] p-6 flex flex-col justify-between">
      
      {/* Logo */}
      <div>
        <div className="flex items-center gap-3 mb-10">
          <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow">
            <span className="text-green-700 font-bold">A</span>
          </div>
          <h1 className="text-xl font-semibold text-gray-700">
            AATMAYANTRA
          </h1>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-8 relative">

          {/* Line */}
          <div className="absolute left-4 top-6 h-[250px] w-[2px] bg-gray-300"></div>

          {/* Item */}
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-green-700 text-white flex items-center justify-center z-10">
              <User size={16} />
            </div>
            <p className="text-green-700 font-semibold">Personal Details</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center z-10">
              <FileText size={16} />
            </div>
            <p className="text-gray-600">Certification</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center z-10">
              <FileCheck size={16} />
            </div>
            <p className="text-gray-600">Documentation</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center z-10">
              <CreditCard size={16} />
            </div>
            <p className="text-gray-600">Bank Details</p>
          </div>
        </div>
      </div>

      {/* Bottom Illustration */}
      <div className="mt-10">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="illustration"
          className="w-full opacity-80"
        />
      </div>
    </div>
  );
};

export default Sidebar;