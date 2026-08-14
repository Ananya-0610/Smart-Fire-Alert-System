import { useEffect, useState } from "react";

import {
  Flame,
  Cpu,
  Wifi,
  SignalHigh,
  PhoneCall,
  Clock3,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Settings,
  Activity,
} from "lucide-react";

import SummaryCard from "../components/dashboard/SummaryCard";
import DeviceHealthCard from "../components/dashboard/DeviceHealthCard";
import RecentAlertsTable from "../components/dashboard/RecentAlertsTable";

import { deviceHealth } from "../utils/mockData";

const SUMMARY_ICONS = {
  fireStatus: Flame,
  arduinoStatus: Cpu,
  tcpModuleStatus: Wifi,
  signalStrength: SignalHigh,
  emergencyContacts: PhoneCall,
  lastUpdated: Clock3,
};

export default function Dashboard() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  // Get emergency reports from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/reports")
      .then((response) => response.json())
      .then((data) => {
        setReports(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching reports:", error);
        setLoading(false);
      });
  }, []);

  // Number of reports
  const totalReports = reports.length;

  // Number of pending reports
  const pendingReports = reports.filter(
    (report) => report.status === "Pending"
  ).length;

  // Latest 5 reports
  const recentReports = reports.slice(0, 5);

  const summaryData = {
    fireStatus: {
      label: "Fire Status",
      value: pendingReports > 0 ? "ALERT" : "SAFE",
      description:
        pendingReports > 0
          ? `${pendingReports} pending emergency report(s)`
          : "No active emergency reports",
      status: pendingReports > 0 ? "alert" : "normal",
    },

    arduinoStatus: {
      label: "Arduino Status",
      value: "ONLINE",
      description: "Controller connected",
      status: "normal",
    },

    tcpModuleStatus: {
      label: "TCP/IP Module",
      value: "ONLINE",
      description: "Network connection active",
      status: "normal",
    },

    signalStrength: {
      label: "Signal Strength",
      value: "GOOD",
      description: "Network signal available",
      status: "normal",
    },

    emergencyContacts: {
      label: "Emergency Reports",
      value: totalReports,
      description: "Total reports received",
      status: totalReports > 0 ? "warning" : "normal",
    },

    lastUpdated: {
      label: "Last Report",
      value:
        reports.length > 0
          ? new Date(reports[0].createdAt).toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
            })
          : "None",
      description: "Latest emergency report",
      status: "normal",
    },
  };

  // Convert backend reports into the format RecentAlertsTable expects
  const recentAlerts = recentReports.map((report) => ({
    id: report._id,
    date: new Date(report.createdAt).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    time: new Date(report.createdAt).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    type: report.emergencyType,
    zone: report.location,
    severity: report.status === "Pending" ? "High" : "Low",
    status: report.status,
  }));

  return (
    <div className="space-y-8">

      {/* ================= HERO SECTION ================= */}

      <section className="bg-gradient-to-r from-red-600 to-orange-500 rounded-2xl text-white p-8 shadow-lg">

        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">

          <div>

            <div className="flex items-center gap-2 mb-3">

              <ShieldCheck className="w-7 h-7" />

              <span className="uppercase tracking-widest text-sm font-semibold">
                System Status
              </span>

            </div>

            <h1 className="text-4xl font-bold">
              {pendingReports > 0
                ? "Emergency Alert Active"
                : "No Fire Detected"}
            </h1>

            <p className="mt-3 text-red-100 max-w-xl">
              {pendingReports > 0
                ? `${pendingReports} emergency report(s) require attention.`
                : "All reported emergencies are currently resolved. System is operating normally."}
            </p>

            <div className="mt-6 flex gap-3 flex-wrap">

              <button className="bg-white text-red-600 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
                View Fire Status
              </button>

             
            </div>

          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 w-full lg:w-80">

            <h3 className="font-semibold mb-4">
              Live Monitoring
            </h3>

            <div className="space-y-3">

              <div className="flex justify-between">
                <span>Total Reports</span>
                <span className="font-semibold">
                  {totalReports}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Pending Reports</span>
                <span className="font-semibold">
                  {pendingReports}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Network</span>
                <span className="font-semibold text-green-200">
                  Connected
                </span>
              </div>

              <div className="flex justify-between">
                <span>Database</span>
                <span className="font-semibold text-green-200">
                  Connected
                </span>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= SUMMARY CARDS ================= */}

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

        {Object.entries(summaryData).map(([key, card]) => (

          <SummaryCard
            key={key}
            icon={SUMMARY_ICONS[key]}
            label={card.label}
            value={card.value}
            description={card.description}
            status={card.status}
          />

        ))}

      </section>

      {/* ================= QUICK ACTIONS ================= */}

      <section>

        <h2 className="text-xl font-semibold mb-4">
          Quick Actions
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          <button className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition text-center">
            <AlertTriangle className="mx-auto mb-3 text-red-500" />
            <p>Fire Status</p>
          </button>

          <button className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition text-center">
            <PhoneCall className="mx-auto mb-3 text-blue-500" />
            <p>Emergency Contacts</p>
          </button>

          <button className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition text-center">
            <FileText className="mx-auto mb-3 text-green-500" />
            <p>Alert Reports</p>
          </button>

          <button className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition text-center">
            <Settings className="mx-auto mb-3 text-orange-500" />
            <p>Settings</p>
          </button>

        </div>

      </section>

      {/* ================= DEVICE HEALTH ================= */}

      <section>

        <div className="flex items-center gap-2 mb-4">

          <Activity className="text-green-600" />

          <h2 className="text-xl font-semibold">
            Device Health
          </h2>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">

          {deviceHealth.map((device) => (

            <DeviceHealthCard
              key={device.id}
              device={device}
            />

          ))}

        </div>

      </section>

      {/* ================= RECENT ALERTS ================= */}

      <section>

        {loading ? (
          <div className="bg-white rounded-xl p-6 text-center">
            Loading emergency reports...
          </div>
        ) : (
          <RecentAlertsTable alerts={recentAlerts} />
        )}

      </section>

    </div>
  );
}