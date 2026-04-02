import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, FileText, FileCheck, CreditCard } from "lucide-react";

const ProgressBar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const steps = [
    { path: "/", icon: <User size={18} /> },
    { path: "/certification", icon: <FileText size={18} /> },
    { path: "/documentation", icon: <FileCheck size={18} /> },
    { path: "/bank", icon: <CreditCard size={18} /> },
  ];

  const completedSteps =
    JSON.parse(localStorage.getItem("completedSteps")) || [];

  const currentIndex = steps.findIndex(
    (step) => location.pathname === step.path
  );

  return (
    <div className="bg-white py-6 shadow-sm">

      <div className="flex justify-center items-center gap-16 relative">

        {/* Line */}
        <div className="absolute top-5 left-10 right-10 h-[3px] bg-gray-300"></div>

        {steps.map((step, index) => {
          const isCompleted = completedSteps.includes(index);
          const isCurrent = index === currentIndex;

          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1 }}
              onClick={() => navigate(step.path)} // 🔥 CLICKABLE
              className="flex flex-col items-center cursor-pointer relative z-10"
            >
              <motion.div
                animate={{ scale: isCurrent ? 1.2 : 1 }}
                className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md
                  ${
                    isCompleted
                      ? "bg-green-600 text-white"
                      : isCurrent
                      ? "bg-red-500 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
              >
                {step.icon}
              </motion.div>

              <p className="text-sm mt-2 text-gray-600">
                Step-{index + 1}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressBar;