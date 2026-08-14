import {
  AlertTriangle,
  Flame,
  WifiOff,
  CheckCircle2,
  Clock3,
} from "lucide-react";

const ALERT_META = {
  "Fire Detected": {
    icon: Flame,
    color: "text-red-600",
    badge: "bg-red-100 text-red-700",
    severity: "High",
  },

  "Sensor Warning": {
    icon: AlertTriangle,
    color: "text-yellow-600",
    badge: "bg-yellow-100 text-yellow-700",
    severity: "Medium",
  },

  "Device Offline": {
    icon: WifiOff,
    color: "text-orange-600",
    badge: "bg-orange-100 text-orange-700",
    severity: "Medium",
  },
};

const STATUS_STYLE = {
  Sent: "bg-green-100 text-green-700",
  Answered: "bg-green-100 text-green-700",

  Failed: "bg-red-100 text-red-700",
  "No Answer": "bg-red-100 text-red-700",

  "Not Required": "bg-gray-100 text-gray-600",
};

export default function RecentAlertsTable({ alerts }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">

      {/* Header */}

      <div className="flex justify-between items-center px-6 py-5 border-b">

        <div>

          <h2 className="text-xl font-bold text-gray-800">
            Recent Alerts
          </h2>

          <p className="text-sm text-gray-500">
            Latest triggered fire and device events
          </p>

        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Clock3 size={18} />
          Live Updates
        </div>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-50">

            <tr className="text-left text-sm text-gray-600">

              <th className="px-6 py-4">Date</th>

              <th className="px-6 py-4">Time</th>

              <th className="px-6 py-4">Alert</th>

              <th className="px-6 py-4">Severity</th>

              <th className="px-6 py-4">SMS</th>

              <th className="px-6 py-4">Call</th>

            </tr>

          </thead>

          <tbody>

            {alerts.map((alert) => {
              const meta =
                ALERT_META[alert.type] ||
                ALERT_META["Sensor Warning"];

              const Icon = meta.icon;

              return (
                <tr
                  key={alert.id}
                  className="border-t hover:bg-red-50 transition"
                >
                  <td className="px-6 py-4">
                    {alert.date}
                  </td>

                  <td className="px-6 py-4 text-gray-500">
                    {alert.time}
                  </td>

                  <td className="px-6 py-4">

                    <div className="flex items-center gap-3">

                      <Icon
                        className={`w-5 h-5 ${meta.color}`}
                      />

                      <span className="font-medium">
                        {alert.type}
                      </span>

                    </div>

                  </td>

                  <td className="px-6 py-4">

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${meta.badge}`}
                    >
                      {meta.severity}
                    </span>

                  </td>

                  <td className="px-6 py-4">

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLE[alert.smsStatus]}`}
                    >
                      {alert.smsStatus}
                    </span>

                  </td>

                  <td className="px-6 py-4">

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLE[alert.callStatus]}`}
                    >
                      {alert.callStatus}
                    </span>

                  </td>

                </tr>
              );
            })}

          </tbody>

        </table>

      </div>

      {/* Footer */}

      <div className="border-t bg-gray-50 px-6 py-4 flex justify-between items-center">

        <span className="text-sm text-gray-500">
          Showing {alerts.length} recent alerts
        </span>

        <button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition">

          <CheckCircle2 size={18} />

          View All Alerts

        </button>

      </div>

    </div>
  );
}