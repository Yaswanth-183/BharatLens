import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import BankerDashboard from "./pages/BankerDashboard";
import Analyze from "./pages/Analyze";
import RuralDashboard from "./pages/RuralDashboard";
import CreditScore from "./pages/CreditScore";
import Navbar from "./components/layout/Navbar";
import useAuthStore from "./store/authStore";

// Wraps pages with Navbar
const WithNav = ({ children }) => (
  <div className="min-h-screen bg-background flex flex-col">
    <Navbar />
    <div className="flex-1">{children}</div>
  </div>
);

// Only lets logged-in users with correct role access a page
const ProtectedRoute = ({ children, allowedRole }) => {
  const { isLoggedIn, role } = useAuthStore();
  if (!isLoggedIn) return <Navigate to="/" replace />;
  if (allowedRole && role !== allowedRole) {
    // Wrong role — redirect to their own dashboard
    return <Navigate to={role === 'banker' ? '/dashboard/banker' : '/dashboard/rural'} replace />;
  }
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* Banker only */}
        <Route path="/dashboard/banker" element={
          <ProtectedRoute allowedRole="banker">
            <WithNav><BankerDashboard /></WithNav>
          </ProtectedRoute>
        } />
        <Route path="/analyze" element={
          <ProtectedRoute allowedRole="banker">
            <WithNav><Analyze /></WithNav>
          </ProtectedRoute>
        } />

        {/* Rural only */}
        <Route path="/dashboard/rural" element={
          <ProtectedRoute allowedRole="rural">
            <WithNav><RuralDashboard /></WithNav>
          </ProtectedRoute>
        } />
        <Route path="/credit" element={
          <ProtectedRoute allowedRole="rural">
            <WithNav><CreditScore /></WithNav>
          </ProtectedRoute>
        } />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;