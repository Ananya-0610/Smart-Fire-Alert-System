import { useEffect, useState } from "react";
import { Flame, CheckCircle, Clock3, AlertTriangle } from "lucide-react";

function Notifications() {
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

  // Build notification-style messages from real report data
  const notifications = reports.slice(0, 10).map((report) => {
    const date = new Date(report.createdAt);
    const time = date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });

    if (report.status === "Resolved") {
      return {
        id: report._id,
        icon: CheckCircle,
        color: "border-green-600",
        message: `${report.emergencyType} report at ${report.location} has been resolved.`,
        time,
      };
    }

    if (report.status === "In Progress") {
      return {
        id: report._id,
        icon: Clock3,
        color: "border-blue-600",
        message: `${report.emergencyType} report at ${report.location} is being handled.`,
        time,
      };
    }

    return {
      id: report._id,
      icon: report.emergencyType === "Fire" ? Flame : AlertTriangle,
      color: "border-red-600",
      message: `New ${report.emergencyType} report submitted at ${report.location}.`,
      time,
    };
  });

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-6">
          🔔 Notifications
        </h1>

        {loading ? (
          <div className="text-gray-500 text-center py-8">
            Loading notifications...
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-gray-500 text-center py-8">
            No notifications yet. You'll see updates here as reports come in.
          </div>
        ) : (
          <div className="space-y-5">

            {notifications.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className={`bg-gray-100 p-5 rounded-lg border-l-4 ${item.color} flex items-start gap-3`}
                >
                  <Icon size={20} className="mt-0.5 flex-shrink-0" />

                  <div>
                    <p>{item.message}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {item.time}
                    </p>
                  </div>
                </div>
              );
            })}

          </div>
        )}

      </div>

    </div>
  );
}

export default Notifications;