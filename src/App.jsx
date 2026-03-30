import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard/Dashboard";


export default function App() {
  return (
<>    
    <div className="flex">
      <Sidebar />
      <Dashboard />
    </div>
</>
  );
}