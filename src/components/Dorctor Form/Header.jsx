import React from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const Header = () => {
  const location = useLocation();

  const steps = [
    { path: "/doctor/", label: "Step-1" },
    { path: "/doctor/certification", label: "Step-2" },
    { path: "/doctor/documentation", label: "Step-3" },
    { path: "/doctor/bank", label: "Step-4" },
  ];

  const currentIndex = steps.findIndex(
    (step) =>
      location.pathname === step.path ||
      (step.path === "/doctor/" && location.pathname === "/doctor")
  );

  return (
    <div className="w-full bg-gradient-to-r from-[#1f6f63] to-[#3bbfa6] pt-6 pb-10 text-white">

      {/* 🔥 Logo / Title */}
      <div className="text-center mb-6">
        <h1 className="text-4xl font-bold tracking-widest">
          AATMAYANTRA
        </h1>
      </div>

      {/* 🔥 Stepper */}
      <div className="flex justify-center items-center gap-16 relative px-10">

        {/* Background Line */}
        <div className="absolute top-5 left-10 right-10 h-[3px] bg-white/30 rounded"></div>

        {steps.map((step, index) => {
          const isActive = index <= currentIndex;

          return (
            <div key={index} className="flex flex-col items-center relative z-10">

              {/* 🔵 Circle */}
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: isActive ? 1.2 : 1 }}
                transition={{ duration: 0.3 }}
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold
                  ${isActive ? "bg-white text-green-700 shadow-lg" : "bg-white/30 text-white"}`}
              >
                {index + 1}
              </motion.div>

              {/* 🔤 Label */}
              <p className="text-sm mt-2">{step.label}</p>

              {/* 🔥 Animated Progress Line */}
              {index < currentIndex && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.4 }}
                  className="absolute top-5 left-full h-[3px] bg-white z-0"
                  style={{ width: "80px" }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Header;