import React from "react";

const BankDetail = () => {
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
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt=""
          className="w-full"
        />
      </div>

      {/* 🔹 RIGHT SECTION */}
      <div className="flex-1 bg-[#eaf3f2] rounded-xl p-6 shadow-inner">

        <div className="bg-white rounded-xl p-6 shadow-md">

          {/* Title */}
          <h2 className="text-xl font-semibold mb-6">
            ④ Bank Details
          </h2>

          <div className="flex gap-8">

            {/* LEFT QR SECTION */}
            <div className="w-[40%] flex flex-col items-center justify-center border-r pr-6">

              <h3 className="font-semibold mb-2 text-center">
                Upload Bank <br /> QR Code
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                Supports PNG, JPG
              </p>

              <div className="w-40 h-40 border-2 border-dashed rounded-lg flex items-center justify-center text-center text-gray-400">
                Upload bank <br /> QR Code
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="flex-1 space-y-4">

              <input
                type="text"
                placeholder="Account Holder Name"
                className="w-full p-3 border rounded-lg shadow-sm"
              />

              <input
                type="text"
                placeholder="Account Number"
                className="w-full p-3 border rounded-lg shadow-sm"
              />

              <input
                type="text"
                placeholder="Confirm Account Number"
                className="w-full p-3 border rounded-lg shadow-sm"
              />

              <input
                type="text"
                placeholder="IFSC Code"
                className="w-full p-3 border rounded-lg shadow-sm"
              />

              <input
                type="text"
                placeholder="UPI ID (Optional)"
                className="w-full p-3 border rounded-lg shadow-sm"
              />

              {/* Account Type */}
              <div>
                <p className="mb-2 font-medium">Account Type</p>

                <div className="flex gap-6">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="account" defaultChecked />
                    Saving Account
                  </label>

                  <label className="flex items-center gap-2">
                    <input type="radio" name="account" />
                    Current Account
                  </label>
                </div>
              </div>

              {/* Divider */}
              <div className="text-center text-gray-400 text-sm mt-4">
                Option
              </div>

              {/* Net Banking */}
              <select className="w-full p-3 border rounded-lg shadow-sm">
                <option>---Select your bank---</option>
              </select>

            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-center mt-8">
            <button className="bg-blue-600 text-white px-8 py-2 rounded-lg shadow hover:bg-blue-700 transition">
              Submit
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BankDetail;