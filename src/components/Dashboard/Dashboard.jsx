import { motion } from "framer-motion";
import heroImg from "../../assets/hero.png";

export default function Dashboard() {
  return (
   <div className="p-6 bg-[#f5f7f6] min-h-screen flex-1">

      {/* TOP BAR */}
      <div className="flex justify-between items-center bg-[#cfe5e2] px-6 py-4 rounded-full w-full">
        <h2 className="text-gray-600 font-medium">Welcome Back!</h2>

        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search"
            className="px-4 py-2 rounded-full outline-none w-[250px]"
          />
          <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
        </div>
      </div>

      {/* HERO CARD */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mt-6 bg-gradient-to-r from-[#6cc6b8] to-[#a8d8d0] p-6 rounded-3xl flex justify-between items-center"
      >
        <div>
          <h1 className="text-2xl font-bold">
            Good Morning!! Dr. Name
          </h1>
          <p className="mt-2 text-gray-700">Visits for Today</p>
          <h2 className="text-3xl font-bold">7</h2>

          {/* Small Card */}
          <div className="mt-4 bg-white px-4 py-2 rounded-xl shadow w-[150px]">
            <p className="text-sm text-gray-500">New Patients</p>
            <h3 className="text-xl font-bold">40</h3>
          </div>
        </div>

        {/* IMAGE ANIMATION */}
        <motion.img
          src={heroImg}
          alt="doctor"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="h-[180px] object-contain"
        />
      </motion.div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-3 gap-6 mt-6">

        {[
          { title: "Today's Appointments", value: "10" },
          { title: "Total Patients", value: "47" },
          { title: "Total Earning", value: "15k" },
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-xl shadow"
          >
            <p className="text-gray-500">{item.title}</p>
            <h2 className="text-2xl font-bold mt-2">{item.value}</h2>
          </motion.div>
        ))}
      </div>

      {/* UPCOMING APPOINTMENTS */}
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">
          Upcoming Appointments
        </h2>

        <div className="grid grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <motion.div
              key={item}
              whileHover={{ scale: 1.05 }}
              className="bg-[#f3e6d0] p-4 rounded-xl shadow"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                <div>
                  <h3 className="font-semibold">
                    Anthony Williams
                  </h3>
                  <p className="text-sm text-gray-500">
                    10:00 AM - 11:00 AM
                  </p>
                </div>
              </div>

              <div className="flex justify-between mt-4">
                <button className="text-green-600 text-sm">
                  Meet
                </button>
                <button className="text-red-500 text-sm">
                  Cancel
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}