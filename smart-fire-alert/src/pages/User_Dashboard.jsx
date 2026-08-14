import User_Sidebar from "../components/layout/User_Sidebar";
import { useEffect, useState } from "react";
import { CURRENT_USER } from "../utils/currentUser";

import {
  ShieldCheck,
  Bell,
  FileText,
  Phone,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  CheckCircle,
  Clock3,
  AlertTriangle,
  Flame,
} from "lucide-react";

function User_Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  // Reports from MongoDB
  const [reports, setReports] = useState([]);

  // Contacts from MongoDB
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/reports")
      .then((response) => response.json())
      .then((data) => {
        setReports(data);
      })
      .catch((error) => {
        console.error("Error fetching reports:", error);
      });

    fetch("http://localhost:5000/api/contacts")
      .then((response) => response.json())
      .then((data) => {
        setContacts(data);
      })
      .catch((error) => {
        console.error("Error fetching contacts:", error);
      });
  }, []);

  // My Reports
  const myReports = reports.filter(
    (report) => report.reportedBy === CURRENT_USER
  );

  // Today's Reports
  const today = new Date();

  const todaysAlerts = reports.filter((report) => {
    const reportDate = new Date(report.createdAt);

    return (
      reportDate.getDate() === today.getDate() &&
      reportDate.getMonth() === today.getMonth() &&
      reportDate.getFullYear() === today.getFullYear()
    );
  });

  // Building status
  const pendingReports = reports.filter(
    (report) => report.status === "Pending"
  );

  const buildingStatus =
    pendingReports.length > 0 ? "ALERT" : "SAFE";

  // Recent notifications built from real report data (latest 3)
  const recentNotifications = reports.slice(0, 3).map((report) => {
    if (report.status === "Resolved") {
      return {
        id: report._id,
        icon: CheckCircle,
        color: "border-green-500",
        message: `${report.emergencyType} report at ${report.location} resolved.`,
      };
    }

    if (report.status === "In Progress") {
      return {
        id: report._id,
        icon: Clock3,
        color: "border-blue-500",
        message: `${report.emergencyType} report at ${report.location} is being handled.`,
      };
    }

    return {
      id: report._id,
      icon: report.emergencyType === "Fire" ? Flame : AlertTriangle,
      color: "border-yellow-500",
      message: `New ${report.emergencyType} report at ${report.location}.`,
    };
  });

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}

      <User_Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        collapsed={collapsed}
      />

      {/* Main Content */}

      <div className="flex-1">

        {/* Top Bar */}

        <div className="bg-white shadow px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">

            {/* Mobile Menu */}

            <button
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>

            {/* Desktop Collapse */}

            <button
              className="hidden lg:block"
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? (
                <PanelLeftOpen size={24} />
              ) : (
                <PanelLeftClose size={24} />
              )}
            </button>

            <div>

              <h1 className="text-3xl font-bold">
                Welcome, {CURRENT_USER} 👋
              </h1>

              <p className="text-gray-500">
                Smart Fire Alert System
              </p>

            </div>

          </div>

        </div>

        {/* Page */}

        <div className="p-6">

          {/* Cards */}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Building Status */}

            <div className="bg-white rounded-xl shadow p-6">

              <ShieldCheck
                className={
                  buildingStatus === "SAFE"
                    ? "text-green-600 mb-4"
                    : "text-red-600 mb-4"
                }
                size={35}
              />

              <h2 className="text-gray-500">
                Building Status
              </h2>

              <p
                className={`text-3xl font-bold mt-2 ${
                  buildingStatus === "SAFE"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {buildingStatus}
              </p>

            </div>

            {/* Today's Alerts */}
            <button
              onClick={() =>
                (window.location.href = "/my-reports")
              }
              className="bg-white rounded-xl shadow p-6 text-left hover:shadow-lg hover:bg-red-50 transition cursor-pointer"
            >
              <Bell
                className="text-red-500 mb-4"
                size={35}
              />

              <h2 className="text-gray-500">
                Today's Alerts
              </h2>

              <p className="text-3xl font-bold mt-2">
                {todaysAlerts.length}
              </p>

              <p className="text-sm text-gray-400 mt-2">
                Click to view alerts
              </p>
            </button>

            {/* My Reports */}

            <div className="bg-white rounded-xl shadow p-6">

              <FileText
                className="text-blue-600 mb-4"
                size={35}
              />

              <h2 className="text-gray-500">
                My Reports
              </h2>

              <p className="text-3xl font-bold mt-2">
                {myReports.length}
              </p>

            </div>

            {/* Emergency Contacts */}

            <div className="bg-white rounded-xl shadow p-6">

              <Phone
                className="text-orange-500 mb-4"
                size={35}
              />

              <h2 className="text-gray-500">
                Emergency Contacts
              </h2>

              <p className="text-3xl font-bold mt-2">
                {contacts.length}
              </p>

            </div>

          </div>

          {/* Bottom Section */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

            {/* Quick Actions */}

            <div className="bg-white rounded-xl shadow p-6">

              <h2 className="text-2xl font-semibold mb-6">
                ⚡ Quick Actions
              </h2>

              <div className="space-y-4">

                <button
                  onClick={() =>
                    (window.location.href =
                      "/emergency-report")
                  }
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold"
                >
                  🚨 Report Emergency
                </button>

                <button
                  onClick={() =>
                    (window.location.href =
                      "/my-reports")
                  }
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
                >
                  📄 My Reports
                </button>

              </div>

            </div>

            {/* Notifications */}

            <div className="bg-white rounded-xl shadow p-6">

              <h2 className="text-2xl font-semibold mb-6">
                🔔 Recent Notifications
              </h2>

              {recentNotifications.length === 0 ? (
                <p className="text-gray-500">
                  No recent activity yet.
                </p>
              ) : (
                <div className="space-y-4">

                  {recentNotifications.map((note) => {
                    const Icon = note.icon;

                    return (
                      <div
                        key={note.id}
                        className={`border-l-4 ${note.color} bg-gray-50 p-4 rounded flex items-start gap-2`}
                      >
                        <Icon size={18} className="mt-0.5 flex-shrink-0" />
                        <span>{note.message}</span>
                      </div>
                    );
                  })}

                </div>
              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default User_Dashboard;
