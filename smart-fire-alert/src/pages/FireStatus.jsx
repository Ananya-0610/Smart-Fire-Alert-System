import { useEffect, useState } from "react";
import {
  Flame,
  Thermometer,
  Wind,
  ShieldCheck,
  Activity,
  AlertTriangle,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";

export default function FireStatus() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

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

  // A "fire alert" is any Pending or In Progress report of type Fire or Smoke
  const activeFireAlerts = reports.filter(
    (report) =>
      (report.emergencyType === "Fire" || report.emergencyType === "Smoke") &&
      report.status !== "Resolved"
  );

  const isSafe = activeFireAlerts.length === 0;

  // Most recent 5 reports for the detection log
  const recentReports = reports.slice(0, 5);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Fire Status"
        description="Real-time monitoring of fire, smoke and environmental conditions."
      />

      {/* Hero Status */}

      <section
        className={`rounded-2xl p-8 text-white shadow-lg ${
          isSafe
            ? "bg-gradient-to-r from-green-600 to-emerald-500"
            : "bg-gradient-to-r from-red-600 to-orange-500"
        }`}
      >

        <div className="flex flex-col lg:flex-row justify-between gap-8">

          <div>

            <div className="flex items-center gap-2 mb-3">

              <ShieldCheck size={28} />

              <span className="uppercase tracking-wider font-semibold">
                Current System Status
              </span>

            </div>

            <h1 className="text-4xl font-bold">
              {isSafe ? "SAFE" : "ALERT"}
            </h1>

            <p className="mt-3 max-w-xl opacity-90">
              {isSafe
                ? "No active fire or smoke emergency reports. All clear based on current reporting."
                : `${activeFireAlerts.length} active fire/smoke report(s) require attention.`}
            </p>

          </div>

          <div className="bg-white/10 rounded-xl p-6 w-full lg:w-80">

            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">
                Live Readings
              </h3>
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                Simulated
              </span>
            </div>

            <div className="space-y-3">

              <div className="flex justify-between">
                <span>Temperature</span>
                <span>28°C</span>
              </div>

              <div className="flex justify-between">
                <span>Smoke Level</span>
                <span>12%</span>
              </div>

              <div className="flex justify-between">
                <span>Humidity</span>
                <span>56%</span>
              </div>

              <div className="flex justify-between">
                <span>Active Reports</span>
                <span>{activeFireAlerts.length}</span>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Sensor Cards */}

      <section>

        <div className="flex items-center gap-2 mb-3">
          <p className="text-sm text-gray-500">
            Sensor readings below are simulated placeholders — hardware integration is not yet connected.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

          <div className="bg-white rounded-2xl shadow p-5">

            <Thermometer className="text-red-500 mb-3" />

            <p className="text-gray-500 text-sm">
              Temperature
            </p>

            <h2 className="text-3xl font-bold">
              28°C
            </h2>

            <p className="text-green-600 mt-2">
              Normal (Simulated)
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow p-5">

            <Wind className="text-blue-500 mb-3" />

            <p className="text-gray-500 text-sm">
              Smoke Level
            </p>

            <h2 className="text-3xl font-bold">
              12%
            </h2>

            <p className="text-green-600 mt-2">
              Safe (Simulated)
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow p-5">

            <Flame className="text-orange-500 mb-3" />

            <p className="text-gray-500 text-sm">
              Flame Sensor
            </p>

            <h2 className="text-3xl font-bold">
              Active
            </h2>

            <p className="text-green-600 mt-2">
              No Fire (Simulated)
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow p-5">

            <Activity className="text-green-500 mb-3" />

            <p className="text-gray-500 text-sm">
              Sensor Health
            </p>

            <h2 className="text-3xl font-bold">
              100%
            </h2>

            <p className="text-green-600 mt-2">
              Healthy (Simulated)
            </p>

          </div>

        </div>

      </section>

      {/* Detection Log */}

      <section className="bg-white rounded-2xl shadow overflow-hidden">

        <div className="px-6 py-5 border-b">

          <h2 className="text-xl font-bold">
            Recent Detection Log
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Based on submitted emergency reports.
          </p>

        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-500">
            Loading reports...
          </div>
        ) : recentReports.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No emergency reports recorded yet.
          </div>
        ) : (
          <table className="w-full">

            <thead className="bg-gray-50">

              <tr className="text-left">

                <th className="px-6 py-4">
                  Time
                </th>

                <th className="px-6 py-4">
                  Event
                </th>

                <th className="px-6 py-4">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {recentReports.map((report) => {
                const date = new Date(report.createdAt);

                const statusStyle =
                  report.status === "Resolved"
                    ? "bg-green-100 text-green-700"
                    : report.status === "In Progress"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-yellow-100 text-yellow-700";

                return (
                  <tr key={report._id} className="border-t">

                    <td className="px-6 py-4">
                      {date.toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>

                    <td className="px-6 py-4">
                      {report.emergencyType} — {report.location}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${statusStyle}`}
                      >
                        {report.status}
                      </span>
                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>
        )}

      </section>

      {/* Information */}

      <section className="bg-blue-50 border border-blue-200 rounded-xl p-5 flex gap-3">

        <AlertTriangle className="text-blue-600 mt-1" />

        <div>

          <h3 className="font-semibold">
            System Information
          </h3>

          <p className="text-gray-600 mt-2">
            The Smart Fire Alert System continuously monitors the connected
            flame and smoke sensors. If abnormal readings are detected, SMS
            notifications and voice calls are automatically sent to all
            registered emergency contacts.
          </p>

        </div>

      </section>

    </div>
  );
}