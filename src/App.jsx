// import Sidebar from "./components/Sidebar";
// import Dashboard from "./components/Dashboard/Dashboard";


// export default function App() {
//   return (
// <>    
//     <div className="flex">
//       <Sidebar />
//       <Dashboard />
//     </div>
// </>
//   );
// }



// import React from 'react'
// import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import Sidebar from './components/Dorctor Form/Sidebar'
// import PersonalDetail from './components/Dorctor Form/PersonalDetail'
// import Certification from './components/Dorctor Form/Certification'
// import Documentation from './components/Dorctor Form/Documentation'
// import BankDetail from './components/Dorctor Form/BankDetail'
// import DoctorForm from './components/Dorctor Form/DoctorForm'


// function App() {
// const router = createBrowserRouter([
//     {
//      path: "/",
//      element: <><DoctorForm/><PersonalDetail/></>
//     },
//     {
//       path: "/certification",
//      element: <><DoctorForm/><Certification/></>
//     },
//     {
//       path: "/documentation",
//      element: <><DoctorForm/><Documentation/></>
//     },
//     {
//       path: "/bank",
//      element: <><DoctorForm/><BankDetail/></> 
//     },
//   ])  

//   return (
//     <>
//     <RouterProvider router={router}/>
//     </>
//   )
// }

// export default App






import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DoctorForm from "./components/Dorctor Form/DoctorForm";

function App() {
  return (
    <Router>
      <Routes>
        {/* Doctor Form Flow */}
        <Route path="/doctor/*" element={<DoctorForm />} />
      </Routes>
    </Router>
  );
}

export default App;