// -----------------------------------------------------------------------
// Mock data for the Smart Fire Alert System dashboard.
// This file simulates data that would eventually come from a backend/API.
// Replace these exports with real API calls once the backend is ready.
// -----------------------------------------------------------------------

// Top-level summary shown as the 6 KPI cards on the dashboard
export const summaryData = {
  fireStatus: {
    label: 'Fire Status',
    value: 'Normal',
    status: 'normal', // normal | warning | alert
    description: 'No fire detected on any zone',
  },
  arduinoStatus: {
    label: 'Arduino Status',
    value: 'Online',
    status: 'normal',
    description: 'Uno R3 responding normally',
  },
  tcpModuleStatus: {
    label: 'TCP/IP Module',
    value: 'Connected',
    status: 'normal',
    description: 'ESP8266 module linked to network',
  },
  signalStrength: {
    label: 'Signal Strength',
    value: '82%',
    status: 'normal',
    description: 'Strong Wi-Fi connection (-54 dBm)',
  },
  emergencyContacts: {
    label: 'Emergency Contacts',
    value: '5 Active',
    status: 'normal',
    description: 'Ready to receive SMS & calls',
  },
  lastUpdated: {
    label: 'Last Updated',
    value: '2 min ago',
    status: 'warning',
    description: 'Sensor heartbeat received',
  },
};

// Device health section - hardware components monitored by the system
export const deviceHealth = [
  {
    id: 'arduino-uno',
    name: 'Arduino Uno',
    status: 'Online',
    statusType: 'normal',
    lastComm: 'Just now',
    detail: 'Main controller board',
  },
  {
    id: 'fire-sensor',
    name: 'Fire Sensor',
    status: 'Online',
    statusType: 'normal',
    lastComm: '5 sec ago',
    detail: 'Flame + smoke detection unit',
  },
  {
    id: 'tcpip-module',
    name: 'TCP/IP Module',
    status: 'Connected',
    statusType: 'normal',
    lastComm: '10 sec ago',
    detail: 'ESP8266 Wi-Fi module',
  },
  {
    id: 'lcd-display',
    name: 'LCD Display',
    status: 'Warning',
    statusType: 'warning',
    lastComm: '3 min ago',
    detail: '16x2 status display',
  },
  {
    id: 'power-supply',
    name: 'Power Supply',
    status: 'Online',
    statusType: 'normal',
    lastComm: 'Just now',
    detail: '5V regulated supply unit',
  },
];

// Recent alerts table - realistic mock history of triggered alerts
export const recentAlerts = [
  {
    id: 1,
    date: '2026-07-25',
    time: '08:42 AM',
    type: 'Fire Detected',
    smsStatus: 'Sent',
    callStatus: 'Answered',
  },
  {
    id: 2,
    date: '2026-07-24',
    time: '11:15 PM',
    type: 'Sensor Warning',
    smsStatus: 'Sent',
    callStatus: 'Not Required',
  },
  {
    id: 3,
    date: '2026-07-23',
    time: '02:07 PM',
    type: 'Fire Detected',
    smsStatus: 'Sent',
    callStatus: 'No Answer',
  },
  {
    id: 4,
    date: '2026-07-21',
    time: '06:30 AM',
    type: 'Device Offline',
    smsStatus: 'Failed',
    callStatus: 'Not Required',
  },
  {
    id: 5,
    date: '2026-07-19',
    time: '09:58 PM',
    type: 'Fire Detected',
    smsStatus: 'Sent',
    callStatus: 'Answered',
  },
];

// Sidebar navigation items shared across layout components
export const navItems = [
  { label: 'Dashboard', path: '/' },
  { label: 'Fire Status', path: '/fire-status' },
  { label: 'Emergency Contacts', path: '/emergency-contacts' },
  { label: 'Alert History', path: '/alert-history' },
  { label: 'Device Status', path: '/device-status' },
  { label: 'Settings', path: '/settings' },
];
