import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AshaDashboard from "./pages/AshaDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import AddPatient from "./pages/AddPatient";
import PatientDetail from "./pages/PatientDetail";
import DashboardLayout from "./layouts/DashboardLayout";

function PrivateRoute({ children, reqRole }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) return <Navigate to="/login" replace />;
  if (reqRole && !reqRole.includes(role)) return <Navigate to="/" replace />;
  
  return children;
}

function App() {
  const [role, setRole] = useState(localStorage.getItem("role"));

  useEffect(() => {
    const handleStorageChange = () => setRole(localStorage.getItem("role"));
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboard Routes with Layout */}
        <Route element={<DashboardLayout />}>
          <Route path="/" element={
            role === "ASHA" ? <Navigate to="/asha-dashboard" replace />
            : role === "Doctor" || role === "Admin" ? <Navigate to="/doctor-dashboard" replace />
            : <Navigate to="/login" replace />
          } />

          <Route path="/asha-dashboard" element={
            <PrivateRoute reqRole={["ASHA"]}>
              <AshaDashboard />
            </PrivateRoute>
          } />

          <Route path="/doctor-dashboard" element={
            <PrivateRoute reqRole={["Doctor", "Admin"]}>
              <DoctorDashboard />
            </PrivateRoute>
          } />

          <Route path="/add-patient" element={
            <PrivateRoute reqRole={["ASHA"]}>
              <AddPatient />
            </PrivateRoute>
          } />

          <Route path="/patient/:id" element={
            <PrivateRoute>
              <PatientDetail />
            </PrivateRoute>
          } />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
