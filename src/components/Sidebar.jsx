import { useState } from "react";
import {
  MdDashboard,
  MdPeople,
  MdCalendarMonth,
  MdMessage,
  MdPayment,
  MdSettings,
  MdLogout,
} from "react-icons/md";

import logo from "../assets/logo.svg";

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  const menu = [
    { name: "Dashboard", icon: <MdDashboard size={22} /> },
    { name: "Patients", icon: <MdPeople size={22} /> },
    { name: "My Schedule", icon: <MdCalendarMonth size={22} /> },
    { name: "Messages", icon: <MdMessage size={22} /> },
    { name: "Payment", icon: <MdPayment size={22} /> },
    { name: "Settings", icon: <MdSettings size={22} /> },
  ];

  return (
    <div className="w-[240px] min-h-screen bg-[#e6f3f1] flex flex-col justify-between py-8 pl-5 pr-0 rounded-r-[50px]">

      {/* TOP */}
      <div>

        {/* LOGO */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-14 h-14 rounded-full overflow-hidden shadow">
            <img
              src={logo}
              alt="logo"
              className="w-full h-full object-cover"
            />
          </div>

          <h1 className="text-[16px] font-semibold text-gray-700">
            AATMAYANTRA
          </h1>
        </div>

        {/* MENU */}
        <div className="flex flex-col gap-2">
          {menu.map((item) => {
            const isActive = active === item.name;

            return (
              <div
                key={item.name}
                onClick={() => setActive(item.name)}
                className="relative flex items-center gap-3 px-4 py-3 cursor-pointer group transition-all duration-300"
              >
                {/* ACTIVE BG */}
                {isActive && (
                  <div className="absolute inset-0 bg-white rounded-l-full shadow-md transition-all duration-300"></div>
                )}

                {/* CONTENT */}
                <div className="relative flex items-center gap-3 z-10">
                  
                  {/* ICON */}
                  <div className="text-[#1D7464]">
                    {item.icon}
                  </div>

                  {/* TEXT + UNDERLINE */}
                  <span
                    className={`text-[14px] relative inline-block transition-all duration-300
                      ${
                        isActive
                          ? "text-[#1D7464] font-semibold"
                          : "text-gray-600 group-hover:text-[#1D7464]"
                      }
                    `}
                  >
                    {item.name}

                    {/* UNDERLINE */}
                    {isActive && (
                      <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-[#1D7464] rounded-full"></span>
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* LOGOUT */}
      <div
        onClick={() => setActive("Logout")}
        className="flex items-center gap-3 px-4 py-3 cursor-pointer text-gray-600 hover:bg-red-100 hover:text-red-500 rounded-xl transition"
      >
        <MdLogout size={22} />
        <span className="text-[14px]">Logout</span>
      </div>
    </div>
  );
}