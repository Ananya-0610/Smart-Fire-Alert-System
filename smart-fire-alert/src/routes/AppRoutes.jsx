import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import Dashboard from '../pages/Dashboard';
import FireStatus from '../pages/FireStatus';
import EmergencyContacts from '../pages/EmergencyContacts';
import AlertHistory from '../pages/AlertHistory';
import DeviceStatus from '../pages/DeviceStatus';
import Settings from '../pages/Settings';

// All routes share the DashboardLayout (sidebar + navbar) as their shell.
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/fire-status" element={<FireStatus />} />
        <Route path="/emergency-contacts" element={<EmergencyContacts />} />
        <Route path="/alert-history" element={<AlertHistory />} />
        <Route path="/device-status" element={<DeviceStatus />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
