import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import BankerDashboard from "./pages/BankerDashboard";
import Analyze from "./pages/Analyze";
import RuralDashboard from "./pages/RuralDashboard";
import CreditScore from "./pages/CreditScore";
import Navbar from "./components/layout/Navbar";

// Layout wrapper: shows Navbar on all pages except login
const WithNav = ({ children }) => (
  <div className="min-h-screen bg-background flex flex-col">
    <Navbar />
    <div className="flex-1">{children}</div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard/banker" element={<WithNav><BankerDashboard /></WithNav>} />
        <Route path="/dashboard/rural" element={<WithNav><RuralDashboard /></WithNav>} />
        <Route path="/analyze" element={<WithNav><Analyze /></WithNav>} />
        <Route path="/credit" element={<WithNav><CreditScore /></WithNav>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;