import React from "react";

const BankDetail = () => {
  const handleSubmit = () => {
    let steps = JSON.parse(localStorage.getItem("completedSteps")) || [];

    if (!steps.includes(3)) {
      steps.push(3);
      localStorage.setItem("completedSteps", JSON.stringify(steps));
    }

    alert("Form Submitted ✅");
  };

  return (
    <div className="flex-1 p-6 bg-[#f5f7f6] min-h-screen">

      <div className="bg-[#eaf3f2] rounded-xl p-6 shadow-inner">
        <div className="bg-white rounded-xl p-6 shadow-md">

          <h2 className="text-xl font-semibold mb-6">
            ④ Bank Details
          </h2>

          <div className="flex gap-8">

            {/* QR */}
            <div className="w-[40%] flex flex-col items-center justify-center border-r">
              <div className="w-40 h-40 border-2 border-dashed flex items-center justify-center">
                QR Upload
              </div>
            </div>

            {/* Form */}
            <div className="flex-1 space-y-4">

              <input className="input" placeholder="Name" />
              <input className="input" placeholder="Account Number" />
              <input className="input" placeholder="Confirm Account" />
              <input className="input" placeholder="IFSC" />
              <input className="input" placeholder="UPI" />

              <div>
                <label><input type="radio" name="acc" /> Saving</label>
                <label className="ml-4"><input type="radio" name="acc" /> Current</label>
              </div>

              <select className="input">
                <option>Select Bank</option>
              </select>

            </div>
          </div>

          <div className="flex justify-center mt-8">
            <button onClick={handleSubmit} className="btn-main">
              Submit
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BankDetail;