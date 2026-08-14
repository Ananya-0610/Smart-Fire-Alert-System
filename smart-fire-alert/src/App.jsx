import { Routes, Route } from "react-router-dom";

// Admin
import DashboardLayout from "./components/layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import FireStatus from "./pages/FireStatus";
import EmergencyContacts from "./pages/EmergencyContacts";
import AlertHistory from "./pages/AlertHistory";
import DeviceStatus from "./pages/DeviceStatus";
import Settings from "./pages/Settings";

// User
import User_Dashboard from "./pages/User_Dashboard";
import EmergencyReport from "./pages/EmergencyReport";
import MyReports from "./pages/MyReports";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";

function App() {
  return (
    <Routes>

      {/* ================= ADMIN ================= */}

      <Route element={<DashboardLayout />}>

        <Route path="/" element={<Dashboard />} />

        <Route
          path="/fire-status"
          element={<FireStatus />}
        />

        <Route
          path="/emergency-contacts"
          element={<EmergencyContacts />}
        />

        <Route
          path="/alert-history"
          element={<AlertHistory />}
        />

        <Route
          path="/device-status"
          element={<DeviceStatus />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />

      </Route>

      {/* ================= USER ================= */}

      <Route
        path="/user-dashboard"
        element={<User_Dashboard />}
      />

      <Route
        path="/emergency-report"
        element={<EmergencyReport />}
      />

      <Route
        path="/my-reports"
        element={<MyReports />}
      />

      <Route
        path="/user-contacts"
        element={<EmergencyContacts />}
      />

      <Route
        path="/notifications"
        element={<Notifications />}
      />

      <Route
        path="/profile"
        element={<Profile />}
      />

    </Routes>
  );
}

export default App;