import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DoctorForm from "./components/Dorctor Form/DoctorForm";

function App() {
  return (
    <Router>
      <Routes>
        {/* ✅ Default + Doctor route */}
        <Route path="/*" element={<DoctorForm />} />
      </Routes>
    </Router>
  );
}

export default App;